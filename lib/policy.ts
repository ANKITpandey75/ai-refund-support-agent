export const policySummary = [
  "Refunds are allowed within 30 days of delivery for physical goods that are new, opened, or damaged on arrival.",
  "Electronics must be returned within 14 days unless the customer reports damage on arrival.",
  "Beauty and grocery items are refundable only when unopened or damaged on arrival.",
  "Digital goods are not refundable after access or delivery has occurred.",
  "Final sale items are never refundable unless damaged in transit.",
  "Customers flagged for abuse or with more than 3 prior refunds in 180 days must be denied and escalated to human review.",
  "Refund amount cannot exceed the paid item price. Damaged-on-arrival cases may be approved without requiring shipment first.",
  "If the order cannot be found, the agent must retry lookup once and then ask for human support."
];

export const strictRefundPolicy = `Strict Refund Policy

1. Physical goods may be refunded within 30 calendar days of delivery when the item is new, opened, or damaged on arrival.
2. Electronics have a shorter 14 calendar day refund window, except damage-on-arrival claims can use the standard 30 day window.
3. Beauty and grocery purchases are refundable only when unopened or damaged on arrival. Used/opened consumables are denied.
4. Digital goods, subscriptions, and downloaded content are not refundable after access or delivery.
5. Final sale items are not refundable unless the CRM marks the item as damaged in transit or damaged on arrival.
6. Customers flagged for abuse, or customers with more than 3 prior refunds in the last 180 days, must be denied automatic refund and routed to human review.
7. Approved refund amount must be the paid item price or lower.
8. If customer or order lookup fails, retry the lookup one time before making the decision.
9. The agent must log each tool call, policy check, retry, and final decision.`;
