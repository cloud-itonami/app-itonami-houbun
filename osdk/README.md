<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-houbun — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-houbun-v1`
- **Display Name**: Houbun Article-Level Legal Corpus
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `houbunArticleCorpusToRepositoryAnchor` -> `gov.RepositoryAnchor`, `houbunArticleCorpusToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `StatuteRecord` (PK: `entityId`) — Aggregate record representing a full statute or regulation, containing one or more article provisions.
- `TreatyRecord` (PK: `entityId`) — Aggregate record representing an international treaty or convention, containing article-level provisions.
- `ArticleProvision` (PK: `entityId`) — Individual article or provision within a statute or treaty; the atomic citation unit of the houbun corpus.
- `AmendmentEvent` (PK: `entityId`) — Recorded amendment event carrying lineage between article provision versions; each event mints a new provision identity.
- `CorpusIngestRun` (PK: `entityId`) — Record of a single corpus ingestion execution, tracking source, validation digest, and execution mode.
- `SurfaceDiscrepancy` (PK: `entityId`) — Flagged discrepancy between textual surfaces of a provision across different sources or versions, per ADR-0001.
