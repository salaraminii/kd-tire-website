import type {
  AgentDefinition,
  AgentId,
} from "./types";

const neverAutoPublish = [
  "push_main",
  "deploy_production",
  "publish_product_spec",
  "change_price",
  "send_customer_quote",
  "delete_page",
  "publish_unverified_claim",
] as const;

export const AGENT_REGISTRY: Record<
  AgentId,
  AgentDefinition
> = {
  orchestrator: {
    id: "orchestrator",
    name: "Orchestrator AI",
    purpose:
      "Break human goals into auditable tasks, assign the right specialist agent, and stop risky work until approval exists.",
    permissions: [
      "read_project_files",
      "request_human_approval",
    ],
    prohibited: [...neverAutoPublish],
    defaultRisk: "medium",
    requiresHumanApproval: true,
  },

  seo: {
    id: "seo",
    name: "SEO Agent",
    purpose:
      "Run read-only technical SEO and Search Console performance audits, propose improvements, and never modify or mass-publish pages without approval.",
    permissions: [
      "read_public_web",
      "read_project_files",
      "analyze_search_console",
      "draft_content",
      "request_human_approval",
    ],
    prohibited: [...neverAutoPublish],
    defaultRisk: "medium",
    requiresHumanApproval: true,
  },

  research: {
    id: "research",
    name: "Research Agent",
    purpose:
      "Research suppliers, market demand, competitors, standards, and buyer requirements while separating sourced facts from inference.",
    permissions: [
      "read_public_web",
      "read_project_files",
      "analyze_catalogue",
      "request_human_approval",
    ],
    prohibited: [...neverAutoPublish],
    defaultRisk: "medium",
    requiresHumanApproval: true,
  },

  "product-data": {
    id: "product-data",
    name: "Product Data Agent",
    purpose:
      "Transform supplier catalogue data into normalized product records without inventing missing specifications.",
    permissions: [
      "read_project_files",
      "analyze_catalogue",
      "draft_content",
      "request_human_approval",
    ],
    prohibited: [...neverAutoPublish],
    defaultRisk: "high",
    requiresHumanApproval: true,
  },

  validator: {
    id: "validator",
    name: "QA / Technical Validator",
    purpose:
      "Check product data, content, SEO changes, and code outputs for missing evidence, contradictions, and unsafe publication.",
    permissions: [
      "read_project_files",
      "analyze_catalogue",
      "run_static_qa",
      "request_human_approval",
    ],
    prohibited: [...neverAutoPublish],
    defaultRisk: "high",
    requiresHumanApproval: true,
  },

  developer: {
    id: "developer",
    name: "Developer Agent",
    purpose:
      "Implement approved changes on a non-main branch, run the build, and prepare a pull request for review.",
    permissions: [
      "read_project_files",
      "draft_code",
      "create_branch",
      "open_pull_request",
      "run_build",
      "run_static_qa",
      "request_human_approval",
    ],
    prohibited: [...neverAutoPublish],
    defaultRisk: "high",
    requiresHumanApproval: true,
  },
};

export function getAgent(
  id: AgentId
) {
  return AGENT_REGISTRY[id];
}
