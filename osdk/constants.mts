export const REPO_FULL_NAME = "cloud-itonami/app-itonami-houbun" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-houbun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.houbunarticlecorpus" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHoubun" as const;
export const ONTOLOGY_DISPLAY_NAME = "Houbun Article-Level Legal Corpus" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a global corpus of statutes, regulations and treaties addressed at the level of the individual article, with amendment lineage and content-addressed identity." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "ArticleProvision": "entityId",
  "AmendmentEvent": "entityId",
  "TreatyRecord": "entityId",
  "CorpusIngestRun": "entityId",
  "SurfaceDiscrepancy": "entityId"
} as const;
export const ACTION_BINDINGS = {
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
  },
  "promulgate-statute-record": {
    "objectType": "StatuteRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
