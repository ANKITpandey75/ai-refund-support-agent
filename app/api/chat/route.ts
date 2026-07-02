import { NextRequest, NextResponse } from "next/server";
import { runRefundAgent } from "@/lib/refundAgent";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { customerId?: string; message?: string };

  if (!body.customerId || !body.message?.trim()) {
    return NextResponse.json({ error: "customerId and message are required" }, { status: 400 });
  }

  const result = await runRefundAgent(body.customerId, body.message.trim());
  return NextResponse.json(result);
}
