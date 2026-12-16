<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gameka-business — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gameka-business-v1`
- **Display Name**: Gameka Business Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `gamekaBusinessToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gamekaBusinessToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GameSpec` (PK: `entityId`) — A declarative game specification read from specs/ that defines gameplay rules, balance parameters, and runtime knobs for a build.
- `BuildPipeline` (PK: `entityId`) — A build execution that turns a game spec into playable runtime sources via kbb produce legs.
- `CatalogEntry` (PK: `entityId`) — A registry entry in the gameka catalog that indexes available game specs and their metadata.
- `AudioCue` (PK: `entityId`) — An audio cue plan entry that prevents a build from being silent, mapped from the game spec's audio section.
- `GraphServer` (PK: `entityId`) — The graph server instance that fronts catalog, builds, and runtime serving for the gameka business layer.
- `RuntimeTemplate` (PK: `entityId`) — A Clojure template in runtime/ that is rendered into playable source code during a build.
