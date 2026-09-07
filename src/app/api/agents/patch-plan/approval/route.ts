import {
  NextResponse,
} from "next/server";

import {
  isAgentAdminAuthorized,
} from "@/agents/adminAuth";
import {
  getSharedTask,
  updateSharedTask,
} from "@/agents/githubTaskStore";
import {
  addTaskAuditNote,
} from "@/agents/taskQueue";

export const runtime =
  "nodejs";

export async function POST(
  request: Request
) {
  const auth =
    isAgentAdminAuthorized(
      request
    );

  if (!auth.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          auth.reason,
      },
      {
        status: 401,
      }
    );
  }

  try {
    const body =
      await request.json() as {
        remoteId?: number;
        decision?:
          | "approve"
          | "reject";
      };

    if (
      !body.remoteId ||
      !body.decision
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Task issue number and decision are required.",
        },
        {
          status: 400,
        }
      );
    }

    const task =
      await getSharedTask(
        body.remoteId
      );

    if (
      !task.plannerProposal
    ) {
      throw new Error(
        "This task has no AI patch proposal."
      );
    }

    if (
      body.decision ===
        "approve" &&
      !task.plannerProposal
        .canPatch
    ) {
      throw new Error(
        "A declined/no-op AI proposal cannot be approved."
      );
    }

    const approved =
      body.decision ===
      "approve";

    const updated =
      addTaskAuditNote(
        {
          ...task,
          patchApprovalStatus:
            approved
              ? "approved"
              : "rejected",
          patchApprovedAt:
            approved
              ? new Date().toISOString()
              : undefined,
          patchApprovedBy:
            approved
              ? "Salar"
              : undefined,
        },
        approved
          ? "AI patch plan received second human approval."
          : "AI patch plan was rejected by the human admin.",
        "Salar"
      );

    const persisted =
      await updateSharedTask(
        updated
      );

    return NextResponse.json({
      ok: true,
      task:
        persisted,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Patch approval failed.",
      },
      {
        status: 500,
      }
    );
  }
}
