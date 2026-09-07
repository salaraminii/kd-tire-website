import type {
  AgentAuditEvent,
  AgentTask,
  AgentId,
  AgentRisk,
  TaskStatus,
} from "./types";

function now() {
  return new Date().toISOString();
}

function auditEvent(
  type:
    AgentAuditEvent["type"],
  actor: string,
  message: string
): AgentAuditEvent {
  return {
    id:
      `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    at: now(),
    type,
    actor,
    message,
  };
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
    auditLog: [
      auditEvent(
        "created",
        String(input.requestedBy),
        "Task created."
      ),
    ],
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function updateTaskStatus(
  task: AgentTask,
  status: TaskStatus,
  note?: string,
  actor = "system"
): AgentTask {
  const typeMap: Partial<
    Record<
      TaskStatus,
      AgentAuditEvent["type"]
    >
  > = {
    approved: "approved",
    rejected: "rejected",
    in_progress: "started",
    done: "completed",
    blocked: "blocked",
  };

  const eventType =
    typeMap[status] ??
    "note";

  return {
    ...task,
    status,
    notes: note
      ? [...(task.notes ?? []), note]
      : task.notes,
    auditLog: [
      ...(task.auditLog ?? []),
      auditEvent(
        eventType,
        actor,
        note ??
          `Status changed to ${status}.`
      ),
    ],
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
    `Approved by ${approvedBy}.`,
    approvedBy
  );
}

export function rejectTask(
  task: AgentTask,
  reason: string,
  rejectedBy = "Salar"
) {
  return updateTaskStatus(
    task,
    "rejected",
    reason,
    rejectedBy
  );
}

export function completeTask(
  task: AgentTask,
  result: unknown,
  actor = "agent"
): AgentTask {
  const completed =
    updateTaskStatus(
      task,
      "done",
      "Task completed.",
      actor
    );

  return {
    ...completed,
    result,
  };
}


export function addTaskAuditNote(
  task: AgentTask,
  message: string,
  actor = "system"
): AgentTask {
  return {
    ...task,
    auditLog: [
      ...(task.auditLog ?? []),
      auditEvent(
        "note",
        actor,
        message
      ),
    ],
    updatedAt: now(),
  };
}
