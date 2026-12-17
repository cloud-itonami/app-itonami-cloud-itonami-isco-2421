<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isco-2421 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-242-v1`
- **Display Name**: ISCO-2421 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `isco2421ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isco2421ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Isco2421SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISCO-2421).
- `Isco2421ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ShokugyoGyoseiBunrui.
- `Isco2421CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISCO-2421 concepts to external registries.
- `Isco2421Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISCO-2421.
