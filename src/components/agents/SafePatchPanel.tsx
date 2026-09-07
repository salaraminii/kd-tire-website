"use client";

import {
  useState,
} from "react";

import type {
  AgentTask,
  DeveloperPatchResult,
  SafePatchPlan,
} from "@/agents/types";

type Props = {
  task: AgentTask;
  token: string;
  onUpdated:
    (task: AgentTask) => void;
  onMessage:
    (message: string) => void;
};

export default function SafePatchPanel({
  task,
  token,
  onUpdated,
  onMessage,
}: Props) {
  const [
    open,
    setOpen,
  ] = useState(false);

  const [
    path,
    setPath,
  ] = useState("");

  const [
    find,
    setFind,
  ] = useState("");

  const [
    replace,
    setReplace,
  ] = useState("");

  const [
    summary,
    setSummary,
  ] = useState("");

  const [
    busy,
    setBusy,
  ] = useState(false);

  const result =
    task.result &&
    typeof task.result ===
      "object" &&
    "mode" in task.result &&
    task.result.mode ===
      "constrained-source-patch"
      ? task.result as DeveloperPatchResult
      : undefined;

  async function runPatch() {
    if (!token.trim()) {
      onMessage(
        "Enter the admin token first."
      );
      return;
    }

    if (
      task.status !==
      "approved"
    ) {
      onMessage(
        "Task must be approved before a source patch."
      );
      return;
    }

    const plan:
      SafePatchPlan = {
      summary:
        summary.trim(),
      operations: [
        {
          path:
            path.trim(),
          find,
          replace,
        },
      ],
    };

    setBusy(true);

    try {
      const response =
        await fetch(
          "/api/agents/developer-patch",
          {
            method: "POST",
            headers: {
              "content-type":
                "application/json",
              authorization:
                `Bearer ${token.trim()}`,
            },
            body:
              JSON.stringify({
                task,
                plan,
              }),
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
            "Safe patch failed."
        );
      }

      onUpdated(
        payload.task as AgentTask
      );

      onMessage(
        `Safe code patch PR #${payload.result.pullRequestNumber} created.`
      );

      setOpen(false);
    } catch (error) {
      onMessage(
        error instanceof Error
          ? error.message
          : "Safe patch failed."
      );
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    return (
      <div className="mt-4 rounded-xl border border-[#F28C28]/25 bg-[#F28C28]/6 p-4">
        <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#F28C28]">
          Constrained Source Patch
        </p>

        <p className="mt-2 text-[11px] font-bold">
          PR #{result.pullRequestNumber}
        </p>

        <p className="mt-1 text-[11px] text-[#52606D]">
          {result.changedFiles.join(", ")}
        </p>

        <a
          href={
            result.pullRequestUrl
          }
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex rounded-lg bg-[#0E1B2A] px-3 py-2 text-[11px] font-black text-white"
        >
          Open Patch PR
        </a>
      </div>
    );
  }

  if (
    task.status !==
    "approved" ||
    task.risk === "high" ||
    task.risk === "critical"
  ) {
    return null;
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() =>
          setOpen(
            (value) =>
              !value
          )
        }
        className="rounded-lg border border-[#0E1B2A]/15 bg-white px-3 py-2 text-[11px] font-black text-[#0E1B2A]"
      >
        {open
          ? "Close Safe Patch"
          : "Safe Code Patch"}
      </button>

      {open && (
        <div className="mt-3 rounded-xl border border-black/7 bg-[#F7F4EE] p-4">

          <p className="text-[11px] font-black text-[#0E1B2A]">
            Phase 6 constrained patch
          </p>

          <p className="mt-1 text-[10px] leading-5 text-[#64748B]">
            Exact-match replacement only. Protected files, API routes, agent code, env files, product data, package files and GitHub workflows are blocked.
          </p>

          <div className="mt-3 grid gap-3">

            <input
              value={summary}
              onChange={(
                event
              ) =>
                setSummary(
                  event.target.value
                )
              }
              placeholder="Patch summary"
              className="h-10 rounded-lg border border-black/10 bg-white px-3 text-xs outline-none focus:border-[#F28C28]"
            />

            <input
              value={path}
              onChange={(
                event
              ) =>
                setPath(
                  event.target.value
                )
              }
              placeholder="src/app/[locale]/about/page.tsx"
              dir="ltr"
              className="h-10 rounded-lg border border-black/10 bg-white px-3 text-xs outline-none focus:border-[#F28C28]"
            />

            <textarea
              value={find}
              onChange={(
                event
              ) =>
                setFind(
                  event.target.value
                )
              }
              placeholder="Exact text to find (must match once)"
              className="min-h-[100px] rounded-lg border border-black/10 bg-white p-3 font-mono text-[11px] outline-none focus:border-[#F28C28]"
            />

            <textarea
              value={replace}
              onChange={(
                event
              ) =>
                setReplace(
                  event.target.value
                )
              }
              placeholder="Replacement text"
              className="min-h-[100px] rounded-lg border border-black/10 bg-white p-3 font-mono text-[11px] outline-none focus:border-[#F28C28]"
            />

            <button
              type="button"
              disabled={busy}
              onClick={() =>
                void runPatch()
              }
              className="h-10 w-fit rounded-lg bg-[#F28C28] px-4 text-[11px] font-black text-[#0E1B2A] disabled:opacity-50"
            >
              {busy
                ? "Creating patch PR..."
                : "Create Safe Patch PR"}
            </button>

          </div>

        </div>
      )}
    </div>
  );
}
