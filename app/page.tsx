"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Bot, Mic, MicOff, RotateCcw, Send, ShieldCheck, UserRound } from "lucide-react";
import type { AgentLog, AgentResponse, Customer } from "@/lib/types";
import { policySummary } from "@/lib/policy";

type ChatMessage = {
  id: string;
  role: "user" | "agent";
  text: string;
};

type SpeechRecognitionEventLike = {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
};

type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: (event: SpeechRecognitionEventLike) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
};

type WindowWithSpeech = Window & {
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  SpeechRecognition?: new () => SpeechRecognitionLike;
};

const starterPrompts = [
  "I want a refund for ORD-9011. The shoes are still new.",
  "I want a refund for ORD-9023. I used the action camera but it was not what I expected.",
  "Please refund ORD-9017. I opened the online course already."
];

export default function Home() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState("cus_1001");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "agent",
      text: "Hi. I can validate refund requests against policy, call CRM tools, and show my reasoning in the admin dashboard."
    }
  ]);
  const [draft, setDraft] = useState(starterPrompts[0]);
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch("/api/customers")
      .then((response) => response.json())
      .then((data: { customers: Customer[] }) => setCustomers(data.customers));
  }, []);

  useEffect(() => {
    const loadLogs = () => {
      fetch("/api/logs")
        .then((response) => response.json())
        .then((data: { logs: AgentLog[] }) => setLogs(data.logs));
    };

    loadLogs();
    const interval = window.setInterval(loadLogs, 900);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const selectedCustomer = useMemo(
    () => customers.find((customer) => customer.id === selectedCustomerId) ?? customers[0],
    [customers, selectedCustomerId]
  );
  const selectedOrder = selectedCustomer?.orders[0];

  async function sendMessage(event?: FormEvent) {
    event?.preventDefault();
    if (!draft.trim() || !selectedCustomer || isSending) return;

    const userMessage = draft.trim();
    setDraft("");
    setMessages((current) => [
      ...current,
      { id: `${Date.now()}-user`, role: "user", text: userMessage }
    ]);
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId: selectedCustomer.id, message: userMessage })
      });
      const result = (await response.json()) as AgentResponse | { error: string };
      if ("error" in result) throw new Error(result.error);
      setMessages((current) => [
        ...current,
        { id: `${result.runId}-agent`, role: "agent", text: result.reply }
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-error`,
          role: "agent",
          text: error instanceof Error ? error.message : "The agent failed unexpectedly."
        }
      ]);
    } finally {
      setIsSending(false);
    }
  }

  function toggleVoice() {
    const SpeechRecognition =
      (window as WindowWithSpeech).SpeechRecognition ?? (window as WindowWithSpeech).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-voice`,
          role: "agent",
          text: "This browser does not expose speech recognition. You can still demo the microphone UI and use typed chat."
        }
      ]);
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      setDraft(event.results[0][0].transcript);
    };
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  }

  async function resetDemo() {
    setMessages([
      {
        id: "welcome",
        role: "agent",
        text: "Hi. I can validate refund requests against policy, call CRM tools, and show my reasoning in the admin dashboard."
      }
    ]);
    setDraft(starterPrompts[0]);
    await fetch("/api/logs", { method: "DELETE" });
    setLogs([]);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h1>AI Refund Support Agent</h1>
            <p>Tool-calling refund decisions with live admin reasoning logs</p>
          </div>
        </div>
        <span className="status-pill">Demo date: July 2, 2026</span>
      </header>

      <section className="workspace">
        <aside className="panel sidebar">
          <div className="panel-header">
            <div>
              <h2>CRM Customers</h2>
              <span>15 mock profiles</span>
            </div>
            <UserRound size={18} />
          </div>
          <div className="customer-list">
            {customers.map((customer) => {
              const order = customer.orders[0];
              return (
                <button
                  type="button"
                  key={customer.id}
                  className={`customer-button ${customer.id === selectedCustomerId ? "active" : ""}`}
                  onClick={() => {
                    setSelectedCustomerId(customer.id);
                    setDraft(`I want a refund for ${order.id}.`);
                  }}
                >
                  <span className="customer-row">
                    <span className="customer-name">{customer.name}</span>
                    <span
                      className={`badge ${
                        customer.riskLevel === "low"
                          ? "green"
                          : customer.riskLevel === "medium"
                            ? "amber"
                            : "red"
                      }`}
                    >
                      {customer.riskLevel}
                    </span>
                  </span>
                  <span className="customer-meta">
                    {customer.tier} · {order.id} · {order.item}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="panel chat-panel">
          <div className="case-strip">
            <strong>{selectedCustomer?.name ?? "Loading customer"}</strong>
            <div className="case-grid">
              <div className="case-card">
                <span>Order</span>
                <b>{selectedOrder?.id ?? "-"}</b>
              </div>
              <div className="case-card">
                <span>Item</span>
                <b>{selectedOrder?.item ?? "-"}</b>
              </div>
              <div className="case-card">
                <span>Condition</span>
                <b>{selectedOrder?.condition.replace("_", " ") ?? "-"}</b>
              </div>
            </div>
          </div>

          <div className="messages" aria-live="polite">
            {messages.map((message) => (
              <div key={message.id} className={`message ${message.role}`}>
                {message.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div>
            <div className="quick-actions">
              {starterPrompts.map((prompt) => (
                <button key={prompt} type="button" onClick={() => setDraft(prompt)}>
                  {prompt}
                </button>
              ))}
              <button type="button" onClick={resetDemo}>
                <RotateCcw size={14} /> Reset
              </button>
            </div>
            <form className="composer" onSubmit={sendMessage}>
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask for a refund by order number..."
                aria-label="Customer message"
              />
              <button
                type="button"
                className={`icon-button ${isListening ? "listening" : ""}`}
                onClick={toggleVoice}
                title={isListening ? "Stop voice input" : "Start voice input"}
              >
                {isListening ? <MicOff size={18} /> : <Mic size={18} />}
              </button>
              <button type="submit" className="primary-button" disabled={isSending}>
                <Send size={16} />
                {isSending ? "Running" : "Send"}
              </button>
            </form>
          </div>
        </section>

        <aside className="panel admin">
          <div className="panel-header">
            <div>
              <h2>Admin Reasoning</h2>
              <span>Live tool calls, retries, and decisions</span>
            </div>
            <Bot size={18} />
          </div>
          <div className="policy-box">
            {policySummary.slice(0, 4).map((rule) => (
              <div key={rule}>• {rule}</div>
            ))}
          </div>
          <div className="log-list">
            {logs.length === 0 ? (
              <div className="log-entry">
                <div className="log-top">
                  <span className="log-title">Waiting for activity</span>
                  <span className="log-time">live</span>
                </div>
                <p>Send a refund request to watch the agent reason through policy validation.</p>
              </div>
            ) : (
              logs.map((log) => (
                <div
                  key={log.id}
                  className={`log-entry ${log.kind} ${log.decision === "approved" ? "approved" : ""} ${
                    log.decision === "denied" ? "denied" : ""
                  }`}
                >
                  <div className="log-top">
                    <span className="log-title">{log.title}</span>
                    <span className="log-time">{new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <p>{log.message}</p>
                </div>
              ))
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}
