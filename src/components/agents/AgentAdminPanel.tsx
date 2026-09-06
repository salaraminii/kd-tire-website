"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import type {
  AgentTask,
  SeoAuditResult,
} from "@/agents/types";
import {
  approveTask,
  completeTask,
  createTask,
  rejectTask,
  updateTaskStatus,
} from "@/agents/taskQueue";

const STORAGE_KEY =
  "rahvar-agent-task-queue-v2";

const TOKEN_KEY =
  "rahvar-agent-admin-token";

function uid() {
  return `task-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

function readTasks() {
  if (
    typeof window ===
    "undefined"
  ) {
    return [];
  }

  try {
    const raw =
      window.localStorage.getItem(
        STORAGE_KEY
      );

    if (!raw) {
      return [];
    }

    const parsed =
      JSON.parse(raw);

    return Array.isArray(parsed)
      ? (parsed as AgentTask[])
      : [];
  } catch {
    return [];
  }
}

function saveTasks(
  tasks: AgentTask[]
) {
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(tasks)
  );
}

export default function AgentAdminPanel() {
  const [
    tasks,
    setTasks,
  ] = useState<AgentTask[]>(
    []
  );

  const [
    token,
    setToken,
  ] = useState("");

  const [
    siteUrl,
    setSiteUrl,
  ] = useState(
    "https://kd-tire-website.vercel.app"
  );

  const [
    busyTaskId,
    setBusyTaskId,
  ] = useState<
    string | null
  >(null);

  const [
    message,
    setMessage,
  ] = useState<
    string | null
  >(null);

  useEffect(() => {
    setTasks(readTasks());

    const savedToken =
      window.sessionStorage.getItem(
        TOKEN_KEY
      );

    if (savedToken) {
      setToken(
        savedToken
      );
    }
  }, []);

  useEffect(() => {
    if (
      typeof window !==
      "undefined"
    ) {
      saveTasks(tasks);
    }
  }, [tasks]);

  const counts =
    useMemo(
      () => ({
        total:
          tasks.length,
        waiting:
          tasks.filter(
            (task) =>
              task.status ===
              "waiting_approval"
          ).length,
        approved:
          tasks.filter(
            (task) =>
              task.status ===
              "approved"
          ).length,
        done:
          tasks.filter(
            (task) =>
              task.status ===
              "done"
          ).length,
      }),
      [tasks]
    );

  function persistToken(
    value: string
  ) {
    setToken(value);

    if (
      typeof window !==
      "undefined"
    ) {
      if (value) {
        window.sessionStorage.setItem(
          TOKEN_KEY,
          value
        );
      } else {
        window.sessionStorage.removeItem(
          TOKEN_KEY
        );
      }
    }
  }

  function addSeoAuditTask() {
    const task =
      createTask({
        id: uid(),
        title:
          "Read-only SEO audit",
        description:
          "Audit sitemap-discovered pages for status, title, description, canonical, hreflang and H1. Do not modify the site.",
        requestedBy:
          "human",
        assignedTo:
          "seo",
        risk:
          "low",
        target:
          siteUrl,
      });

    setTasks(
      (current) => [
        task,
        ...current,
      ]
    );

    setMessage(
      "SEO audit task created. Low-risk read-only tasks can be run directly."
    );
  }

  function addProposalTask() {
    const task =
      updateTaskStatus(
        createTask({
          id: uid(),
          title:
            "SEO improvement proposal",
          description:
            "Review the latest read-only audit and propose improvements. Any site change requires approval and a later developer workflow.",
          requestedBy:
            "human",
          assignedTo:
            "seo",
          risk:
            "medium",
          target:
            siteUrl,
        }),
        "waiting_approval",
        "Medium-risk proposal requires human approval.",
        "orchestrator"
      );

    setTasks(
      (current) => [
        task,
        ...current,
      ]
    );
  }

  function updateTask(
    updated: AgentTask
  ) {
    setTasks(
      (current) =>
        current.map(
          (task) =>
            task.id ===
            updated.id
              ? updated
              : task
        )
    );
  }

  async function runSeoAuditTask(
    task: AgentTask
  ) {
    if (!token.trim()) {
      setMessage(
        "Enter the AGENT_ADMIN_TOKEN first."
      );
      return;
    }

    if (
      task.assignedTo !==
      "seo"
    ) {
      setMessage(
        "Phase 2 only executes the read-only SEO agent."
      );
      return;
    }

    setBusyTaskId(
      task.id
    );
    setMessage(null);

    const running =
      updateTaskStatus(
        task,
        "in_progress",
        "Read-only SEO audit started.",
        "seo"
      );

    updateTask(running);

    try {
      const response =
        await fetch(
          "/api/agents/seo-audit",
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
                siteUrl:
                  task.target ??
                  siteUrl,
                limit: 15,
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
            "SEO audit failed."
        );
      }

      const completed =
        completeTask(
          running,
          payload.result as SeoAuditResult,
          "seo"
        );

      updateTask(completed);

      setMessage(
        "Read-only SEO audit completed."
      );
    } catch (error) {
      const blocked =
        updateTaskStatus(
          running,
          "blocked",
          error instanceof Error
            ? error.message
            : "SEO audit failed.",
          "seo"
        );

      updateTask(blocked);

      setMessage(
        error instanceof Error
          ? error.message
          : "SEO audit failed."
      );
    } finally {
      setBusyTaskId(
        null
      );
    }
  }

  function removeTask(
    taskId: string
  ) {
    setTasks(
      (current) =>
        current.filter(
          (task) =>
            task.id !==
            taskId
        )
    );
  }

  return (
    <div className="space-y-5">

      <section className="rounded-2xl border border-black/7 bg-white p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto] lg:items-end">

          <label className="block">
            <span className="text-[11px] font-black uppercase tracking-[0.12em] text-[#52606D]">
              Site URL
            </span>

            <input
              value={
                siteUrl
              }
              onChange={(
                event
              ) =>
                setSiteUrl(
                  event
                    .target
                    .value
                )
              }
              className="mt-2 h-11 w-full rounded-xl border border-black/10 bg-[#F7F4EE] px-3 text-sm font-bold outline-none focus:border-[#F28C28]"
            />
          </label>

          <label className="block">
            <span className="text-[11px] font-black uppercase tracking-[0.12em] text-[#52606D]">
              Admin Token
            </span>

            <input
              type="password"
              value={token}
              onChange={(
                event
              ) =>
                persistToken(
                  event
                    .target
                    .value
                )
              }
              placeholder="AGENT_ADMIN_TOKEN"
              className="mt-2 h-11 w-full rounded-xl border border-black/10 bg-[#F7F4EE] px-3 text-sm font-bold outline-none focus:border-[#F28C28]"
            />

            <p className="mt-1 text-[10px] leading-4 text-[#52606D]">
              Stored only in this browser session.
            </p>
          </label>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={
                addSeoAuditTask
              }
              className="h-11 rounded-xl bg-[#14757A] px-4 text-xs font-black text-white transition hover:opacity-90"
            >
              New SEO Audit
            </button>

            <button
              type="button"
              onClick={
                addProposalTask
              }
              className="h-11 rounded-xl bg-[#F28C28] px-4 text-xs font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
            >
              New Proposal
            </button>
          </div>

        </div>

        {message && (
          <p className="mt-4 rounded-xl bg-[#F7F4EE] px-3 py-2 text-xs font-bold text-[#334155]">
            {message}
          </p>
        )}
      </section>

      <section className="grid gap-3 sm:grid-cols-4">
        {[
          [
            "Tasks",
            counts.total,
          ],
          [
            "Waiting approval",
            counts.waiting,
          ],
          [
            "Approved",
            counts.approved,
          ],
          [
            "Done",
            counts.done,
          ],
        ].map(
          ([
            label,
            value,
          ]) => (
            <div
              key={label}
              className="rounded-2xl border border-black/7 bg-white p-4"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#52606D]">
                {label}
              </p>
              <p className="mt-1 text-2xl font-black text-[#0E1B2A]">
                {value}
              </p>
            </div>
          )
        )}
      </section>

      <section className="space-y-3">
        {tasks.length ===
          0 && (
          <div className="rounded-2xl border border-dashed border-black/12 bg-white p-8 text-center">
            <p className="text-sm font-black text-[#0E1B2A]">
              No tasks yet.
            </p>
            <p className="mt-1 text-xs text-[#52606D]">
              Create a read-only SEO audit to test Phase 2.
            </p>
          </div>
        )}

        {tasks.map(
          (task) => {
            const result =
              task.result as
                | SeoAuditResult
                | undefined;

            return (
              <article
                key={task.id}
                className="rounded-2xl border border-black/7 bg-white p-5"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#0E1B2A] px-2.5 py-1 text-[10px] font-black uppercase text-white">
                        {task.assignedTo}
                      </span>

                      <span className="rounded-full bg-[#F7F4EE] px-2.5 py-1 text-[10px] font-black uppercase text-[#334155]">
                        {task.risk}
                      </span>

                      <span className="rounded-full bg-[#14757A]/10 px-2.5 py-1 text-[10px] font-black uppercase text-[#14757A]">
                        {task.status}
                      </span>
                    </div>

                    <h2 className="mt-3 text-lg font-black text-[#0E1B2A]">
                      {task.title}
                    </h2>

                    <p className="mt-1 max-w-3xl text-xs leading-6 text-[#52606D]">
                      {task.description}
                    </p>

                    {task.target && (
                      <p className="mt-2 text-[11px] font-bold text-[#334155]">
                        Target:{" "}
                        <span dir="ltr">
                          {task.target}
                        </span>
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    {task.status ===
                      "waiting_approval" && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            updateTask(
                              approveTask(
                                task
                              )
                            )
                          }
                          className="rounded-lg bg-[#14757A] px-3 py-2 text-[11px] font-black text-white"
                        >
                          Approve
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            updateTask(
                              rejectTask(
                                task,
                                "Rejected by admin."
                              )
                            )
                          }
                          className="rounded-lg border border-black/10 px-3 py-2 text-[11px] font-black text-[#0E1B2A]"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {task.assignedTo ===
                      "seo" &&
                      task.risk ===
                        "low" &&
                      [
                        "proposed",
                        "approved",
                        "blocked",
                      ].includes(
                        task.status
                      ) && (
                        <button
                          type="button"
                          disabled={
                            busyTaskId ===
                            task.id
                          }
                          onClick={() =>
                            runSeoAuditTask(
                              task
                            )
                          }
                          className="rounded-lg bg-[#F28C28] px-3 py-2 text-[11px] font-black text-[#0E1B2A] disabled:opacity-50"
                        >
                          {busyTaskId ===
                          task.id
                            ? "Running..."
                            : "Run Audit"}
                        </button>
                      )}

                    <button
                      type="button"
                      onClick={() =>
                        removeTask(
                          task.id
                        )
                      }
                      className="rounded-lg border border-black/10 px-3 py-2 text-[11px] font-black text-[#52606D]"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {result && (
                  <div className="mt-5 border-t border-black/6 pt-4">
                    <div className="grid gap-2 sm:grid-cols-4">
                      <div className="rounded-xl bg-[#F7F4EE] p-3">
                        <p className="text-[10px] font-black text-[#52606D]">
                          Pages
                        </p>
                        <p className="mt-1 text-xl font-black">
                          {result.pagesAudited}
                        </p>
                      </div>

                      <div className="rounded-xl bg-red-50 p-3">
                        <p className="text-[10px] font-black text-red-700">
                          Errors
                        </p>
                        <p className="mt-1 text-xl font-black text-red-800">
                          {result.summary.errors}
                        </p>
                      </div>

                      <div className="rounded-xl bg-amber-50 p-3">
                        <p className="text-[10px] font-black text-amber-700">
                          Warnings
                        </p>
                        <p className="mt-1 text-xl font-black text-amber-800">
                          {result.summary.warnings}
                        </p>
                      </div>

                      <div className="rounded-xl bg-emerald-50 p-3">
                        <p className="text-[10px] font-black text-emerald-700">
                          Pass/info
                        </p>
                        <p className="mt-1 text-xl font-black text-emerald-800">
                          {result.summary.info}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 space-y-2">
                      {result.pages.map(
                        (page) => (
                          <details
                            key={
                              page.url
                            }
                            className="rounded-xl border border-black/6 bg-[#F7F4EE] px-3 py-2.5"
                          >
                            <summary className="cursor-pointer text-[11px] font-black text-[#0E1B2A]">
                              <span dir="ltr">
                                {page.url}
                              </span>{" "}
                              — {page.status}
                            </summary>

                            <div className="mt-2 space-y-1.5 text-[11px] leading-5 text-[#52606D]">
                              {page.findings.map(
                                (
                                  finding,
                                  index
                                ) => (
                                  <p
                                    key={`${finding.code}-${index}`}
                                  >
                                    <strong>
                                      {finding.severity.toUpperCase()}
                                    </strong>
                                    {" · "}
                                    {finding.code}
                                    {" — "}
                                    {finding.message}
                                  </p>
                                )
                              )}
                            </div>
                          </details>
                        )
                      )}
                    </div>
                  </div>
                )}

                {task.auditLog &&
                  task.auditLog.length >
                    0 && (
                    <details className="mt-4 border-t border-black/6 pt-3">
                      <summary className="cursor-pointer text-[11px] font-black text-[#52606D]">
                        Audit log ({task.auditLog.length})
                      </summary>

                      <div className="mt-2 space-y-1">
                        {task.auditLog.map(
                          (event) => (
                            <p
                              key={event.id}
                              className="text-[10px] leading-5 text-[#64748B]"
                            >
                              {event.at} · {event.actor} · {event.message}
                            </p>
                          )
                        )}
                      </div>
                    </details>
                  )}
              </article>
            );
          }
        )}
      </section>

    </div>
  );
}
