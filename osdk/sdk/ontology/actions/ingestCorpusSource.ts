import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestCorpusSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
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
    isSuccessful: {
      displayName: 'IsSuccessful';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provisionsProcessed: {
      displayName: 'ProvisionsProcessed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sourceCorpusUri: {
      displayName: 'SourceCorpusUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Initiate a new corpus ingest run for a given source URI, tracking progress and success status.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuccessful?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provisionsProcessed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sourceCorpusUri: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new corpus ingest run for a given source URI, tracking progress and success status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestCorpusSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestCorpusSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new corpus ingest run for a given source URI, tracking progress and success status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuccessful]
 * @param {ActionParam.PrimitiveType<"integer">} [provisionsProcessed]
 * @param {ActionParam.PrimitiveType<"string">} sourceCorpusUri
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestCorpusSource extends ActionDefinition<ingestCorpusSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestCorpusSource';
    description: 'Initiate a new corpus ingest run for a given source URI, tracking progress and success status.';
    displayName: 'Ingest Corpus Source';
    modifiedEntities: {
      CorpusIngestRun: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestCorpusSource.ParamsDefinition;
    rid: 'ri.action.ingest-corpus-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-corpus-source';

    signatures: ingestCorpusSource.Signatures;
  };
  apiName: 'ingestCorpusSource';
  type: 'action';
  unsanitizedApiName: 'ingest-corpus-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestCorpusSource: ingestCorpusSource = {
  apiName: 'ingestCorpusSource',
  type: 'action',
  unsanitizedApiName: 'ingest-corpus-source',
  osdkMetadata: $osdkMetadata,
};
