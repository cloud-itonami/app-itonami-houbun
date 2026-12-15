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
    amendmentTitle: {
      displayName: 'AmendmentTitle';
      multiplicity: false;
      nullable: false;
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
    isRatified: {
      displayName: 'IsRatified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    newContentHash: {
      displayName: 'NewContentHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    priorContentHash: {
      displayName: 'PriorContentHash';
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
   * Log an amendment event linking a prior and new content hash, marking the prior provision as superseded.
   */
  export interface Params {
    readonly amendmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly amendmentTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRatified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly newContentHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly priorContentHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log an amendment event linking a prior and new content hash, marking the prior provision as superseded.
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
 * Log an amendment event linking a prior and new content hash, marking the prior provision as superseded.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} amendmentDate
 * @param {ActionParam.PrimitiveType<"string">} amendmentTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRatified]
 * @param {ActionParam.PrimitiveType<"string">} [newContentHash]
 * @param {ActionParam.PrimitiveType<"string">} priorContentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAmendmentEvent extends ActionDefinition<recordAmendmentEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAmendmentEvent';
    description: 'Log an amendment event linking a prior and new content hash, marking the prior provision as superseded.';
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
