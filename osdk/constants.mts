export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gameka-business" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gameka-business-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gamekabusiness" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGamekaBusiness" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gameka Business Ontology" as const;
export const ONTOLOGY_SUMMARY = "The business layer of game making: catalog of game specs, build pipelines, audio cues, runtime templates, and the graph server that fronts all of it." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "gamekaBusinessToRepositoryAnchor",
    "fromObject": "GameSpec",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "gamekaBusinessToCanonicalParent",
    "fromObject": "GameSpec",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/gameka-business-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GameSpec": "entityId",
  "BuildPipeline": "entityId",
  "CatalogEntry": "entityId",
  "AudioCue": "entityId",
  "GraphServer": "entityId",
  "RuntimeTemplate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-game-spec": {
    "objectType": "GameSpec",
    "primaryKey": "entityId"
  },
  "trigger-build": {
    "objectType": "BuildPipeline",
    "primaryKey": "entityId"
  },
  "refresh-catalog": {
    "objectType": "CatalogEntry",
    "primaryKey": "entityId"
  },
  "mirror-audio-cue": {
    "objectType": "AudioCue",
    "primaryKey": "entityId"
  },
  "health-check-server": {
    "objectType": "GraphServer",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
