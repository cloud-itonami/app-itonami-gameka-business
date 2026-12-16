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

export const objGameSpec = defineObject({
  apiName: "GameSpec",
  displayName: "Game Specification",
  pluralDisplayName: "Game Specifications",
  description: "A declarative game specification read from specs/ that defines gameplay rules, balance parameters, and runtime knobs for a build.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specName: str(),
    specVersion: str(),
    balanceScore: dbl(),
    isRegistered: bool(),
    registeredAt: ts(),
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

export const objBuildPipeline = defineObject({
  apiName: "BuildPipeline",
  displayName: "Build Pipeline",
  pluralDisplayName: "Build Pipelines",
  description: "A build execution that turns a game spec into playable runtime sources via kbb produce legs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildId: str(),
    outputPath: str(),
    legCount: int(),
    startedAt: ts(),
    completedAt: ts(),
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

export const objCatalogEntry = defineObject({
  apiName: "CatalogEntry",
  displayName: "Catalog Entry",
  pluralDisplayName: "Catalog Entrys",
  description: "A registry entry in the gameka catalog that indexes available game specs and their metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogKey: str(),
    displayName: str(),
    isicCode: str(),
    isActive: bool(),
    lastRefreshedAt: ts(),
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

export const objAudioCue = defineObject({
  apiName: "AudioCue",
  displayName: "Audio Cue",
  pluralDisplayName: "Audio Cues",
  description: "An audio cue plan entry that prevents a build from being silent, mapped from the game spec's audio section.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cueName: str(),
    cueType: str(),
    durationMs: int(),
    volumeLevel: dbl(),
    isMirrored: bool(),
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

export const objGraphServer = defineObject({
  apiName: "GraphServer",
  displayName: "Graph Server",
  pluralDisplayName: "Graph Servers",
  description: "The graph server instance that fronts catalog, builds, and runtime serving for the gameka business layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serverName: str(),
    endpointUrl: str(),
    port: int(),
    isHealthy: bool(),
    lastHealthCheckAt: ts(),
    uptimeSeconds: int(),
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

export const objRuntimeTemplate = defineObject({
  apiName: "RuntimeTemplate",
  displayName: "Runtime Template",
  pluralDisplayName: "Runtime Templates",
  description: "A Clojure template in runtime/ that is rendered into playable source code during a build.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    templateName: str(),
    templatePath: str(),
    renderCount: int(),
    lastRenderedAt: ts(),
    isActive: bool(),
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

export const linkGameSpecBuildPipeline = defineLink({
  apiName: "gameSpecBuildPipeline",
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

export const linkCatalogEntryGameSpec = defineLink({
  apiName: "catalogEntryGameSpec",
  one: {
    object: objCatalogEntry,
    metadata: {
      apiName: "indexedSpecs",
      displayName: "indexedSpecs",
      pluralDisplayName: "indexedSpecs",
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

export const linkGameSpecAudioCue = defineLink({
  apiName: "gameSpecAudioCue",
  one: {
    object: objGameSpec,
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
      apiName: "sourceSpec",
      displayName: "sourceSpec",
      pluralDisplayName: "sourceSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildPipelineRuntimeTemplate = defineLink({
  apiName: "buildPipelineRuntimeTemplate",
  one: {
    object: objBuildPipeline,
    metadata: {
      apiName: "renderedTemplates",
      displayName: "renderedTemplates",
      pluralDisplayName: "renderedTemplates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeTemplate,
    metadata: {
      apiName: "sourceBuild",
      displayName: "sourceBuild",
      pluralDisplayName: "sourceBuild",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGraphServerCatalogEntry = defineLink({
  apiName: "graphServerCatalogEntry",
  one: {
    object: objGraphServer,
    metadata: {
      apiName: "servedEntries",
      displayName: "servedEntries",
      pluralDisplayName: "servedEntries",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "gamekaBusinessToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "gamekaBusinessGovernedRecords",
      displayName: "gamekaBusinessGovernedRecords",
      pluralDisplayName: "gamekaBusinessGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGameSpec,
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
  apiName: "gamekaBusinessToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "gamekaBusinessDomainItems",
      displayName: "gamekaBusinessDomainItems",
      pluralDisplayName: "gamekaBusinessDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGameSpec,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterGameSpec = defineCreateObjectAction({
  objectType: objGameSpec,
  apiName: "register-game-spec",
  displayName: "Register Game Spec",
  description: "Admits a game specification into the catalog after validation, setting isRegistered to true and recording the registration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specName: reqStr(),
    specVersion: reqStr(),
    balanceScore: reqDbl(),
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
  description: "Initiates a kbb produce build for a given game spec, creating a new BuildPipeline record with executionMode set and startedAt timestamped.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildId: reqStr(),
    outputPath: reqStr(),
    legCount: reqInt(),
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
  description: "Re-indexes all registered game specs into the catalog, updating lastRefreshedAt and syncing isActive status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogKey: reqStr(),
    displayName: reqStr(),
    isicCode: reqStr(),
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
  description: "Copies an audio cue asset to the persistent audio store, setting isMirrored to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cueName: reqStr(),
    cueType: reqStr(),
    durationMs: reqInt(),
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
  description: "Pings the graph server endpoint and updates isHealthy and lastHealthCheckAt accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serverName: reqStr(),
    endpointUrl: reqStr(),
    port: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
