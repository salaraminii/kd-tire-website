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
  updateSharedTask,
} from "@/agents/githubTaskStore";
import {
  updateTaskStatus,
} from "@/agents/taskQueue";
import type {
  AgentTask,
  SafePatchPlan,
} from "@/agents/types";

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
        task?: AgentTask;
        plan?: SafePatchPlan;
      };

    if (
      !body.task ||
      !body.plan
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Approved task and patch plan are required.",
        },
        {
          status: 400,
        }
      );
    }

    const result =
      await createSafePatchPullRequest(
        body.task,
        body.plan
      );

    const qaTask =
      updateTaskStatus(
        {
          ...body.task,
          result,
        },
        "qa",
        `Constrained source patch PR #${result.pullRequestNumber} created. Awaiting CI and human review.`,
        "developer"
      );

    await updateSharedTask(
      qaTask
    );

    return NextResponse.json({
      ok: true,
      task:
        qaTask,
      result,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Safe patch failed.",
      },
      {
        status: 500,
      }
    );
  }
}
