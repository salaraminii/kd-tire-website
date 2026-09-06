import {
  getAgent,
} from "./registry";
import type {
  AgentId,
  AgentRisk,
  RestrictedAction,
  TaskDecision,
  TaskStatus,
} from "./types";

const approvalStatuses = new Set<TaskStatus>([
  "approved",
  "in_progress",
  "qa",
  "done",
]);

export function requiresApproval(
  risk: AgentRisk
) {
  return risk !== "low";
}

export function canPerformRestrictedAction(
  _agentId: AgentId,
  _action: RestrictedAction
): TaskDecision {
  return {
    allowed: false,
    reason:
      "Phase 1 policy blocks all restricted production actions. A human must execute or explicitly enable a later controlled workflow.",
    nextStatus: "waiting_approval",
  };
}

export function canStartTask(
  agentId: AgentId,
  risk: AgentRisk,
  status: TaskStatus
): TaskDecision {
  const agent =
    getAgent(agentId);

  if (
    agent.requiresHumanApproval &&
    requiresApproval(risk) &&
    !approvalStatuses.has(status)
  ) {
    return {
      allowed: false,
      reason:
        "Human approval is required before this task can move into execution.",
      nextStatus: "waiting_approval",
    };
  }

  return {
    allowed: true,
    reason:
      "Task is allowed under the current Phase 1 policy.",
    nextStatus: "in_progress",
  };
}
