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
  description: "Common governed interface for cloud-itonami/app-itonami-houbun under ADR-2608130100 and ADR-0093.",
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

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "Aggregate record representing a statute or regulation as a whole, containing one or more article provisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    officialTitle: str(),
    enactedDate: ts(),
    effectiveDate: ts(),
    isInForce: bool(),
    isicRev5Code: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArticleProvision = defineObject({
  apiName: "ArticleProvision",
  displayName: "Article Provision",
  pluralDisplayName: "Article Provisions",
  description: "The atomic unit of legal text — a single article, paragraph, or clause within a statute or treaty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    articleNumber: str(),
    fullText: str(),
    contentHash: str(),
    versionOrdinal: int(),
    lastModified: ts(),
    isSuperseded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAmendmentEvent = defineObject({
  apiName: "AmendmentEvent",
  displayName: "Amendment Event",
  pluralDisplayName: "Amendment Events",
  description: "Record of a legislative amendment that mints a new article identity while keeping the prior version resolvable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    amendmentDate: ts(),
    amendmentTitle: str(),
    priorContentHash: str(),
    newContentHash: str(),
    isRatified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatyRecord = defineObject({
  apiName: "TreatyRecord",
  displayName: "Treaty Record",
  pluralDisplayName: "Treaty Records",
  description: "Aggregate record for an international treaty or convention, containing article-level provisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    treatyName: str(),
    signatoryCount: int(),
    entryIntoForceDate: ts(),
    depositaryAuthority: str(),
    isOpenForSignature: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorpusIngestRun = defineObject({
  apiName: "CorpusIngestRun",
  displayName: "Corpus Ingest Run",
  pluralDisplayName: "Corpus Ingest Runs",
  description: "Record of a single ingestion pipeline execution that populates or updates article provisions from source corpora.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceCorpusUri: str(),
    startedAt: ts(),
    completedAt: ts(),
    provisionsProcessed: int(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurfaceDiscrepancy = defineObject({
  apiName: "SurfaceDiscrepancy",
  displayName: "Surface Discrepancy",
  pluralDisplayName: "Surface Discrepancys",
  description: "Recorded inconsistency between the repository's self-descriptions (AGENTS.md, kotodama.jsonld, PROJECT.jsonld, etc.) as tracked by ADR-0001.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFile: str(),
    discrepancyType: str(),
    description: str(),
    detectedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsArticleProvision = defineLink({
  apiName: "containsArticleProvision",
  one: {
    object: objStatuteRecord,
    metadata: {
      apiName: "articleProvisions",
      displayName: "articleProvisions",
      pluralDisplayName: "articleProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArticleProvision,
    metadata: {
      apiName: "parentStatute",
      displayName: "parentStatute",
      pluralDisplayName: "parentStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAmendsArticleProvision = defineLink({
  apiName: "amendsArticleProvision",
  one: {
    object: objAmendmentEvent,
    metadata: {
      apiName: "amendedProvisions",
      displayName: "amendedProvisions",
      pluralDisplayName: "amendedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArticleProvision,
    metadata: {
      apiName: "amendingEvent",
      displayName: "amendingEvent",
      pluralDisplayName: "amendingEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatyContainsProvision = defineLink({
  apiName: "treatyContainsProvision",
  one: {
    object: objTreatyRecord,
    metadata: {
      apiName: "treatyProvisions",
      displayName: "treatyProvisions",
      pluralDisplayName: "treatyProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArticleProvision,
    metadata: {
      apiName: "parentTreaty",
      displayName: "parentTreaty",
      pluralDisplayName: "parentTreaty",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIngestRunProducedProvision = defineLink({
  apiName: "ingestRunProducedProvision",
  one: {
    object: objCorpusIngestRun,
    metadata: {
      apiName: "producedProvisions",
      displayName: "producedProvisions",
      pluralDisplayName: "producedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArticleProvision,
    metadata: {
      apiName: "sourceIngestRun",
      displayName: "sourceIngestRun",
      pluralDisplayName: "sourceIngestRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlagsSurfaceDiscrepancy = defineLink({
  apiName: "flagsSurfaceDiscrepancy",
  one: {
    object: objStatuteRecord,
    metadata: {
      apiName: "surfaceDiscrepancies",
      displayName: "surfaceDiscrepancies",
      pluralDisplayName: "surfaceDiscrepancies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurfaceDiscrepancy,
    metadata: {
      apiName: "flaggedStatute",
      displayName: "flaggedStatute",
      pluralDisplayName: "flaggedStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionMintArticleProvision = defineCreateObjectAction({
  objectType: objArticleProvision,
  apiName: "mint-article-provision",
  displayName: "Mint Article Provision",
  description: "Create a new article provision record with content-addressed identity, incrementing the version ordinal from the prior provision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    articleNumber: reqStr(),
    fullText: reqStr(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAmendmentEvent = defineCreateObjectAction({
  objectType: objAmendmentEvent,
  apiName: "record-amendment-event",
  displayName: "Record Amendment Event",
  description: "Log an amendment event linking a prior and new content hash, marking the prior provision as superseded.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    amendmentDate: reqTs(),
    amendmentTitle: reqStr(),
    priorContentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCorpusSource = defineCreateObjectAction({
  objectType: objCorpusIngestRun,
  apiName: "ingest-corpus-source",
  displayName: "Ingest Corpus Source",
  description: "Initiate a new corpus ingest run for a given source URI, tracking progress and success status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceCorpusUri: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSurfaceDiscrepancy = defineCreateObjectAction({
  objectType: objSurfaceDiscrepancy,
  apiName: "flag-surface-discrepancy",
  displayName: "Flag Surface Discrepancy",
  description: "Record a newly detected inconsistency between repository self-descriptions for triage and resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFile: reqStr(),
    discrepancyType: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromulgateStatuteRecord = defineCreateObjectAction({
  objectType: objStatuteRecord,
  apiName: "promulgate-statute-record",
  displayName: "Promulgate Statute Record",
  description: "Create or update a statute aggregate record, setting effective date and in-force status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    officialTitle: reqStr(),
    enactedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
