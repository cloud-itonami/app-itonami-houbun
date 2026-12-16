import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "Aggregate record representing a full statute or regulation, containing one or more article provisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    officialTitle: str(),
    enactmentDate: ts(),
    effectiveDate: ts(),
    isCurrentVersion: bool(),
    articleCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatyRecord = defineObject({
  apiName: "TreatyRecord",
  displayName: "Treaty Record",
  pluralDisplayName: "Treaty Records",
  description: "Aggregate record representing an international treaty or convention, containing article-level provisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    treatyNumber: str(),
    signatoryCount: int(),
    entryIntoForceDate: ts(),
    isInForce: bool(),
    depositaryAuthority: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArticleProvision = defineObject({
  apiName: "ArticleProvision",
  displayName: "Article Provision",
  pluralDisplayName: "Article Provisions",
  description: "Individual article or provision within a statute or treaty; the atomic citation unit of the houbun corpus.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    articleNumber: str(),
    provisionText: str(),
    versionDigest: str(),
    amendmentCount: int(),
    lastAmendedAt: ts(),
    isSuperseded: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAmendmentEvent = defineObject({
  apiName: "AmendmentEvent",
  displayName: "Amendment Event",
  pluralDisplayName: "Amendment Events",
  description: "Recorded amendment event carrying lineage between article provision versions; each event mints a new provision identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    amendmentDate: ts(),
    amendmentType: str(),
    priorProvisionId: str(),
    newProvisionId: str(),
    promulgatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorpusIngestRun = defineObject({
  apiName: "CorpusIngestRun",
  displayName: "Corpus Ingest Run",
  pluralDisplayName: "Corpus Ingest Runs",
  description: "Record of a single corpus ingestion execution, tracking source, validation digest, and execution mode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUri: str(),
    startedAt: ts(),
    completedAt: ts(),
    provisionsIngested: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurfaceDiscrepancy = defineObject({
  apiName: "SurfaceDiscrepancy",
  displayName: "Surface Discrepancy",
  pluralDisplayName: "Surface Discrepancys",
  description: "Flagged discrepancy between textual surfaces of a provision across different sources or versions, per ADR-0001.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisionId: str(),
    sourceAuri: str(),
    sourceBuri: str(),
    discrepancyType: str(),
    severity: dbl(),
    flaggedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStatuteContainsProvision = defineLink({
  apiName: "statuteContainsProvision",
  one: {
    object: objStatuteRecord,
    metadata: {
      apiName: "provisions",
      displayName: "provisions",
      pluralDisplayName: "provisions",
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

export const linkTreatyContainsProvision = defineLink({
  apiName: "treatyContainsProvision",
  one: {
    object: objTreatyRecord,
    metadata: {
      apiName: "provisions",
      displayName: "provisions",
      pluralDisplayName: "provisions",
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

export const linkAmendmentAmendsProvision = defineLink({
  apiName: "amendmentAmendsProvision",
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

export const linkIngestRunProducedProvision = defineLink({
  apiName: "ingestRunProducedProvision",
  one: {
    object: objCorpusIngestRun,
    metadata: {
      apiName: "ingestedProvisions",
      displayName: "ingestedProvisions",
      pluralDisplayName: "ingestedProvisions",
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

export const linkDiscrepancyAffectsProvision = defineLink({
  apiName: "discrepancyAffectsProvision",
  one: {
    object: objSurfaceDiscrepancy,
    metadata: {
      apiName: "affectedProvisions",
      displayName: "affectedProvisions",
      pluralDisplayName: "affectedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArticleProvision,
    metadata: {
      apiName: "discrepancyRecord",
      displayName: "discrepancyRecord",
      pluralDisplayName: "discrepancyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "houbunArticleCorpusToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "houbunArticleCorpusGovernedRecords",
      displayName: "houbunArticleCorpusGovernedRecords",
      pluralDisplayName: "houbunArticleCorpusGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "houbunArticleCorpusToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "houbunArticleCorpusDomainItems",
      displayName: "houbunArticleCorpusDomainItems",
      pluralDisplayName: "houbunArticleCorpusDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPromulgateStatuteRecord = defineCreateObjectAction({
  objectType: objStatuteRecord,
  apiName: "promulgate-statute-record",
  displayName: "Promulgate Statute Record",
  description: "Create or update a statute record with validated metadata, setting isCurrentVersion and articleCount.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    officialTitle: reqStr(),
    enactmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMintArticleProvision = defineCreateObjectAction({
  objectType: objArticleProvision,
  apiName: "mint-article-provision",
  displayName: "Mint Article Provision",
  description: "Mint a new article provision identity from an amendment event, computing versionDigest and linking to parent statute or treaty.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    articleNumber: reqStr(),
    provisionText: reqStr(),
    versionDigest: reqStr(),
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
  description: "Record an amendment event carrying lineage between prior and new provision identities.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    amendmentDate: reqTs(),
    amendmentType: reqStr(),
    priorProvisionId: reqStr(),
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
  description: "Initiate a corpus ingestion run with validation digest and execution mode, tracking source URI and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUri: reqStr(),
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
  description: "Flag a textual discrepancy between two source surfaces of an article provision, per ADR-0001 surface discrepancy protocol.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    provisionId: reqStr(),
    sourceAuri: reqStr(),
    sourceBuri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
