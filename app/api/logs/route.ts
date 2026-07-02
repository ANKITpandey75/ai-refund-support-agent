import { NextResponse } from "next/server";
import { clearLogs, getLogs } from "@/lib/logStore";

export async function GET() {
  return NextResponse.json({ logs: getLogs() });
}

export async function DELETE() {
  clearLogs();
  return NextResponse.json({ ok: true });
}
