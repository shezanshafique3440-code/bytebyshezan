export type ProjectDetails = {
  service: string;
  business: string;
  problem: string;
  tools: string;
  deadline: string;
  budget: string;
};

/** A readable message. Anything left empty is left out. */
export function buildProjectMessage(to: string, details: ProjectDetails): string {
  const parts = [
    ["Service", details.service],
    ["What the business does", details.business],
    ["The problem", details.problem],
    ["Tools or data involved", details.tools],
    ["Deadline", details.deadline],
    ["Budget range", details.budget],
  ]
    .map(([label, value]) => [label, value.trim()])
    .filter(([, value]) => value !== "")
    .map(([label, value]) => `${label}:\n${value}`);
  return [`Hi ${to},`, "I’d like to talk about a project.", ...parts].join("\n\n");
}
