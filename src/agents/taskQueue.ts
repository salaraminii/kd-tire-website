import type {
  AgentTask,
  AgentId,
  AgentRisk,
  TaskStatus,
} from "./types";

function now() {
  return new Date().toISOString();
}

export function createTask(input: {
  id: string;
  title: string;
  description: string;
  requestedBy: "human" | AgentId;
  assignedTo: AgentId;
  risk?: AgentRisk;
  target?: string;
  evidence?: string[];
}): AgentTask {
  const timestamp = now();

  return {
    id: input.id,
    title: input.title,
    description: input.description,
    requestedBy:
      input.requestedBy,
    assignedTo:
      input.assignedTo,
    risk:
      input.risk ?? "medium",
    status: "proposed",
    target: input.target,
    evidence: input.evidence,
    notes: [],
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function updateTaskStatus(
  task: AgentTask,
  status: TaskStatus,
  note?: string
): AgentTask {
  return {
    ...task,
    status,
    notes: note
      ? [...(task.notes ?? []), note]
      : task.notes,
    updatedAt: now(),
  };
}

export function approveTask(
  task: AgentTask,
  approvedBy = "Salar"
) {
  return updateTaskStatus(
    task,
    "approved",
    `Approved by ${approvedBy}.`
  );
}

export function rejectTask(
  task: AgentTask,
  reason: string
) {
  return updateTaskStatus(
    task,
    "rejected",
    reason
  );
}
