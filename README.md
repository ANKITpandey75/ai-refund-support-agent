# AI Refund Support Agent

Next.js demo application for an AI customer support agent that approves or denies e-commerce refunds with visible tool reasoning.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Optional LLM planning:

```bash
copy .env.example .env.local
```

Set `OPENAI_API_KEY` to enable the OpenAI planner. The final refund decision is still made by deterministic policy tools so the demo remains auditable and repeatable.

## What is Included

- 15 CRM customer profiles in `lib/mockData.ts`.
- Strict refund policy in `lib/policy.ts`.
- Raw function-calling style agent loop in `lib/refundAgent.ts`.
- Optional OpenAI planning hook in `lib/llmPlanner.ts`.
- Customer chat UI, microphone dictation via browser speech recognition, and live admin reasoning logs in `app/page.tsx`.

## Suggested Loom Flow

1. Show the CRM list, chat panel, and admin reasoning dashboard.
2. Standard refund: select Maya Chen and send `I want a refund for ORD-9011. The shoes are still new.`
3. Policy denial: select Cole Bennett and send `I want a refund for ORD-9023. I used the action camera but it was not what I expected.`
4. Voice bonus: click the microphone button, speak a refund request, then send it.
5. Code walkthrough: explain `app/api/chat/route.ts`, `lib/refundAgent.ts`, policy checks, and log streaming through `/api/logs`.
