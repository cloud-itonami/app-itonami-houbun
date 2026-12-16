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
    amendmentCount: {
      displayName: 'AmendmentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    articleNumber: {
      displayName: 'ArticleNumber';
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
    isSuperseded: {
      displayName: 'IsSuperseded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAmendedAt: {
      displayName: 'LastAmendedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provisionText: {
      displayName: 'ProvisionText';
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
    versionDigest: {
      displayName: 'VersionDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mint a new article provision identity from an amendment event, computing versionDigest and linking to parent statute or treaty.
   */
  export interface Params {
    readonly amendmentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly articleNumber: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuperseded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAmendedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly provisionText: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mint a new article provision identity from an amendment event, computing versionDigest and linking to parent statute or treaty.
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
 * Mint a new article provision identity from an amendment event, computing versionDigest and linking to parent statute or treaty.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [amendmentCount]
 * @param {ActionParam.PrimitiveType<"string">} articleNumber
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuperseded]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAmendedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} provisionText
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} versionDigest
 */
export interface mintArticleProvision extends ActionDefinition<mintArticleProvision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mintArticleProvision';
    description: 'Mint a new article provision identity from an amendment event, computing versionDigest and linking to parent statute or treaty.';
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
