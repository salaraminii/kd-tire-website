import type {
  AgentTask,
  DeveloperPatchResult,
  SafePatchOperation,
  SafePatchPlan,
} from "../types";

type RepoInfo = {
  full_name: string;
  default_branch: string;
};

type RefResponse = {
  object: {
    sha: string;
  };
};

type GitContentResponse = {
  content?: string;
  encoding?: string;
  sha?: string;
};

type PullRequestResponse = {
  number: number;
  html_url: string;
};

const MAX_FILES = 3;
const MAX_OPERATIONS = 5;
const MAX_REPLACEMENT_CHARS = 12000;
const MAX_CHANGED_CHARS = 18000;

const ALLOWED_PREFIXES = [
  "src/app/[locale]/",
  "src/components/",
  "src/config/",
];

const DENIED_PATH_PARTS = [
  ".env",
  "secrets",
  "credentials",
  "node_modules",
  ".github/",
  "package-lock.json",
  "package.json",
  "next.config",
  "vercel.json",
  "src/data/",
  "src/agents/",
  "src/app/api/",
];

function getConfig() {
  const token =
    process.env.GITHUB_AGENT_TOKEN;
  const owner =
    process.env.GITHUB_REPO_OWNER;
  const repo =
    process.env.GITHUB_REPO_NAME;

  if (!token || !owner || !repo) {
    throw new Error(
      "GitHub developer agent is not configured."
    );
  }

  return {token, owner, repo};
}

async function githubFetch(
  path: string,
  init?: RequestInit
) {
  const {token, owner, repo} =
    getConfig();

  const response =
    await fetch(
      `https://api.github.com/repos/${owner}/${repo}${path}`,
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
          ...(init?.headers ?? {}),
        },
      }
    );

  if (!response.ok) {
    const body =
      await response.text();

    throw new Error(
      `GitHub patch API ${response.status}: ${body.slice(0, 800)}`
    );
  }

  return response;
}

function sanitizeBranchPart(
  input: string
) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 38);
}

function validatePath(
  path: string
) {
  if (
    !ALLOWED_PREFIXES.some(
      (prefix) =>
        path.startsWith(prefix)
    )
  ) {
    throw new Error(
      `Path is not allowlisted: ${path}`
    );
  }

  const lower =
    path.toLowerCase();

  if (
    DENIED_PATH_PARTS.some(
      (part) =>
        lower.includes(
          part.toLowerCase()
        )
    )
  ) {
    throw new Error(
      `Protected path cannot be changed: ${path}`
    );
  }

  if (
    !path.endsWith(".ts") &&
    !path.endsWith(".tsx") &&
    !path.endsWith(".css")
  ) {
    throw new Error(
      `Only .ts, .tsx and .css files are allowed: ${path}`
    );
  }
}

export function validateSafePatchPlan(
  plan: SafePatchPlan
) {
  if (
    !plan.summary.trim()
  ) {
    throw new Error(
      "Patch summary is required."
    );
  }

  if (
    plan.operations.length === 0
  ) {
    throw new Error(
      "At least one patch operation is required."
    );
  }

  if (
    plan.operations.length >
    MAX_OPERATIONS
  ) {
    throw new Error(
      `Maximum ${MAX_OPERATIONS} patch operations are allowed.`
    );
  }

  const files =
    new Set(
      plan.operations.map(
        (operation) =>
          operation.path
      )
    );

  if (
    files.size > MAX_FILES
  ) {
    throw new Error(
      `Maximum ${MAX_FILES} files can be changed in one Phase 6 patch.`
    );
  }

  let totalChangedChars = 0;

  for (
    const operation of
      plan.operations
  ) {
    validatePath(
      operation.path
    );

    if (
      !operation.find
    ) {
      throw new Error(
        `Find text cannot be empty for ${operation.path}.`
      );
    }

    if (
      operation.replace.length >
      MAX_REPLACEMENT_CHARS
    ) {
      throw new Error(
        `Replacement is too large for ${operation.path}.`
      );
    }

    totalChangedChars +=
      operation.find.length +
      operation.replace.length;
  }

  if (
    totalChangedChars >
    MAX_CHANGED_CHARS
  ) {
    throw new Error(
      `Patch exceeds the Phase 6 diff-size limit (${MAX_CHANGED_CHARS} characters).`
    );
  }
}

function applyOperation(
  source: string,
  operation: SafePatchOperation
) {
  const matches =
    source.split(
      operation.find
    ).length - 1;

  if (matches === 0) {
    throw new Error(
      `Find text was not found in ${operation.path}.`
    );
  }

  if (matches > 1) {
    throw new Error(
      `Find text matched ${matches} times in ${operation.path}. Use a more specific exact match.`
    );
  }

  return source.replace(
    operation.find,
    operation.replace
  );
}

