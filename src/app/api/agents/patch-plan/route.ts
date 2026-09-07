import {
  NextResponse,
} from "next/server";

import {
  isAgentAdminAuthorized,
} from "@/agents/adminAuth";
import {
  generateAiPatchProposal,
} from "@/agents/developer/aiPatchPlanner";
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
      };

    if (
      !body.remoteId
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "GitHub task issue number is required.",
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

    const proposal =
      await generateAiPatchProposal(
        task
      );

    const updated =
      addTaskAuditNote(
        {
          ...task,
          plannerProposal:
            proposal,
          patchApprovalStatus:
            "proposed",
          patchApprovedAt:
            undefined,
          patchApprovedBy:
            undefined,
        },
        proposal.canPatch
          ? "AI Patch Planner created a source patch proposal. Second human approval required."
          : "AI Patch Planner declined to propose a patch.",
        "developer"
      );

    const persisted =
      await updateSharedTask(
        updated
      );

    return NextResponse.json({
      ok: true,
      task:
        persisted,
      proposal,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "AI Patch Planner failed.",
      },
      {
        status: 500,
      }
    );
  }
}
