import {
  NextResponse,
} from "next/server";

import {
  isAgentAdminAuthorized,
} from "@/agents/adminAuth";
import {
  createDeveloperPullRequest,
} from "@/agents/developer/githubDeveloper";
import {
  updateSharedTask,
} from "@/agents/githubTaskStore";
import {
  updateTaskStatus,
} from "@/agents/taskQueue";
import type {
  AgentTask,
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
        error: auth.reason,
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
      };

    if (!body.task) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Task payload is required.",
        },
        {
          status: 400,
        }
      );
    }

    const task =
      body.task;

    const result =
      await createDeveloperPullRequest(
        task
      );

    const qaTask =
      updateTaskStatus(
        {
          ...task,
          result,
        },
        "qa",
        `Pull request #${result.pullRequestNumber} created. Awaiting CI and human review.`,
        "developer"
      );

    await updateSharedTask(
      qaTask
    );

    return NextResponse.json({
      ok: true,
      task: qaTask,
      result,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Developer Agent failed.",
      },
      {
        status: 500,
      }
    );
  }
}
