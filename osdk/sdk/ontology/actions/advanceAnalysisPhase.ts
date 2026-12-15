import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceAnalysisPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enteredAt: {
      displayName: 'EnteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHumanApprovalRequired: {
      displayName: 'IsHumanApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceOrder: {
      displayName: 'SequenceOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Transitions the engagement to the next phase in the cognitive pipeline (intake → advise → govern → decide → commit/hold).
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enteredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHumanApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly sequenceOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the engagement to the next phase in the cognitive pipeline (intake → advise → govern → decide → commit/hold).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceAnalysisPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceAnalysisPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the engagement to the next phase in the cognitive pipeline (intake → advise → govern → decide → commit/hold).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enteredAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHumanApprovalRequired]
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"integer">} sequenceOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceAnalysisPhase extends ActionDefinition<advanceAnalysisPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceAnalysisPhase';
    description: 'Transitions the engagement to the next phase in the cognitive pipeline (intake → advise → govern → decide → commit/hold).';
    displayName: 'Advance Analysis Phase';
    modifiedEntities: {
      AnalysisPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceAnalysisPhase.ParamsDefinition;
    rid: 'ri.action.advance-analysis-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-analysis-phase';

    signatures: advanceAnalysisPhase.Signatures;
  };
  apiName: 'advanceAnalysisPhase';
  type: 'action';
  unsanitizedApiName: 'advance-analysis-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceAnalysisPhase: advanceAnalysisPhase = {
  apiName: 'advanceAnalysisPhase',
  type: 'action',
  unsanitizedApiName: 'advance-analysis-phase',
  osdkMetadata: $osdkMetadata,
};
