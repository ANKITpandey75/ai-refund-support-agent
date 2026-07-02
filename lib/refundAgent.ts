import { findCustomer } from "./mockData";
import { planRefundWorkflow } from "./llmPlanner";
import { policySummary } from "./policy";
import { appendLog } from "./logStore";
import type { AgentDecision, AgentLog, AgentResponse, Customer, Order } from "./types";

const TODAY = new Date("2026-07-02T00:00:00.000Z");

type ToolResult<T> = {
  ok: boolean;
  data?: T;
  error?: string;
};

type PolicyCheck = {
  decision: AgentDecision;
  reasons: string[];
  refundAmount?: number;
};

function daysSince(date: string) {
  const diff = TODAY.getTime() - new Date(`${date}T00:00:00.000Z`).getTime();
  return Math.floor(diff / 86_400_000);
}

function createRecorder(runId: string) {
  const runLogs: AgentLog[] = [];

  function record(kind: AgentLog["kind"], title: string, message: string, decision?: AgentDecision) {
    const log: AgentLog = {
      id: `${runId}-${runLogs.length + 1}`,
      runId,
      timestamp: new Date().toISOString(),
      kind,
      title,
      message,
      decision
    };
    runLogs.push(log);
    appendLog(log);
    return log;
  }

  return { record, runLogs };
}

async function toolLookupCustomer(customerId: string): Promise<ToolResult<Customer>> {
  await new Promise((resolve) => setTimeout(resolve, 180));
  const customer = findCustomer(customerId);
  return customer ? { ok: true, data: customer } : { ok: false, error: "Customer not found" };
}

async function toolLookupOrder(customer: Customer, rawMessage: string): Promise<ToolResult<Order>> {
  await new Promise((resolve) => setTimeout(resolve, 180));
  const explicitOrder = rawMessage.match(/ORD-\d{4}/i)?.[0].toUpperCase();
  const order = explicitOrder
    ? customer.orders.find((candidate) => candidate.id === explicitOrder)
    : customer.orders[0];

  return order ? { ok: true, data: order } : { ok: false, error: "Order not found for customer" };
}

async function toolPolicyCheck(customer: Customer, order: Order): Promise<ToolResult<PolicyCheck>> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  const reasons: string[] = [];
  const daysFromDelivery = daysSince(order.deliveredDate);
  const isDamaged = order.condition === "damaged";

  if (customer.riskLevel === "high" || order.flaggedForAbuse || order.priorRefunds > 3) {
    reasons.push("Customer is high risk, flagged for abuse, or has more than 3 prior refunds.");
    return { ok: true, data: { decision: "denied", reasons } };
  }

  if (order.status === "refunded") {
    reasons.push("Order has already been refunded.");
    return { ok: true, data: { decision: "denied", reasons } };
  }

  if (order.category === "Digital" && order.condition === "digital_delivered") {
    reasons.push("Digital goods are not refundable after delivery or access.");
    return { ok: true, data: { decision: "denied", reasons } };
  }

  if (order.finalSale && !isDamaged) {
    reasons.push("Final sale items are not refundable unless damaged in transit.");
    return { ok: true, data: { decision: "denied", reasons } };
  }

  if ((order.category === "Beauty" || order.category === "Grocery") && order.condition !== "new" && !isDamaged) {
    reasons.push("Beauty and grocery items must be unopened unless damaged on arrival.");
    return { ok: true, data: { decision: "denied", reasons } };
  }

  const maxWindow = order.category === "Electronics" && !isDamaged ? 14 : 30;
  if (daysFromDelivery > maxWindow) {
    reasons.push(`Refund window expired: ${daysFromDelivery} days since delivery, limit is ${maxWindow}.`);
    return { ok: true, data: { decision: "denied", reasons } };
  }

  reasons.push(`Within refund window: ${daysFromDelivery} days since delivery.`);
  reasons.push(isDamaged ? "Damage-on-arrival claim can be approved immediately." : "Item condition is eligible under policy.");
  return { ok: true, data: { decision: "approved", reasons, refundAmount: order.price } };
}

function composeReply(customer: Customer, order: Order | undefined, check: PolicyCheck): string {
  if (!order) {
    return "I could not verify the order after retrying, so I am routing this to a human support specialist.";
  }

  if (check.decision === "approved") {
    return `Good news, ${customer.name}. I approved a $${check.refundAmount?.toFixed(2)} refund for ${order.item} (${order.id}). ${check.reasons.join(" ")}`;
  }

  return `Thanks for checking, ${customer.name}. I cannot approve an automatic refund for ${order.item} (${order.id}). ${check.reasons.join(" ")} I can route this to a human specialist if you want another review.`;
}

export async function runRefundAgent(customerId: string, message: string): Promise<AgentResponse> {
  const runId = `run_${Date.now()}`;
  const { record, runLogs } = createRecorder(runId);

  const plan = await planRefundWorkflow(message);
  record("thought", "Intent parsed", `${plan.summary} Planner source: ${plan.source}. Steps: ${plan.steps.join(" -> ")}.`);
  record("tool", "load_policy", `Loaded ${policySummary.length} strict refund rules into the decision context.`);

  record("tool", "lookup_customer", `Searching CRM for customer ${customerId}.`);
  const customerResult = await toolLookupCustomer(customerId);
  let customer = customerResult.data;

  if (!customerResult.ok || !customer) {
    record("retry", "lookup_customer retry", customerResult.error ?? "CRM lookup failed.");
    const retry = await toolLookupCustomer(customerId);
    customer = retry.data;
    if (!retry.ok || !customer) {
      record("decision", "Human review required", "Customer could not be found after retry.", "needs_human");
      return {
        runId,
        decision: "needs_human",
        reply: "I could not verify your customer profile after retrying, so I am routing this to a human support specialist.",
        customer: findCustomer("cus_1001")!,
        logs: runLogs
      };
    }
  }

  record("tool", "lookup_order", `Searching ${customer.name}'s orders for an order reference or latest order.`);
  const orderResult = await toolLookupOrder(customer, message);
  let order = orderResult.data;

  if (!orderResult.ok || !order) {
    record("retry", "lookup_order retry", orderResult.error ?? "Order lookup failed.");
    const retryOrder = await toolLookupOrder(customer, message.replace(/ORD-\d{4}/i, ""));
    order = retryOrder.data;
    if (!retryOrder.ok || !order) {
      record("decision", "Human review required", "Order could not be verified after retry.", "needs_human");
      return {
        runId,
        decision: "needs_human",
        reply: "I could not verify that order after retrying, so I am routing this to a human support specialist.",
        customer,
        logs: runLogs
      };
    }
  }

  record("tool", "validate_policy", `Checking ${order.id}: ${order.category}, ${order.condition}, delivered ${order.deliveredDate}, $${order.price}.`);
  const checkResult = await toolPolicyCheck(customer, order);
  const check = checkResult.data ?? {
    decision: "needs_human" as AgentDecision,
    reasons: ["Policy validation failed unexpectedly."]
  };

  record(
    "decision",
    check.decision === "approved" ? "Refund approved" : check.decision === "denied" ? "Refund denied" : "Human review required",
    check.reasons.join(" "),
    check.decision
  );

  return {
    runId,
    reply: composeReply(customer, order, check),
    decision: check.decision,
    refundAmount: check.refundAmount,
    customer,
    order,
    logs: runLogs
  };
}
