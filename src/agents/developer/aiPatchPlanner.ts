import type {
  AgentTask,
  AiPatchProposal,
  SafePatchPlan,
} from "../types";

import {
  validateSafePatchPlan,
} from "./safePatch";

type RepoInfo = {
  default_branch: string;
};

type TreeItem = {
  path?: string;
  type?: string;
  size?: number;
};

type TreeResponse = {
  tree?: TreeItem[];
};

type ContentResponse = {
  content?: string;
  encoding?: string;
};

const ALLOWED_PREFIXES = [
  "src/app/[locale]/",
  "src/components/",
  "src/config/",
];

const DENIED_PARTS = [
  ".env",
  "secrets",
  "credentials",
  ".github/",
  "package-lock.json",
  "package.json",
  "next.config",
  "vercel.json",
  "src/data/",
  "src/agents/",
  "src/app/api/",
];

const MAX_CANDIDATES = 10;
const MAX_FILE_CHARS = 9000;
const MAX_CONTEXT_CHARS = 65000;

function getGitHubConfig() {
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
      "GitHub planner access is not configured."
    );
  }

  return {
    token,
    owner,
    repo,
  };
}

async function githubFetch(
  path: string
) {
  const {
    token,
    owner,
    repo,
  } = getGitHubConfig();

  const response =
    await fetch(
      `https://api.github.com/repos/${owner}/${repo}${path}`,
      {
        cache: "no-store",
        headers: {
          accept:
            "application/vnd.github+json",
          authorization:
            `Bearer ${token}`,
          "x-github-api-version":
            "2022-11-28",
        },
      }
    );

  if (!response.ok) {
    const body =
      await response.text();

    throw new Error(
      `GitHub planner API ${response.status}: ${body.slice(0, 600)}`
    );
  }

  return response;
}

function isAllowedPath(
  path: string
) {
  if (
    !ALLOWED_PREFIXES.some(
      (prefix) =>
        path.startsWith(prefix)
    )
  ) {
    return false;
  }

  if (
    DENIED_PARTS.some(
      (part) =>
        path
          .toLowerCase()
          .includes(
            part.toLowerCase()
          )
    )
  ) {
    return false;
  }

  return (
    path.endsWith(".ts") ||
    path.endsWith(".tsx") ||
    path.endsWith(".css")
  );
}

function taskTerms(
  task: AgentTask
) {
  const raw =
    [
      task.title,
      task.description,
      task.target ?? "",
    ]
      .join(" ")
      .toLowerCase();

  return Array.from(
    new Set(
      raw
        .replace(
          /https?:\/\/\S+/g,
          " "
        )
        .split(
          /[^a-z0-9]+/
        )
        .filter(
          (term) =>
            term.length >= 4
        )
    )
  )
    .slice(0, 30);
}

function scorePath(
  path: string,
  terms: string[],
  task: AgentTask
) {
  const lower =
    path.toLowerCase();

  let score = 0;

  for (
    const term of terms
  ) {
    if (
      lower.includes(term)
    ) {
      score += 5;
    }
  }

  const taskText =
    `${task.title} ${task.description} ${task.target ?? ""}`
      .toLowerCase();

  const boosts: Array<
    [string, string, number]
  > = [
    ["about", "/about/", 15],
    ["contact", "/contact/", 15],
    ["wholesale", "/wholesale/", 15],
    ["product", "/products", 10],
    ["seo", "/layout.tsx", 8],
    ["seo", "/page.tsx", 4],
    ["warning", "/layout.tsx", 6],
    ["guide", "/guides", 10],
    ["brand", "/brands", 10],
    ["container", "container-calculator", 12],
  ];

  for (
    const [
      taskWord,
      pathWord,
      boost,
    ] of boosts
  ) {
    if (
      taskText.includes(
        taskWord
      ) &&
      lower.includes(
        pathWord
      )
    ) {
      score += boost;
    }
  }

  if (
    lower.endsWith(
      "/page.tsx"
    )
  ) {
    score += 2;
  }

  return score;
}

async function readFile(
  path: string,
  ref: string
) {
  const response =
    await githubFetch(
      `/contents/${path}?ref=${encodeURIComponent(ref)}`
    );

  const payload =
    await response.json() as ContentResponse;

  if (
    payload.encoding !==
      "base64" ||
    !payload.content
  ) {
    throw new Error(
      `Could not read ${path}.`
    );
  }

  return Buffer.from(
    payload.content.replace(
      /\n/g,
      ""
    ),
    "base64"
  ).toString(
    "utf8"
  );
}

