import type { AgentLog } from "./types";

const logs: AgentLog[] = [];

export function appendLog(log: AgentLog) {
  logs.unshift(log);
  logs.splice(120);
}

export function getLogs() {
  return logs;
}

export function clearLogs() {
  logs.splice(0, logs.length);
}
