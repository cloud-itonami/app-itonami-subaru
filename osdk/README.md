<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-subaru — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-subaru-v1`
- **Display Name**: Subaru Connectivity Commons
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `subaruConnectivityCommonsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `subaruConnectivityCommonsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SatelliteNode` (PK: `entityId`) — A registered orbital node within the Subaru constellation, tracking hardware identity and operational status.
- `CoverageZone` (PK: `entityId`) — A geographic region covered by one or more satellite nodes, with signal quality metrics.
- `LinkBudgetRecord` (PK: `entityId`) — Computed link budget parameters for a satellite-to-ground communication path.
- `OrbitalStewardshipEntry` (PK: `entityId`) — A governance record tracking stewardship responsibilities and decisions for orbital assets.
- `DatomProjection` (PK: `entityId`) — A canonical Datom projection emitted from the constellation for transparent audit and replay.
- `SocialPost` (PK: `entityId`) — A public social communication post from the Subaru constellation, used for transparency and community engagement.
