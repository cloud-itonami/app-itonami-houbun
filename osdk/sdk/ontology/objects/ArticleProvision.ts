import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StatuteRecord } from './StatuteRecord.js';
import type { TreatyRecord } from './TreatyRecord.js';
import type { AmendmentEvent } from './AmendmentEvent.js';
import type { CorpusIngestRun } from './CorpusIngestRun.js';
import type { SurfaceDiscrepancy } from './SurfaceDiscrepancy.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ArticleProvision {
  export type PropertyKeys =
    | 'amendmentCount'
    | 'articleNumber'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSuperseded'
    | 'lastAmendedAt'
    | 'ontologyVerificationState'
    | 'provisionText'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'versionDigest';

  export interface Links {
    readonly amendingEvent: $SingleLinkAccessor<AmendmentEvent>;
    readonly discrepancyRecord: $SingleLinkAccessor<SurfaceDiscrepancy>;
    readonly parentStatute: $SingleLinkAccessor<StatuteRecord>;
    readonly parentTreaty: $SingleLinkAccessor<TreatyRecord>;
    readonly sourceIngestRun: $SingleLinkAccessor<CorpusIngestRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AmendmentCount'
     */
    readonly amendmentCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArticleNumber'
     */
    readonly articleNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSuperseded'
     */
    readonly isSuperseded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAmendedAt'
     */
    readonly lastAmendedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvisionText'
     */
    readonly provisionText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VersionDigest'
     */
    readonly versionDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ArticleProvision, ArticleProvision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArticleProvision.Props = keyof ArticleProvision.Props,
  > = $Osdk.Instance<ArticleProvision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArticleProvision.Props = keyof ArticleProvision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ArticleProvision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ArticleProvision';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ArticleProvision.ObjectSet;
    props: ArticleProvision.Props;
    linksType: ArticleProvision.Links;
    strictProps: ArticleProvision.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ArticleProvision';
    description: 'Individual article or provision within a statute or treaty; the atomic citation unit of the houbun corpus.';
    displayName: 'Article Provision';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      amendingEvent: $ObjectMetadata.Link<AmendmentEvent, false>;
      discrepancyRecord: $ObjectMetadata.Link<SurfaceDiscrepancy, false>;
      parentStatute: $ObjectMetadata.Link<StatuteRecord, false>;
      parentTreaty: $ObjectMetadata.Link<TreatyRecord, false>;
      sourceIngestRun: $ObjectMetadata.Link<CorpusIngestRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AmendmentCount'
       */
      amendmentCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArticleNumber'
       */
      articleNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSuperseded'
       */
      isSuperseded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAmendedAt'
       */
      lastAmendedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionText'
       */
      provisionText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VersionDigest'
       */
      versionDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ArticleProvision';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ArticleProvision = {
  type: 'object',
  apiName: 'ArticleProvision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ArticleProvision',
  },
} satisfies ArticleProvision & { internalDoNotUseMetadata: { rid: string } } as ArticleProvision;
