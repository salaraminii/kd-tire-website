import {
  NextResponse,
} from "next/server";

import {
  isAgentAdminAuthorized,
} from "@/agents/adminAuth";
import {
  archiveSharedTask,
  createSharedTask,
  listSharedTasks,
  testGitHubTaskStore,
  updateSharedTask,
} from "@/agents/githubTaskStore";
import type {
  AgentTask,
} from "@/agents/types";

export const runtime =
  "nodejs";

function unauthorized(
  reason: string
) {
  return NextResponse.json(
    {
      ok: false,
      error: reason,
    },
    {
      status: 401,
    }
  );
}

export async function GET(
  request: Request
) {
  const auth =
    isAgentAdminAuthorized(
      request
    );

  if (!auth.allowed) {
    return unauthorized(
      auth.reason
    );
  }

  try {
    const url =
      new URL(
        request.url
      );

    if (
      url.searchParams.get(
        "test"
      ) === "1"
    ) {
      const connection =
        await testGitHubTaskStore();

      return NextResponse.json({
        ok: true,
        connection,
      });
    }

    const tasks =
      await listSharedTasks();

    return NextResponse.json({
      ok: true,
      tasks,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Could not load shared tasks.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request: Request
) {
  const auth =
    isAgentAdminAuthorized(
      request
    );

  if (!auth.allowed) {
    return unauthorized(
      auth.reason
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
      await createSharedTask(
        body.task
      );

    return NextResponse.json({
      ok: true,
      task,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Could not create shared task.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PATCH(
  request: Request
) {
  const auth =
    isAgentAdminAuthorized(
      request
    );

  if (!auth.allowed) {
    return unauthorized(
      auth.reason
    );
  }

  try {
    const body =
      await request.json() as {
        task?: AgentTask;
        archive?: boolean;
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
      body.archive
        ? await archiveSharedTask(
            body.task
          )
        : await updateSharedTask(
            body.task
          );

    return NextResponse.json({
      ok: true,
      task,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Could not update shared task.",
      },
      {
        status: 500,
      }
    );
  }
}
