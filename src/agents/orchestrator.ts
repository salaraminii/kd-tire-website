import type {
  AgentId,
  AgentRisk,
} from "./types";
import {
  createTask,
} from "./taskQueue";

type GoalCategory =
  | "seo"
  | "research"
  | "catalogue"
  | "code"
  | "validation";

const assignment: Record<
  GoalCategory,
  AgentId
> = {
  seo: "seo",
  research: "research",
  catalogue: "product-data",
  code: "developer",
  validation: "validator",
};

const defaultRisk: Record<
  GoalCategory,
  AgentRisk
> = {
  seo: "medium",
  research: "low",
  catalogue: "high",
  code: "high",
  validation: "medium",
};

export function planTask(input: {
  id: string;
  category: GoalCategory;
  title: string;
  description: string;
  target?: string;
  evidence?: string[];
}) {
  return createTask({
    id: input.id,
    title: input.title,
    description:
      input.description,
    requestedBy: "human",
    assignedTo:
      assignment[input.category],
    risk:
      defaultRisk[input.category],
    target: input.target,
    evidence: input.evidence,
  });
}
