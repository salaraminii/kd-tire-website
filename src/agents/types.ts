export type AgentId =
  | "orchestrator"
  | "seo"
  | "research"
  | "product-data"
  | "validator"
  | "developer";

export type AgentRisk =
  | "low"
  | "medium"
  | "high"
  | "critical";

export type TaskStatus =
  | "proposed"
  | "waiting_approval"
  | "approved"
  | "in_progress"
  | "qa"
  | "blocked"
  | "rejected"
  | "done";

export type AgentPermission =
  | "read_public_web"
  | "read_project_files"
  | "analyze_catalogue"
  | "analyze_search_console"
  | "draft_content"
  | "draft_code"
  | "create_branch"
  | "open_pull_request"
  | "run_build"
  | "run_static_qa"
  | "request_human_approval";

export type RestrictedAction =
  | "push_main"
  | "deploy_production"
  | "publish_product_spec"
  | "change_price"
  | "send_customer_quote"
  | "delete_page"
  | "publish_unverified_claim";

export type AgentDefinition = {
  id: AgentId;
  name: string;
  purpose: string;
  permissions: AgentPermission[];
  prohibited: RestrictedAction[];
  defaultRisk: AgentRisk;
  requiresHumanApproval: boolean;
};

export type AgentAuditEvent = {
  id: string;
  at: string;
  type:
    | "created"
    | "approved"
    | "rejected"
    | "started"
    | "completed"
    | "blocked"
    | "note";
  actor: string;
  message: string;
};

export type AgentTask = {
  id: string;
  title: string;
  description: string;
  requestedBy: "human" | AgentId;
  assignedTo: AgentId;
  risk: AgentRisk;
  status: TaskStatus;
  target?: string;
  evidence?: string[];
  notes?: string[];
  result?: unknown;
  auditLog?: AgentAuditEvent[];
  createdAt: string;
  updatedAt: string;
  remoteId?: number;
  archived?: boolean;
  plannerProposal?: AiPatchProposal;
  patchApprovalStatus?: PatchApprovalStatus;
  patchApprovedAt?: string;
  patchApprovedBy?: string;
};

export type TaskDecision = {
  allowed: boolean;
  reason: string;
  nextStatus: TaskStatus;
};

export type SeoFinding = {
  url: string;
  severity:
    | "info"
    | "warning"
    | "error";
  code: string;
  message: string;
};

export type SeoPageAudit = {
  url: string;
  status: number;
  title: string | null;
  description: string | null;
  canonical: string | null;
  robots: string | null;
  hreflangCount: number;
  h1Count: number;
  findings: SeoFinding[];
};

export type SeoAuditResult = {
  auditedAt: string;
  siteUrl: string;
  pagesAudited: number;
  pages: SeoPageAudit[];
  summary: {
    errors: number;
    warnings: number;
    info: number;
  };
};

export type GscRow = {
  query: string;
  page: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
};

export type GscPerformanceResult = {
  property: string;
  startDate: string;
  endDate: string;
  fetchedAt: string;
  rows: GscRow[];
  summary: {
    clicks: number;
    impressions: number;
    ctr: number;
    averagePosition: number;
  };
};

export type ResearchFinding = {
  url: string;
  status: number;
  title: string | null;
  description: string | null;
  h1: string | null;
  wordCount: number;
  notes: string[];
};

export type ResearchResult = {
  researchedAt: string;
  targets: number;
  findings: ResearchFinding[];
};


export type DeveloperPrResult = {
  repository: string;
  branch: string;
  baseBranch: string;
  pullRequestNumber: number;
  pullRequestUrl: string;
  changedFiles: string[];
  mode: "approved-task-pr-scaffold";
  note: string;
};


export type SafePatchOperation = {
  path: string;
  find: string;
  replace: string;
};

export type SafePatchPlan = {
  summary: string;
  operations: SafePatchOperation[];
};

export type DeveloperPatchResult = {
  repository: string;
  branch: string;
  baseBranch: string;
  pullRequestNumber: number;
  pullRequestUrl: string;
  changedFiles: string[];
  additionsEstimate: number;
  deletionsEstimate: number;
  mode: "constrained-source-patch";
  note: string;
};


export type AiPatchProposal = {
  canPatch: boolean;
  reasoning: string;
  riskNotes: string[];
  model: string;
  generatedAt: string;
  plan?: SafePatchPlan;
};

export type PatchApprovalStatus =
  | "proposed"
  | "approved"
  | "rejected";