async function collectContext(
  task: AgentTask
) {
  const repoResponse =
    await githubFetch("");

  const repo =
    await repoResponse.json() as RepoInfo;

  const treeResponse =
    await githubFetch(
      `/git/trees/${encodeURIComponent(repo.default_branch)}?recursive=1`
    );

  const tree =
    await treeResponse.json() as TreeResponse;

  const terms =
    taskTerms(task);

  const candidates =
    (tree.tree ?? [])
      .filter(
        (item) =>
          item.type ===
            "blob" &&
          typeof item.path ===
            "string" &&
          isAllowedPath(
            item.path
          ) &&
          (item.size ?? 0) <=
            120000
      )
      .map(
        (item) => ({
          path:
            item.path as string,
          score:
            scorePath(
              item.path as string,
              terms,
              task
            ),
        })
      )
      .sort(
        (a, b) =>
          b.score -
          a.score ||
          a.path.localeCompare(
            b.path
          )
      )
      .slice(
        0,
        MAX_CANDIDATES
      );

  const files: Array<{
    path: string;
    source: string;
  }> = [];

  let totalChars = 0;

  for (
    const candidate of
      candidates
  ) {
    if (
      totalChars >=
      MAX_CONTEXT_CHARS
    ) {
      break;
    }

    try {
      const source =
        await readFile(
          candidate.path,
          repo.default_branch
        );

      const remaining =
        MAX_CONTEXT_CHARS -
        totalChars;

      const clipped =
        source.slice(
          0,
          Math.min(
            MAX_FILE_CHARS,
            remaining
          )
        );

      files.push({
        path:
          candidate.path,
        source:
          clipped,
      });

      totalChars +=
        clipped.length;
    } catch {
      // Skip unreadable candidate files.
    }
  }

  if (
    files.length === 0
  ) {
    throw new Error(
      "No allowlisted source files could be collected for this task."
    );
  }

  return {
    branch:
      repo.default_branch,
    files,
  };
}

function extractResponseText(
  payload: unknown
) {
  if (
    !payload ||
    typeof payload !==
      "object"
  ) {
    return "";
  }

  const record =
    payload as Record<
      string,
      unknown
    >;

  if (
    typeof record.output_text ===
    "string"
  ) {
    return record.output_text;
  }

  if (
    Array.isArray(
      record.output
    )
  ) {
    const chunks:
      string[] = [];

    for (
      const output of
        record.output
    ) {
      if (
        !output ||
        typeof output !==
          "object"
      ) {
        continue;
      }

      const content =
        (
          output as Record<
            string,
            unknown
          >
        ).content;

      if (
        !Array.isArray(
          content
        )
      ) {
        continue;
      }

      for (
        const item of
          content
      ) {
        if (
          item &&
          typeof item ===
            "object" &&
          typeof (
            item as Record<
              string,
              unknown
            >
          ).text ===
            "string"
        ) {
          chunks.push(
            (
              item as {
                text: string;
              }
            ).text
          );
        }
      }
    }

    return chunks.join(
      "\n"
    );
  }

  return "";
}

function parseJsonObject(
  raw: string
) {
  const trimmed =
    raw.trim();

  const fenced =
    trimmed.match(
      /```(?:json)?\s*([\s\S]*?)```/i
    );

  const candidate =
    fenced?.[1]?.trim() ??
    trimmed;

  const first =
    candidate.indexOf(
      "{"
    );
  const last =
    candidate.lastIndexOf(
      "}"
    );

  if (
    first === -1 ||
    last === -1 ||
    last <= first
  ) {
    throw new Error(
      "AI planner did not return a JSON object."
    );
  }

  return JSON.parse(
    candidate.slice(
      first,
      last + 1
    )
  ) as unknown;
}

function validateProposalShape(
  raw: unknown
) {
  if (
    !raw ||
    typeof raw !==
      "object"
  ) {
    throw new Error(
      "Invalid AI patch proposal."
    );
  }

  const record =
    raw as Record<
      string,
      unknown
    >;

  if (
    typeof record.canPatch !==
      "boolean" ||
    typeof record.reasoning !==
      "string" ||
    !Array.isArray(
      record.riskNotes
    )
  ) {
    throw new Error(
      "AI patch proposal is missing required fields."
    );
  }

  return record;
}

