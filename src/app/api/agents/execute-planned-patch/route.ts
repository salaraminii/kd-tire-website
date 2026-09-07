import {
  NextResponse,
} from "next/server";

import {
  isAgentAdminAuthorized,
} from "@/agents/adminAuth";
import {
  createSafePatchPullRequest,
} from "@/agents/developer/safePatch";
import {
  getSharedTask,
  updateSharedTask,
} from "@/agents/githubTaskStore";
import {
  updateTaskStatus,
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

    if (!body.remoteId) {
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

    if (
      task.status !==
      "approved"
    ) {
      throw new Error(
        "The parent task is no longer approved."
      );
    }

    if (
      task.patchApprovalStatus !==
      "approved"
    ) {
      throw new Error(
        "The AI patch plan needs a second human approval."
      );
    }

    const proposal =
      task.plannerProposal;

    if (
      !proposal?.canPatch ||
      !proposal.plan
    ) {
      throw new Error(
        "There is no approved executable AI patch plan."
      );
    }

    const result =
      await createSafePatchPullRequest(
        task,
        proposal.plan
      );

    const qaTask =
      updateTaskStatus(
        {
          ...task,
          result,
        },
        "qa",
        `Approved AI patch executed as PR #${result.pullRequestNumber}. Awaiting CI and human review.`,
        "developer"
      );

    const persisted =
      await updateSharedTask(
        qaTask
      );

    return NextResponse.json({
      ok: true,
      task:
        persisted,
      result,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Approved AI patch execution failed.",
      },
      {
        status: 500,
      }
    );
  }
}
