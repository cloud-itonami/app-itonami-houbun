import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mintArticleProvision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    articleNumber: {
      displayName: 'ArticleNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentHash: {
      displayName: 'ContentHash';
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
    fullText: {
      displayName: 'FullText';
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
    isSuperseded: {
      displayName: 'IsSuperseded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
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
    versionOrdinal: {
      displayName: 'VersionOrdinal';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Create a new article provision record with content-addressed identity, incrementing the version ordinal from the prior provision.
   */
  export interface Params {
    readonly articleNumber: ActionParam.PrimitiveType<'string'>;

    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fullText: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuperseded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionOrdinal?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new article provision record with content-addressed identity, incrementing the version ordinal from the prior provision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mintArticleProvision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mintArticleProvision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new article provision record with content-addressed identity, incrementing the version ordinal from the prior provision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} articleNumber
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fullText
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuperseded]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [versionOrdinal]
 */
export interface mintArticleProvision extends ActionDefinition<mintArticleProvision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mintArticleProvision';
    description: 'Create a new article provision record with content-addressed identity, incrementing the version ordinal from the prior provision.';
    displayName: 'Mint Article Provision';
    modifiedEntities: {
      ArticleProvision: {
        created: true;
        modified: false;
      };
    };
    parameters: mintArticleProvision.ParamsDefinition;
    rid: 'ri.action.mint-article-provision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mint-article-provision';

    signatures: mintArticleProvision.Signatures;
  };
  apiName: 'mintArticleProvision';
  type: 'action';
  unsanitizedApiName: 'mint-article-provision';
  osdkMetadata: typeof $osdkMetadata;
}

export const mintArticleProvision: mintArticleProvision = {
  apiName: 'mintArticleProvision',
  type: 'action',
  unsanitizedApiName: 'mint-article-provision',
  osdkMetadata: $osdkMetadata,
};
