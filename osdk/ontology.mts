import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2421 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEngagementRecord = defineObject({
  apiName: "EngagementRecord",
  displayName: "Engagement Record",
  pluralDisplayName: "Engagement Records",
  description: "A single engagement or consultation with a small business or community organization, capturing the scope, participants, and outcome of the analysis work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementId: str(),
    organizationName: str(),
    engagementType: str(),
    startDate: ts(),
    endDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnalysisPhase = defineObject({
  apiName: "AnalysisPhase",
  displayName: "Analysis Phase",
  pluralDisplayName: "Analysis Phases",
  description: "A discrete phase in the cognitive pipeline (intake, advise, govern, decide, commit/hold) as modeled in the langgraph StateGraph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    enteredAt: ts(),
    completedAt: ts(),
    isHumanApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationProposal = defineObject({
  apiName: "OperationProposal",
  displayName: "Operation Proposal",
  pluralDisplayName: "Operation Proposals",
  description: "A proposed operation within the closed operation vocabulary declared by mgmtanalyst.operation; anything outside the vocabulary is refused.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    operationName: str(),
    proposedBy: str(),
    proposedAt: ts(),
    isApproved: bool(),
    refusalReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger recording decisions, approvals, refusals, and state transitions for full traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerEntryId: str(),
    eventType: str(),
    recordedAt: ts(),
    actorIdentity: str(),
    detailPayload: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFactsSnapshot = defineObject({
  apiName: "FactsSnapshot",
  displayName: "Facts Snapshot",
  pluralDisplayName: "Facts Snapshots",
  description: "A point-in-time capture of organizational facts and metrics used as input to the analysis pipeline, sourced from the facts.kotoba module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotId: str(),
    capturedAt: ts(),
    metricCount: int(),
    dataQualityScore: dbl(),
    sourceSystem: str(),
    isStale: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The final decision produced by the governor phase, either committing an operation or holding it for further review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    governorVersion: str(),
    confidenceScore: dbl(),
    requiresEscalation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementPhases = defineLink({
  apiName: "engagementPhases",
  one: {
    object: objEngagementRecord,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnalysisPhase,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseOperationProposals = defineLink({
  apiName: "phaseOperationProposals",
  one: {
    object: objAnalysisPhase,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationProposal,
    metadata: {
      apiName: "originatingPhase",
      displayName: "originatingPhase",
      pluralDisplayName: "originatingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalGovernanceDecisions = defineLink({
  apiName: "proposalGovernanceDecisions",
  one: {
    object: objOperationProposal,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "subjectProposal",
      displayName: "subjectProposal",
      pluralDisplayName: "subjectProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementAuditEntries = defineLink({
  apiName: "engagementAuditEntries",
  one: {
    object: objEngagementRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFactsSnapshotEngagements = defineLink({
  apiName: "factsSnapshotEngagements",
  one: {
    object: objFactsSnapshot,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngagementRecord,
    metadata: {
      apiName: "sourceSnapshot",
      displayName: "sourceSnapshot",
      pluralDisplayName: "sourceSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenEngagement = defineCreateObjectAction({
  objectType: objEngagementRecord,
  apiName: "open-engagement",
  displayName: "Open Engagement",
  description: "Creates a new engagement record for a business or community organization, initializing the analysis pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engagementId: reqStr(),
    organizationName: reqStr(),
    engagementType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitOperationProposal = defineCreateObjectAction({
  objectType: objOperationProposal,
  apiName: "submit-operation-proposal",
  displayName: "Submit Operation Proposal",
  description: "Submits a proposed operation from the closed vocabulary for governor review; proposals outside the vocabulary are automatically refused.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    operationName: reqStr(),
    proposedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Records the governor's decision (commit, hold, or refuse) on an operation proposal, with optional human-approval interrupt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a state transition, decision, or refusal event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureFactsSnapshot = defineCreateObjectAction({
  objectType: objFactsSnapshot,
  apiName: "capture-facts-snapshot",
  displayName: "Capture Facts Snapshot",
  description: "Captures a point-in-time snapshot of organizational facts and metrics for use as pipeline input.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotId: reqStr(),
    capturedAt: reqTs(),
    metricCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceAnalysisPhase = defineCreateObjectAction({
  objectType: objAnalysisPhase,
  apiName: "advance-analysis-phase",
  displayName: "Advance Analysis Phase",
  description: "Transitions the engagement to the next phase in the cognitive pipeline (intake → advise → govern → decide → commit/hold).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
