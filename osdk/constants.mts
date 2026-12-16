export const REPO_FULL_NAME = "cloud-itonami/app-itonami-houbun" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-houbun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.houbunarticlecorpus" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHoubun" as const;
export const ONTOLOGY_DISPLAY_NAME = "Houbun Article-Level Legal Corpus" as const;
export const ONTOLOGY_SUMMARY = "Article-level ontology for statutes, regulations, and treaties where citations resolve to individual provisions, amendments mint new identities, and surface discrepancies are tracked across ingested c" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "houbunArticleCorpusToRepositoryAnchor",
    "fromObject": "StatuteRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "houbunArticleCorpusToCanonicalParent",
    "fromObject": "StatuteRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/houbun-article-corpus-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatuteRecord": "entityId",
  "TreatyRecord": "entityId",
  "ArticleProvision": "entityId",
  "AmendmentEvent": "entityId",
  "CorpusIngestRun": "entityId",
  "SurfaceDiscrepancy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promulgate-statute-record": {
    "objectType": "StatuteRecord",
    "primaryKey": "entityId"
  },
  "mint-article-provision": {
    "objectType": "ArticleProvision",
    "primaryKey": "entityId"
  },
  "record-amendment-event": {
    "objectType": "AmendmentEvent",
    "primaryKey": "entityId"
  },
  "ingest-corpus-source": {
    "objectType": "CorpusIngestRun",
    "primaryKey": "entityId"
  },
  "flag-surface-discrepancy": {
    "objectType": "SurfaceDiscrepancy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
