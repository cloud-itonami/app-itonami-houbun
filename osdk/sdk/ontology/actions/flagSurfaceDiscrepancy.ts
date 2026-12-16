import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSurfaceDiscrepancy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    discrepancyType: {
      displayName: 'DiscrepancyType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    flaggedAt: {
      displayName: 'FlaggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sourceAuri: {
      displayName: 'SourceAuri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceBuri: {
      displayName: 'SourceBuri';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Flag a textual discrepancy between two source surfaces of an article provision, per ADR-0001 surface discrepancy protocol.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly discrepancyType?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly provisionId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severity?: ActionParam.PrimitiveType<'double'> | null;

    readonly sourceAuri: ActionParam.PrimitiveType<'string'>;

    readonly sourceBuri: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a textual discrepancy between two source surfaces of an article provision, per ADR-0001 surface discrepancy protocol.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSurfaceDiscrepancy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSurfaceDiscrepancy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a textual discrepancy between two source surfaces of an article provision, per ADR-0001 surface discrepancy protocol.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [discrepancyType]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [flaggedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} provisionId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [severity]
 * @param {ActionParam.PrimitiveType<"string">} sourceAuri
 * @param {ActionParam.PrimitiveType<"string">} sourceBuri
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSurfaceDiscrepancy extends ActionDefinition<flagSurfaceDiscrepancy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSurfaceDiscrepancy';
    description: 'Flag a textual discrepancy between two source surfaces of an article provision, per ADR-0001 surface discrepancy protocol.';
    displayName: 'Flag Surface Discrepancy';
    modifiedEntities: {
      SurfaceDiscrepancy: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSurfaceDiscrepancy.ParamsDefinition;
    rid: 'ri.action.flag-surface-discrepancy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-surface-discrepancy';

    signatures: flagSurfaceDiscrepancy.Signatures;
  };
  apiName: 'flagSurfaceDiscrepancy';
  type: 'action';
  unsanitizedApiName: 'flag-surface-discrepancy';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSurfaceDiscrepancy: flagSurfaceDiscrepancy = {
  apiName: 'flagSurfaceDiscrepancy',
  type: 'action',
  unsanitizedApiName: 'flag-surface-discrepancy',
  osdkMetadata: $osdkMetadata,
};
