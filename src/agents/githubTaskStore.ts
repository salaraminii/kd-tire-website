import type {
  AgentTask,
} from "./types";

const TITLE_PREFIX =
  "[RAHVAR AGENT]";

const DATA_START =
  "<!-- RAHVAR_AGENT_TASK_JSON";
const DATA_END =
  "RAHVAR_AGENT_TASK_JSON -->";

type GitHubIssue = {
  number: number;
  title: string;
  body: string | null;
  state: "open" | "closed";
  pull_request?: unknown;
};

function getConfig() {
  const token =
    process.env.GITHUB_AGENT_TOKEN;
  const owner =
    process.env.GITHUB_REPO_OWNER;
  const repo =
    process.env.GITHUB_REPO_NAME;

  if (
    !token ||
    !owner ||
    !repo
  ) {
    throw new Error(
      "GitHub agent queue is not configured. Set GITHUB_AGENT_TOKEN, GITHUB_REPO_OWNER and GITHUB_REPO_NAME."
    );
  }

  return {
    token,
    owner,
    repo,
  };
}

function apiUrl(
  path: string
) {
  const {
    owner,
    repo,
  } = getConfig();

  return `https://api.github.com/repos/${owner}/${repo}${path}`;
}

async function githubFetch(
  path: string,
  init?: RequestInit
) {
  const {
    token,
  } = getConfig();

  const response =
    await fetch(
      apiUrl(path),
      {
        ...init,
        cache: "no-store",
        headers: {
          accept:
            "application/vnd.github+json",
          authorization:
            `Bearer ${token}`,
          "x-github-api-version":
            "2022-11-28",
          ...(init?.headers ??
            {}),
        },
      }
    );

  if (!response.ok) {
    const body =
      await response.text();

    throw new Error(
      `GitHub API ${response.status}: ${body.slice(0, 500)}`
    );
  }

  return response;
}

function serializeTask(
  task: AgentTask
) {
  const cleanTask = {
    ...task,
    archived:
      task.archived ??
      false,
  };

  const humanSummary = [
    `# ${task.title}`,
    "",
    task.description,
    "",
    `- Assigned to: \`${task.assignedTo}\``,
    `- Risk: \`${task.risk}\``,
    `- Status: \`${task.status}\``,
    task.target
      ? `- Target: ${task.target}`
      : "",
    "",
    "This issue is managed by the RAHVAR TIRE Agent Control panel.",
    "Do not manually edit the JSON block below unless you know exactly what you are doing.",
  ]
    .filter(Boolean)
    .join("\n");

  return `${humanSummary}

${DATA_START}
${JSON.stringify(
  cleanTask,
  null,
  2
)}
${DATA_END}`;
}

function parseTask(
  issue: GitHubIssue
): AgentTask | null {
  if (
    issue.pull_request ||
    !issue.title.startsWith(
      TITLE_PREFIX
    ) ||
    !issue.body
  ) {
    return null;
  }

  const start =
    issue.body.indexOf(
      DATA_START
    );
  const end =
    issue.body.indexOf(
      DATA_END
    );

  if (
    start === -1 ||
    end === -1 ||
    end <= start
  ) {
    return null;
  }

  const jsonStart =
    start +
    DATA_START.length;

  const raw =
    issue.body
      .slice(
        jsonStart,
        end
      )
      .trim();

  try {
    const task =
      JSON.parse(
        raw
      ) as AgentTask;

    return {
      ...task,
      remoteId:
        issue.number,
    };
  } catch {
    return null;
  }
}

export async function testGitHubTaskStore() {
  const response =
    await githubFetch("");

  const repo =
    await response.json() as {
      full_name?: string;
      private?: boolean;
    };

  return {
    ok: true,
    repository:
      repo.full_name ??
      "unknown",
    private:
      Boolean(
        repo.private
      ),
  };
}

export async function listSharedTasks() {
  const response =
    await githubFetch(
      "/issues?state=all&per_page=100&sort=updated&direction=desc"
    );

  const issues =
    await response.json() as
      GitHubIssue[];

  return issues
    .map(parseTask)
    .filter(
      (
        task
      ): task is AgentTask =>
        task !== null &&
        !task.archived
    );
}

export async function createSharedTask(
  task: AgentTask
) {
  const response =
    await githubFetch(
      "/issues",
      {
        method: "POST",
        headers: {
          "content-type":
            "application/json",
        },
        body:
          JSON.stringify({
            title:
              `${TITLE_PREFIX} ${task.title}`,
            body:
              serializeTask(
                task
              ),
          }),
      }
    );

  const issue =
    await response.json() as
      GitHubIssue;

  return {
    ...task,
    remoteId:
      issue.number,
  };
}

export async function updateSharedTask(
  task: AgentTask
) {
  if (!task.remoteId) {
    throw new Error(
      "Task has no GitHub issue number."
    );
  }

  const response =
    await githubFetch(
      `/issues/${task.remoteId}`,
      {
        method: "PATCH",
        headers: {
          "content-type":
            "application/json",
        },
        body:
          JSON.stringify({
            title:
              `${TITLE_PREFIX} ${task.title}`,
            body:
              serializeTask(
                task
              ),
            state:
              task.archived
                ? "closed"
                : "open",
          }),
      }
    );

  const issue =
    await response.json() as
      GitHubIssue;

  return {
    ...task,
    remoteId:
      issue.number,
  };
}

export async function archiveSharedTask(
  task: AgentTask
) {
  return updateSharedTask({
    ...task,
    archived: true,
  });
}


export async function getSharedTask(
  issueNumber: number
) {
  if (
    !Number.isInteger(issueNumber) ||
    issueNumber < 1
  ) {
    throw new Error(
      "Invalid GitHub task issue number."
    );
  }

  const response =
    await githubFetch(
      `/issues/${issueNumber}`
    );

  const issue =
    await response.json() as GitHubIssue;

  const task =
    parseTask(issue);

  if (!task) {
    throw new Error(
      `GitHub issue #${issueNumber} is not a valid RAHVAR Agent task.`
    );
  }

  return task;
}
