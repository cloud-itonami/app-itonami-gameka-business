export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gameka-business" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gameka-business-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gamekabusiness" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGamekaBusiness" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gameka Business Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the business layer of game making: catalog of gameSpecs, build pipelines, audio rendering, and serving infrastructure." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "AudioCue": "entityId",
  "CatalogEntry": "entityId",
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
  "mirror-audio-cue": {
    "objectType": "AudioCue",
    "primaryKey": "entityId"
  },
  "refresh-catalog": {
    "objectType": "CatalogEntry",
    "primaryKey": "entityId"
  },
  "health-check-server": {
    "objectType": "GraphServer",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
