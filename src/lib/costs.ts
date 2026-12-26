export const COST_CAVEAT =
  "These are general ranges often discussed for Texas residential work, not a quote and not a price for any specific home. Pier count, access, foundation type, plumbing, drainage, and local labor all change the number. Get written quotes, and consider an independent engineer when the repair is large.";

export const COST_RANGES = [
  {
    item: "Contractor visit for a repair quote",
    range: "Often free",
    note: "A sales visit is not the same thing as an independent engineering evaluation.",
  },
  {
    item: "Independent engineer foundation evaluation",
    range: "Typically a few hundred dollars, often cited around $500 to $1,500",
    note: "Useful when you want a written opinion that is separate from the company that would do the repair.",
  },
  {
    item: "Minor crack or localized repair",
    range: "Typically from a few hundred dollars to a few thousand",
    note: "Cosmetic cracks and structural movement are different problems. A crack alone does not tell you which one you have.",
  },
  {
    item: "Drainage correction",
    range: "Typically about $1,000 to $6,500",
    note: "Sometimes the right first step, and sometimes needed alongside pier work.",
  },
  {
    item: "Pier and beam releveling or partial repair",
    range: "Typically a few thousand dollars to the mid-teens",
    note: "Crawlspace access, wood replacement, and how many supports moved drive the cost.",
  },
  {
    item: "Slab underpinning with piers",
    range: "Many residential jobs are commonly discussed around $5,000 to $15,000; larger or deeper jobs can run higher",
    note: "Compare pier maps and pier type, not just the total. Interior piers and tight access add labor.",
  },
] as const;
