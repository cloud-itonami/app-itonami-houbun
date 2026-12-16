import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAmendmentEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amendmentDate: {
      displayName: 'AmendmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    amendmentType: {
      displayName: 'AmendmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    newProvisionId: {
      displayName: 'NewProvisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    priorProvisionId: {
      displayName: 'PriorProvisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    promulgatedAt: {
      displayName: 'PromulgatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Record an amendment event carrying lineage between prior and new provision identities.
   */
  export interface Params {
    readonly amendmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly amendmentType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly newProvisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly priorProvisionId: ActionParam.PrimitiveType<'string'>;

    readonly promulgatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an amendment event carrying lineage between prior and new provision identities.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAmendmentEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAmendmentEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an amendment event carrying lineage between prior and new provision identities.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} amendmentDate
 * @param {ActionParam.PrimitiveType<"string">} amendmentType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [newProvisionId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} priorProvisionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [promulgatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAmendmentEvent extends ActionDefinition<recordAmendmentEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAmendmentEvent';
    description: 'Record an amendment event carrying lineage between prior and new provision identities.';
    displayName: 'Record Amendment Event';
    modifiedEntities: {
      AmendmentEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAmendmentEvent.ParamsDefinition;
    rid: 'ri.action.record-amendment-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-amendment-event';

    signatures: recordAmendmentEvent.Signatures;
  };
  apiName: 'recordAmendmentEvent';
  type: 'action';
  unsanitizedApiName: 'record-amendment-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAmendmentEvent: recordAmendmentEvent = {
  apiName: 'recordAmendmentEvent',
  type: 'action',
  unsanitizedApiName: 'record-amendment-event',
  osdkMetadata: $osdkMetadata,
};
