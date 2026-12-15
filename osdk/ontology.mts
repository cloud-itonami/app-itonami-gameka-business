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
  description: "Common governed interface for cloud-itonami/app-itonami-gameka-business under ADR-2608130100 and ADR-0093.",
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

export const objGameSpec = defineObject({
  apiName: "GameSpec",
  displayName: "Game Specification",
  pluralDisplayName: "Game Specifications",
  description: "A declarative specification for a game, stored in specs/, defining mechanics, balance, and runtime knobs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specName: str(),
    version: str(),
    isConsistent: bool(),
    estimatedCost: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildPipeline = defineObject({
  apiName: "BuildPipeline",
  displayName: "Build Pipeline",
  pluralDisplayName: "Build Pipelines",
  description: "A kbb invocation that reads a spec, checks it, renders runtime sources, and mirrors artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildId: str(),
    outputDirectory: str(),
    legsFile: str(),
    status: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAudioCue = defineObject({
  apiName: "AudioCue",
  displayName: "Audio Cue",
  pluralDisplayName: "Audio Cues",
  description: "An individual audio asset rendered on murakumo.cloud for a game build.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cueName: str(),
    renderHost: str(),
    durationMs: int(),
    isMirrored: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogEntry = defineObject({
  apiName: "CatalogEntry",
  displayName: "Catalog Entry",
  pluralDisplayName: "Catalog Entrys",
  description: "A registry entry in the gameka catalog, linking specs to their build history and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogId: str(),
    isicCode: str(),
    entryCount: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphServer = defineObject({
  apiName: "GraphServer",
  displayName: "Graph Server",
  pluralDisplayName: "Graph Servers",
  description: "The graph server (gameka.graphs.registry) that fronts catalog, build, and serving operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serverName: str(),
    endpointUrl: str(),
    isHealthy: bool(),
    uptimeSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuntimeTemplate = defineObject({
  apiName: "RuntimeTemplate",
  displayName: "Runtime Template",
  pluralDisplayName: "Runtime Templates",
  description: "A Clojure template file in runtime/ used to render playable game source from a spec.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    templatePath: str(),
    language: str(),
    templateVersion: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSpecHasBuild = defineLink({
  apiName: "specHasBuild",
  one: {
    object: objGameSpec,
    metadata: {
      apiName: "builds",
      displayName: "builds",
      pluralDisplayName: "builds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildPipeline,
    metadata: {
      apiName: "sourceSpec",
      displayName: "sourceSpec",
      pluralDisplayName: "sourceSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildProducesCue = defineLink({
  apiName: "buildProducesCue",
  one: {
    object: objBuildPipeline,
    metadata: {
      apiName: "audioCues",
      displayName: "audioCues",
      pluralDisplayName: "audioCues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAudioCue,
    metadata: {
      apiName: "producingBuild",
      displayName: "producingBuild",
      pluralDisplayName: "producingBuild",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogContainsSpec = defineLink({
  apiName: "catalogContainsSpec",
  one: {
    object: objCatalogEntry,
    metadata: {
      apiName: "specs",
      displayName: "specs",
      pluralDisplayName: "specs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGameSpec,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServerServesCatalog = defineLink({
  apiName: "serverServesCatalog",
  one: {
    object: objGraphServer,
    metadata: {
      apiName: "servedCatalogs",
      displayName: "servedCatalogs",
      pluralDisplayName: "servedCatalogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogEntry,
    metadata: {
      apiName: "servingServer",
      displayName: "servingServer",
      pluralDisplayName: "servingServer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecUsesTemplate = defineLink({
  apiName: "specUsesTemplate",
  one: {
    object: objGameSpec,
    metadata: {
      apiName: "templates",
      displayName: "templates",
      pluralDisplayName: "templates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeTemplate,
    metadata: {
      apiName: "usedBySpec",
      displayName: "usedBySpec",
      pluralDisplayName: "usedBySpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterGameSpec = defineCreateObjectAction({
  objectType: objGameSpec,
  apiName: "register-game-spec",
  displayName: "Register Game Specification",
  description: "Registers a new game specification into the catalog, validating consistency and computing initial cost estimates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specName: reqStr(),
    version: reqStr(),
    isConsistent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerBuild = defineCreateObjectAction({
  objectType: objBuildPipeline,
  apiName: "trigger-build",
  displayName: "Trigger Build",
  description: "Initiates a kbb build for a given game spec, rendering runtime sources and audio cues.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildId: reqStr(),
    outputDirectory: reqStr(),
    legsFile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMirrorAudioCue = defineCreateObjectAction({
  objectType: objAudioCue,
  apiName: "mirror-audio-cue",
  displayName: "Mirror Audio Cue",
  description: "Mirrors a rendered audio artifact from murakumo.cloud to the persistent artifact store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cueName: reqStr(),
    renderHost: reqStr(),
    durationMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshCatalog = defineCreateObjectAction({
  objectType: objCatalogEntry,
  apiName: "refresh-catalog",
  displayName: "Refresh Catalog",
  description: "Re-indexes the catalog from the current state of specs/ and build history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogId: reqStr(),
    isicCode: reqStr(),
    entryCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHealthCheckServer = defineCreateObjectAction({
  objectType: objGraphServer,
  apiName: "health-check-server",
  displayName: "Health Check Server",
  description: "Pings the graph server endpoint and updates its health status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serverName: reqStr(),
    endpointUrl: reqStr(),
    isHealthy: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
