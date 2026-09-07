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

const TOKEN_KEY =
  "rahvar-agent-admin-token";

function uid() {
  return `task-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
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
    busy,
    setBusy,
  ] = useState(false);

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
    if (token) {
      void loadSharedTasks(
        token
      );
    }
  }, [token]);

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

  function authHeaders(
    currentToken =
      token
  ) {
    return {
      "content-type":
        "application/json",
      authorization:
        `Bearer ${currentToken.trim()}`,
    };
  }

  async function loadSharedTasks(
    currentToken =
      token
  ) {
    if (!currentToken.trim()) {
      return;
    }

    setBusy(true);

    try {
      const response =
        await fetch(
          "/api/agents/tasks",
          {
            headers:
              authHeaders(
                currentToken
              ),
            cache:
              "no-store",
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
            "Could not load shared queue."
        );
      }

      setTasks(
        payload.tasks as AgentTask[]
      );

      setMessage(
        "Shared GitHub queue loaded."
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not load shared queue."
      );
    } finally {
      setBusy(false);
    }
  }

  async function testConnection() {
    if (!token.trim()) {
      setMessage(
        "Enter the admin token first."
      );
      return;
    }

    setBusy(true);

    try {
      const response =
        await fetch(
          "/api/agents/tasks?test=1",
          {
            headers:
              authHeaders(),
            cache:
              "no-store",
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
            "GitHub connection test failed."
        );
      }

      setMessage(
        `Connected to ${payload.connection.repository}.`
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Connection test failed."
      );
    } finally {
      setBusy(false);
    }
  }

  async function createRemoteTask(
    task: AgentTask
  ) {
    const response =
      await fetch(
        "/api/agents/tasks",
        {
          method: "POST",
          headers:
            authHeaders(),
          body:
            JSON.stringify({
              task,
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
          "Could not create shared task."
      );
    }

    const created =
      payload.task as AgentTask;

    setTasks(
      (current) => [
        created,
        ...current,
      ]
    );

    return created;
  }

  async function updateRemoteTask(
    task: AgentTask
  ) {
    const response =
      await fetch(
        "/api/agents/tasks",
        {
          method: "PATCH",
          headers:
            authHeaders(),
          body:
            JSON.stringify({
              task,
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
          "Could not update shared task."
      );
    }

    const updated =
      payload.task as AgentTask;

    setTasks(
      (current) =>
        current.map(
          (item) =>
            item.id ===
            updated.id
              ? updated
              : item
        )
    );

    return updated;
  }

  async function addSeoAuditTask() {
    if (!token.trim()) {
      setMessage(
        "Enter the admin token first."
      );
      return;
    }

    setBusy(true);

    try {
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

      await createRemoteTask(
        task
      );

      setMessage(
        "Shared SEO audit task created."
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not create task."
      );
    } finally {
      setBusy(false);
    }
  }

  async function addProposalTask() {
    if (!token.trim()) {
      setMessage(
        "Enter the admin token first."
      );
      return;
    }

    setBusy(true);

    try {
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

      await createRemoteTask(
        task
      );

      setMessage(
        "Shared proposal task created."
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not create proposal."
      );
    } finally {
      setBusy(false);
    }
  }

  async function runSeoAuditTask(
    task: AgentTask
  ) {
    if (!token.trim()) {
      setMessage(
        "Enter the admin token first."
      );
      return;
    }

    setBusyTaskId(
      task.id
    );

    try {
      const running =
        updateTaskStatus(
          task,
          "in_progress",
          "Read-only SEO audit started.",
          "seo"
        );

      const persistedRunning =
        await updateRemoteTask(
          running
        );

      const response =
        await fetch(
          "/api/agents/seo-audit",
          {
            method: "POST",
            headers:
              authHeaders(),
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
          persistedRunning,
          payload.result as SeoAuditResult,
          "seo"
        );

      await updateRemoteTask(
        completed
      );

      setMessage(
        "SEO audit completed and saved to the shared queue."
      );
    } catch (error) {
      const blocked =
        updateTaskStatus(
          task,
          "blocked",
          error instanceof Error
            ? error.message
            : "SEO audit failed.",
          "seo"
        );

      try {
        await updateRemoteTask(
          blocked
        );
      } catch {
        // Keep original error message.
      }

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

  async function decideTask(
    task: AgentTask,
    decision:
      | "approve"
      | "reject"
  ) {
    try {
      const updated =
        decision ===
        "approve"
          ? approveTask(task)
          : rejectTask(
              task,
              "Rejected by admin."
            );

      await updateRemoteTask(
        updated
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not save decision."
      );
    }
  }

  async function removeTask(
    task: AgentTask
  ) {
    if (!task.remoteId) {
      return;
    }

    try {
      const response =
        await fetch(
          "/api/agents/tasks",
          {
            method: "PATCH",
            headers:
              authHeaders(),
            body:
              JSON.stringify({
                task,
                archive: true,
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
            "Could not archive task."
        );
      }

      setTasks(
        (current) =>
          current.filter(
            (item) =>
              item.id !==
              task.id
          )
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not archive task."
      );
    }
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
              value={siteUrl}
              onChange={(
                event
              ) =>
                setSiteUrl(
                  event.target.value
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
                  event.target.value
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
              disabled={busy}
              onClick={() =>
                void testConnection()
              }
              className="h-11 rounded-xl border border-black/10 bg-white px-3 text-xs font-black text-[#0E1B2A] disabled:opacity-50"
            >
              Test GitHub
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() =>
                void loadSharedTasks()
              }
              className="h-11 rounded-xl border border-black/10 bg-white px-3 text-xs font-black text-[#0E1B2A] disabled:opacity-50"
            >
              Refresh
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() =>
                void addSeoAuditTask()
              }
              className="h-11 rounded-xl bg-[#14757A] px-4 text-xs font-black text-white transition hover:opacity-90 disabled:opacity-50"
            >
              New SEO Audit
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() =>
                void addProposalTask()
              }
              className="h-11 rounded-xl bg-[#F28C28] px-4 text-xs font-black text-[#0E1B2A] transition hover:bg-[#FF9B35] disabled:opacity-50"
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
          ["Tasks", counts.total],
          ["Waiting approval", counts.waiting],
          ["Approved", counts.approved],
          ["Done", counts.done],
        ].map(
          ([label, value]) => (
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
        {tasks.length === 0 && (
          <div className="rounded-2xl border border-dashed border-black/12 bg-white p-8 text-center">
            <p className="text-sm font-black text-[#0E1B2A]">
              No shared tasks yet.
            </p>
            <p className="mt-1 text-xs text-[#52606D]">
              Test GitHub, then create a read-only SEO audit.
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

                      {task.remoteId && (
                        <span className="text-[10px] font-black text-[#94A3B8]">
                          GitHub #{task.remoteId}
                        </span>
                      )}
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
                    {task.status === "waiting_approval" && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            void decideTask(
                              task,
                              "approve"
                            )
                          }
                          className="rounded-lg bg-[#14757A] px-3 py-2 text-[11px] font-black text-white"
                        >
                          Approve
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            void decideTask(
                              task,
                              "reject"
                            )
                          }
                          className="rounded-lg border border-black/10 px-3 py-2 text-[11px] font-black text-[#0E1B2A]"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {task.assignedTo === "seo" &&
                      task.risk === "low" &&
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
                            busyTaskId === task.id
                          }
                          onClick={() =>
                            void runSeoAuditTask(
                              task
                            )
                          }
                          className="rounded-lg bg-[#F28C28] px-3 py-2 text-[11px] font-black text-[#0E1B2A] disabled:opacity-50"
                        >
                          {busyTaskId === task.id
                            ? "Running..."
                            : "Run Audit"}
                        </button>
                      )}

                    <button
                      type="button"
                      onClick={() =>
                        void removeTask(
                          task
                        )
                      }
                      className="rounded-lg border border-black/10 px-3 py-2 text-[11px] font-black text-[#52606D]"
                    >
                      Archive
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
                            key={page.url}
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
                  task.auditLog.length > 0 && (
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