async function getFile(
  path: string,
  ref: string
) {
  const response =
    await githubFetch(
      `/contents/${path}?ref=${encodeURIComponent(ref)}`
    );

  const payload =
    await response.json() as GitContentResponse;

  if (
    payload.encoding !==
      "base64" ||
    !payload.content ||
    !payload.sha
  ) {
    throw new Error(
      `Could not read ${path} as a normal repository file.`
    );
  }

  return {
    sha: payload.sha,
    source:
      Buffer.from(
        payload.content.replace(/\n/g, ""),
        "base64"
      ).toString("utf8"),
  };
}

function estimateLines(
  before: string,
  after: string
) {
  const beforeLines =
    before.split("\n");
  const afterLines =
    after.split("\n");

  return {
    additions:
      Math.max(
        0,
        afterLines.length -
        beforeLines.length
      ),
    deletions:
      Math.max(
        0,
        beforeLines.length -
        afterLines.length
      ),
  };
}

export async function createSafePatchPullRequest(
  task: AgentTask,
  plan: SafePatchPlan
): Promise<DeveloperPatchResult> {
  if (
    task.status !==
    "approved"
  ) {
    throw new Error(
      "Only approved tasks can run a source patch."
    );
  }

  if (
    task.risk === "high" ||
    task.risk === "critical"
  ) {
    throw new Error(
      "High/critical tasks are blocked from Phase 6 source editing."
    );
  }

  validateSafePatchPlan(plan);

  const repoResponse =
    await githubFetch("");

  const repoInfo =
    await repoResponse.json() as RepoInfo;

  const baseBranch =
    repoInfo.default_branch;

  const refResponse =
    await githubFetch(
      `/git/ref/heads/${encodeURIComponent(baseBranch)}`
    );

  const ref =
    await refResponse.json() as RefResponse;

  const branch =
    `agent/patch-${sanitizeBranchPart(task.title) || "task"}-${task.id.slice(-7)}`;

  await githubFetch(
    "/git/refs",
    {
      method: "POST",
      headers: {
        "content-type":
          "application/json",
      },
      body:
        JSON.stringify({
          ref:
            `refs/heads/${branch}`,
          sha:
            ref.object.sha,
        }),
    }
  );

  const grouped =
    new Map<
      string,
      SafePatchOperation[]
    >();

  for (
    const operation of
      plan.operations
  ) {
    const list =
      grouped.get(
        operation.path
      ) ?? [];

    list.push(operation);

    grouped.set(
      operation.path,
      list
    );
  }

  const changedFiles: string[] = [];
  let additionsEstimate = 0;
  let deletionsEstimate = 0;

  for (
    const [
      path,
      operations,
    ] of grouped
  ) {
    const file =
      await getFile(
        path,
        baseBranch
      );

    let updated =
      file.source;

    for (
      const operation of
        operations
    ) {
      updated =
        applyOperation(
          updated,
          operation
        );
    }

    if (
      updated ===
      file.source
    ) {
      throw new Error(
        `Patch produced no change for ${path}.`
      );
    }

    const estimate =
      estimateLines(
        file.source,
        updated
      );

    additionsEstimate +=
      estimate.additions;
    deletionsEstimate +=
      estimate.deletions;

    await githubFetch(
      `/contents/${path}`,
      {
        method: "PUT",
        headers: {
          "content-type":
            "application/json",
        },
        body:
          JSON.stringify({
            message:
              `agent patch: ${plan.summary}`,
            content:
              Buffer.from(
                updated,
                "utf8"
              ).toString(
                "base64"
              ),
            sha:
              file.sha,
            branch,
          }),
      }
    );

    changedFiles.push(path);
  }

  const prResponse =
    await githubFetch(
      "/pulls",
      {
        method: "POST",
        headers: {
          "content-type":
            "application/json",
        },
        body:
          JSON.stringify({
            title:
              `[Agent Patch] ${task.title}`,
            head: branch,
            base:
              baseBranch,
            body:
              `Controlled Phase 6 source patch for approved task \`${task.id}\`.

## Patch summary

${plan.summary}

## Safety

- Allowlisted files only
- Max ${MAX_FILES} files
- Max ${MAX_OPERATIONS} operations
- Protected paths blocked
- No auto-merge
- No production deploy
- Human review required
- GitHub Actions build required`,
          }),
      }
    );

  const pr =
    await prResponse.json() as PullRequestResponse;

  return {
    repository:
      repoInfo.full_name,
    branch,
    baseBranch,
    pullRequestNumber:
      pr.number,
    pullRequestUrl:
      pr.html_url,
    changedFiles,
    additionsEstimate,
    deletionsEstimate,
    mode:
      "constrained-source-patch",
    note:
      "Constrained source patch PR created. Review the diff and CI before any human merge.",
  };
}
