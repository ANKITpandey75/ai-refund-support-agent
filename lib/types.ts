export type RiskLevel = "low" | "medium" | "high";

export type Customer = {
  id: string;
  name: string;
  email: string;
  tier: "Standard" | "Plus" | "VIP";
  riskLevel: RiskLevel;
  lifetimeValue: number;
  orders: Order[];
};

export type Order = {
  id: string;
  item: string;
  category: "Apparel" | "Electronics" | "Beauty" | "Home" | "Digital" | "Grocery";
  purchaseDate: string;
  deliveredDate: string;
  price: number;
  status: "delivered" | "in_transit" | "returned" | "refunded";
  condition: "new" | "opened" | "damaged" | "used" | "digital_delivered";
  returnStarted?: string;
  priorRefunds: number;
  flaggedForAbuse?: boolean;
  finalSale?: boolean;
};

export type AgentDecision = "approved" | "denied" | "needs_human";

export type AgentLog = {
  id: string;
  runId: string;
  timestamp: string;
  kind: "thought" | "tool" | "retry" | "decision" | "error";
  title: string;
  message: string;
  decision?: AgentDecision;
};

export type AgentResponse = {
  runId: string;
  reply: string;
  decision: AgentDecision;
  customer: Customer;
  order?: Order;
  refundAmount?: number;
  logs: AgentLog[];
};