function verifyExactMatches(
  plan: SafePatchPlan,
  files: Array<{
    path: string;
    source: string;
  }>
) {
  const sourceMap =
    new Map(
      files.map(
        (file) => [
          file.path,
          file.source,
        ]
      )
    );

  for (
    const operation of
      plan.operations
  ) {
    const source =
      sourceMap.get(
        operation.path
      );

    if (!source) {
      throw new Error(
        `AI selected a file that was not provided in its source context: ${operation.path}`
      );
    }

    const matches =
      source.split(
        operation.find
      ).length - 1;

    if (
      matches !== 1
    ) {
      throw new Error(
        `AI find-text must match exactly once in ${operation.path}; matched ${matches} times.`
      );
    }
  }
}

export async function generateAiPatchProposal(
  task: AgentTask
): Promise<AiPatchProposal> {
  if (
    task.status !==
    "approved"
  ) {
    throw new Error(
      "AI Patch Planner only accepts approved tasks."
    );
  }

  if (
    task.risk ===
      "high" ||
    task.risk ===
      "critical"
  ) {
    throw new Error(
      "High/critical tasks are blocked from AI patch planning."
    );
  }

  const apiKey =
    process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "OPENAI_API_KEY is not configured."
    );
  }

  const model =
    process.env.AI_PATCH_MODEL ??
    "gpt-5.6-terra";

  const context =
    await collectContext(
      task
    );

  const fileContext =
    context.files
      .map(
        (file) =>
          `\n===== FILE: ${file.path} =====\n${file.source}\n===== END FILE =====`
      )
      .join("\n");

  const prompt =
    `You are the RAHVAR TIRE constrained source-code patch planner.

Your job is ONLY to PROPOSE a small safe patch for an already human-approved task.
You do not execute the patch.

TASK:
Title: ${task.title}
Description: ${task.description}
Target: ${task.target ?? "not specified"}
Risk: ${task.risk}

STRICT RULES:
1. Use ONLY source files included below.
2. Maximum 2 files and maximum 3 operations.
3. Each operation must use exact find/replace.
4. "find" MUST be copied verbatim from the provided source and must be specific enough to occur exactly once.
5. Keep the patch small and directly related to the approved task.
6. Do not touch prices, product specifications, certifications, stock, lead times, supplier claims, API routes, agents, secrets, env files, GitHub workflows, package files, or product data.
7. Do not invent facts.
8. Do not redesign unrelated parts of the website.
9. If the task is too vague, evidence is insufficient, or a safe patch is not justified, return canPatch=false.
10. Output JSON only, with exactly this shape:

{
  "canPatch": true,
  "reasoning": "short explanation",
  "riskNotes": ["short note"],
  "plan": {
    "summary": "short patch summary",
    "operations": [
      {
        "path": "exact/source/path.tsx",
        "find": "exact verbatim source text",
        "replace": "replacement source text"
      }
    ]
  }
}

For no safe patch:
{
  "canPatch": false,
  "reasoning": "why no patch should be made",
  "riskNotes": ["short note"]
}

SOURCE FILES:
${fileContext}`;

  const response =
    await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          authorization:
            `Bearer ${apiKey}`,
          "content-type":
            "application/json",
        },
        body:
          JSON.stringify({
            model,
            input:
              prompt,
            max_output_tokens:
              5000,
          }),
        cache: "no-store",
      }
    );

  const payload =
    await response.json();

  if (!response.ok) {
    const record =
      payload &&
      typeof payload ===
        "object"
        ? payload as Record<
            string,
            unknown
          >
        : {};

    throw new Error(
      `AI Patch Planner API ${response.status}: ${JSON.stringify(record).slice(0, 700)}`
    );
  }

  const text =
    extractResponseText(
      payload
    );

  const parsed =
    validateProposalShape(
      parseJsonObject(
        text
      )
    );

  const canPatch =
    parsed.canPatch as boolean;

  const reasoning =
    parsed.reasoning as string;

  const riskNotes =
    (
      parsed.riskNotes as unknown[]
    )
      .filter(
        (
          item
        ): item is string =>
          typeof item ===
          "string"
      )
      .slice(0, 8);

  if (!canPatch) {
    return {
      canPatch: false,
      reasoning,
      riskNotes,
      model,
      generatedAt:
        new Date().toISOString(),
    };
  }

  if (
    !parsed.plan ||
    typeof parsed.plan !==
      "object"
  ) {
    throw new Error(
      "AI planner returned canPatch=true without a plan."
    );
  }

  const plan =
    parsed.plan as SafePatchPlan;

  validateSafePatchPlan(
    plan
  );

  verifyExactMatches(
    plan,
    context.files
  );

  return {
    canPatch: true,
    reasoning,
    riskNotes,
    model,
    generatedAt:
      new Date().toISOString(),
    plan,
  };
}
