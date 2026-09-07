import type {
  Metadata,
} from "next";

import AgentAdminPanel from "@/components/agents/AgentAdminPanel";

export const metadata:
  Metadata = {
  title: {
    absolute:
      "RAHVAR TIRE Agent Control",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AgentAdminPage() {
  return (
    <main className="min-h-screen bg-[#F7F4EE] px-5 py-8 text-[#0E1B2A] sm:px-6">
      <div className="mx-auto max-w-7xl">

        <header className="rounded-2xl bg-[#0E1B2A] p-5 text-white md:p-6">
          <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#F28C28]">
            RAHVAR TIRE / AGENT CONTROL
          </p>

          <h1 className="mt-2 text-2xl font-black md:text-3xl">
            AI Task Queue
          </h1>

          <p className="mt-2 max-w-3xl text-xs leading-6 text-white/60">
            Phase 7 adds an AI Patch Planner for approved low/medium tasks. AI may propose exact source edits, but a second human approval is mandatory before the Phase 6 safety engine can create a branch and PR. Merge and production deployment remain human-controlled.
          </p>
        </header>

        <div className="mt-5">
          <AgentAdminPanel />
        </div>

      </div>
    </main>
  );
}
