export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2421" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-242-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.managementorganizationanalysis" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2421" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-2421 Management & Organization Analysis Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the ISCO-08 2421 occupation (Management and Organization Analysts), modeling the cognitive intake-advise-govern-decide-commit pipeline with a closed operation vocabulary, audit l" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/management-organization-analysis-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngagementRecord": "entityId",
  "AnalysisPhase": "entityId",
  "OperationProposal": "entityId",
  "AuditLedgerEntry": "entityId",
  "FactsSnapshot": "entityId",
  "GovernanceDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-engagement": {
    "objectType": "EngagementRecord",
    "primaryKey": "entityId"
  },
  "submit-operation-proposal": {
    "objectType": "OperationProposal",
    "primaryKey": "entityId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "capture-facts-snapshot": {
    "objectType": "FactsSnapshot",
    "primaryKey": "entityId"
  },
  "advance-analysis-phase": {
    "objectType": "AnalysisPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
