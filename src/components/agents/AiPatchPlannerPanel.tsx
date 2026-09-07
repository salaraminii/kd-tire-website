"use client";

import {
  useState,
} from "react";

import type {
  AgentTask,
} from "@/agents/types";

type Props = {
  task: AgentTask;
  token: string;
  onUpdated:
    (task: AgentTask) => void;
  onMessage:
    (message: string) => void;
};

export default function AiPatchPlannerPanel({
  task,
  token,
  onUpdated,
  onMessage,
}: Props) {
  const [
    busy,
    setBusy,
  ] = useState<
    | "plan"
    | "approve"
    | "reject"
    | "execute"
    | null
  >(null);

  if (
    task.status !==
      "approved" ||
    task.risk ===
      "high" ||
    task.risk ===
      "critical" ||
    !task.remoteId
  ) {
    return null;
  }

  const proposal =
    task.plannerProposal;

  async function post(
    path: string,
    body: unknown
  ) {
    const response =
      await fetch(
        path,
        {
          method: "POST",
          headers: {
            "content-type":
              "application/json",
            authorization:
              `Bearer ${token.trim()}`,
          },
          body:
            JSON.stringify(
              body
            ),
        }
      );

    const payload =
      await response.json();

    if (
      !response.ok ||
      !payload.ok
    ) {
      throw new Error(
        payload.error ??
          "Request failed."
      );
    }

    return payload;
  }

  async function generatePlan() {
    if (!token.trim()) {
      onMessage(
        "Enter the admin token first."
      );
      return;
    }

    setBusy("plan");

    try {
      const payload =
        await post(
          "/api/agents/patch-plan",
          {
            remoteId:
              task.remoteId,
          }
        );

      onUpdated(
        payload.task as AgentTask
      );

      onMessage(
        payload.proposal.canPatch
          ? "AI patch plan generated. Review it before second approval."
          : "AI planner found no justified safe patch."
      );
    } catch (error) {
      onMessage(
        error instanceof Error
          ? error.message
          : "AI patch planning failed."
      );
    } finally {
      setBusy(null);
    }
  }

  async function decide(
    decision:
      | "approve"
      | "reject"
  ) {
    setBusy(
      decision
    );

    try {
      const payload =
        await post(
          "/api/agents/patch-plan/approval",
          {
            remoteId:
              task.remoteId,
            decision,
          }
        );

      onUpdated(
        payload.task as AgentTask
      );

      onMessage(
        decision ===
          "approve"
          ? "AI patch plan approved. It can now be executed through the Phase 6 safety engine."
          : "AI patch plan rejected."
      );
    } catch (error) {
      onMessage(
        error instanceof Error
          ? error.message
          : "Patch decision failed."
      );
    } finally {
      setBusy(null);
    }
  }

  async function execute() {
    setBusy(
      "execute"
    );

    try {
      const payload =
        await post(
          "/api/agents/execute-planned-patch",
          {
            remoteId:
              task.remoteId,
          }
        );

      onUpdated(
        payload.task as AgentTask
      );

      onMessage(
        `Approved AI patch created PR #${payload.result.pullRequestNumber}.`
      );
    } catch (error) {
      onMessage(
        error instanceof Error
          ? error.message
          : "AI patch execution failed."
      );
    } finally {
      setBusy(null);
    }
  }

  if (!proposal) {
    return (
      <div className="mt-4">
        <button
          type="button"
          disabled={
            busy !== null
          }
          onClick={() =>
            void generatePlan()
          }
          className="rounded-lg bg-[#14757A] px-3 py-2 text-[11px] font-black text-white disabled:opacity-50"
        >
          {busy === "plan"
            ? "Planning..."
            : "Generate AI Patch Plan"}
        </button>

        <p className="mt-1 text-[10px] leading-5 text-[#64748B]">
          The AI can only propose. A second human approval is required before any patch can run.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-xl border border-[#14757A]/20 bg-[#14757A]/5 p-4">

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#14757A]">
            AI Patch Planner
          </p>

          <p className="mt-1 text-[10px] text-[#64748B]">
            {proposal.model} · {task.patchApprovalStatus ?? "proposed"}
          </p>
        </div>

        {task.patchApprovalStatus ===
          "rejected" && (
          <button
            type="button"
            disabled={
              busy !== null
            }
            onClick={() =>
              void generatePlan()
            }
            className="rounded-lg border border-black/10 bg-white px-3 py-2 text-[10px] font-black"
          >
            Regenerate
          </button>
        )}
      </div>

      <p className="mt-3 text-[12px] font-bold leading-6 text-[#0E1B2A]">
        {proposal.reasoning}
      </p>

      {proposal.riskNotes.length >
        0 && (
        <ul className="mt-2 space-y-1 text-[10px] leading-5 text-amber-700">
          {proposal.riskNotes.map(
            (note) => (
              <li key={note}>
                • {note}
              </li>
            )
          )}
        </ul>
      )}

      {!proposal.canPatch && (
        <div className="mt-3 rounded-lg bg-white px-3 py-2 text-[11px] font-bold text-[#52606D]">
          No source-code patch was proposed.
        </div>
      )}

      {proposal.canPatch &&
        proposal.plan && (
        <div className="mt-4 space-y-3">

          <div className="rounded-lg bg-white px-3 py-2">
            <p className="text-[10px] font-black text-[#52606D]">
              Patch summary
            </p>
            <p className="mt-1 text-[11px] font-black text-[#0E1B2A]">
              {proposal.plan.summary}
            </p>
          </div>

          {proposal.plan.operations.map(
            (
              operation,
              index
            ) => (
              <details
                key={`${operation.path}-${index}`}
                className="rounded-lg border border-black/7 bg-white p-3"
                open={
                  index === 0
                }
              >
                <summary className="cursor-pointer text-[11px] font-black text-[#0E1B2A]">
                  {index + 1}.{" "}
                  <span dir="ltr">
                    {operation.path}
                  </span>
                </summary>

                <div className="mt-3 grid gap-3 lg:grid-cols-2">
                  <div>
                    <p className="mb-1 text-[9px] font-black uppercase tracking-[0.1em] text-red-700">
                      Exact text to find
                    </p>
                    <pre className="max-h-60 overflow-auto whitespace-pre-wrap rounded-lg bg-red-50 p-3 text-[10px] leading-5 text-red-950">
                      {operation.find}
                    </pre>
                  </div>

                  <div>
                    <p className="mb-1 text-[9px] font-black uppercase tracking-[0.1em] text-emerald-700">
                      Replacement
                    </p>
                    <pre className="max-h-60 overflow-auto whitespace-pre-wrap rounded-lg bg-emerald-50 p-3 text-[10px] leading-5 text-emerald-950">
                      {operation.replace}
                    </pre>
                  </div>
                </div>
              </details>
            )
          )}

          {task.patchApprovalStatus ===
            "proposed" && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={
                  busy !== null
                }
                onClick={() =>
                  void decide(
                    "approve"
                  )
                }
                className="rounded-lg bg-[#14757A] px-3 py-2 text-[11px] font-black text-white disabled:opacity-50"
              >
                Approve AI Plan
              </button>

              <button
                type="button"
                disabled={
                  busy !== null
                }
                onClick={() =>
                  void decide(
                    "reject"
                  )
                }
                className="rounded-lg border border-black/10 bg-white px-3 py-2 text-[11px] font-black text-[#0E1B2A] disabled:opacity-50"
              >
                Reject Plan
              </button>
            </div>
          )}

          {task.patchApprovalStatus ===
            "approved" && (
            <div className="rounded-lg border border-[#F28C28]/25 bg-[#F28C28]/8 p-3">
              <p className="text-[10px] font-bold leading-5 text-[#52606D]">
                Second human approval recorded. Execution still creates only a branch + PR; no merge or production deployment occurs.
              </p>

              <button
                type="button"
                disabled={
                  busy !== null
                }
                onClick={() =>
                  void execute()
                }
                className="mt-2 rounded-lg bg-[#F28C28] px-3 py-2 text-[11px] font-black text-[#0E1B2A] disabled:opacity-50"
              >
                {busy ===
                "execute"
                  ? "Creating PR..."
                  : "Execute Approved AI Patch"}
              </button>
            </div>
          )}

          {task.patchApprovalStatus ===
            "rejected" && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-[10px] font-bold text-red-700">
              This AI plan was rejected and cannot execute.
            </p>
          )}

        </div>
      )}
    </div>
  );
}
