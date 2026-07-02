export type PlannerResult = {
  source: "openai" | "local";
  summary: string;
  steps: string[];
};

const localPlanner: PlannerResult = {
  source: "local",
  summary: "Refund intent detected. Validate customer, order, policy eligibility, and final decision.",
  steps: ["load_policy", "lookup_customer", "lookup_order", "validate_policy", "compose_customer_reply"]
};

export async function planRefundWorkflow(message: string): Promise<PlannerResult> {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL ?? "gpt-4.1-mini";

  if (!apiKey) {
    return localPlanner;
  }

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        input: [
          {
            role: "system",
            content:
              "You are a refund support planner. Return compact JSON with summary and steps. Do not make the refund decision."
          },
          {
            role: "user",
            content: `Plan tool calls for this customer message: ${message}`
          }
        ],
        text: {
          format: {
            type: "json_schema",
            name: "refund_plan",
            schema: {
              type: "object",
              additionalProperties: false,
              properties: {
                summary: { type: "string" },
                steps: {
                  type: "array",
                  items: { type: "string" },
                  minItems: 3,
                  maxItems: 6
                }
              },
              required: ["summary", "steps"]
            }
          }
        }
      })
    });

    if (!response.ok) {
      return localPlanner;
    }

    const data = (await response.json()) as { output_text?: string };
    const parsed = JSON.parse(data.output_text ?? "{}") as Partial<PlannerResult>;

    if (!parsed.summary || !Array.isArray(parsed.steps)) {
      return localPlanner;
    }

    return {
      source: "openai",
      summary: parsed.summary,
      steps: parsed.steps
    };
  } catch {
    return localPlanner;
  }
}
