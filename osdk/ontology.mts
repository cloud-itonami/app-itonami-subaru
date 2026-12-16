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

export const objSatelliteNode = defineObject({
  apiName: "SatelliteNode",
  displayName: "Satellite Node",
  pluralDisplayName: "Satellite Nodes",
  description: "A registered orbital node within the Subaru constellation, tracking hardware identity and operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeDesignation: str(),
    orbitalPlane: str(),
    altitudeKm: dbl(),
    isOperational: bool(),
    lastTelemetryAt: ts(),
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

export const objCoverageZone = defineObject({
  apiName: "CoverageZone",
  displayName: "Coverage Zone",
  pluralDisplayName: "Coverage Zones",
  description: "A geographic region covered by one or more satellite nodes, with signal quality metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneName: str(),
    minElevationDeg: dbl(),
    signalQualityDb: dbl(),
    isActive: bool(),
    lastUpdatedAt: ts(),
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

export const objLinkBudgetRecord = defineObject({
  apiName: "LinkBudgetRecord",
  displayName: "Link Budget Record",
  pluralDisplayName: "Link Budget Records",
  description: "Computed link budget parameters for a satellite-to-ground communication path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frequencyBand: str(),
    txPowerDbm: dbl(),
    antennaGainDb: dbl(),
    freeSpaceLossDb: dbl(),
    computedAt: ts(),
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

export const objOrbitalStewardshipEntry = defineObject({
  apiName: "OrbitalStewardshipEntry",
  displayName: "Orbital Stewardship Entry",
  pluralDisplayName: "Orbital Stewardship Entrys",
  description: "A governance record tracking stewardship responsibilities and decisions for orbital assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stewardDid: str(),
    decisionScope: str(),
    isApproved: bool(),
    reviewedAt: ts(),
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

export const objDatomProjection = defineObject({
  apiName: "DatomProjection",
  displayName: "Datom Projection",
  pluralDisplayName: "Datom Projections",
  description: "A canonical Datom projection emitted from the constellation for transparent audit and replay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectionDigest: str(),
    sourceActor: str(),
    isVerified: bool(),
    emittedAt: ts(),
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

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A public social communication post from the Subaru constellation, used for transparency and community engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    postAuthorDid: str(),
    isPublished: bool(),
    publishedAt: ts(),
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

export const linkCoversZone = defineLink({
  apiName: "coversZone",
  one: {
    object: objSatelliteNode,
    metadata: {
      apiName: "coveredZones",
      displayName: "coveredZones",
      pluralDisplayName: "coveredZones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageZone,
    metadata: {
      apiName: "coveringNodes",
      displayName: "coveringNodes",
      pluralDisplayName: "coveringNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComputesBudget = defineLink({
  apiName: "computesBudget",
  one: {
    object: objSatelliteNode,
    metadata: {
      apiName: "budgetRecords",
      displayName: "budgetRecords",
      pluralDisplayName: "budgetRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLinkBudgetRecord,
    metadata: {
      apiName: "sourceNode",
      displayName: "sourceNode",
      pluralDisplayName: "sourceNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStewardsNode = defineLink({
  apiName: "stewardsNode",
  one: {
    object: objOrbitalStewardshipEntry,
    metadata: {
      apiName: "stewardedNodes",
      displayName: "stewardedNodes",
      pluralDisplayName: "stewardedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSatelliteNode,
    metadata: {
      apiName: "stewardshipEntry",
      displayName: "stewardshipEntry",
      pluralDisplayName: "stewardshipEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectsDatom = defineLink({
  apiName: "projectsDatom",
  one: {
    object: objSatelliteNode,
    metadata: {
      apiName: "datomProjections",
      displayName: "datomProjections",
      pluralDisplayName: "datomProjections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomProjection,
    metadata: {
      apiName: "projectingNode",
      displayName: "projectingNode",
      pluralDisplayName: "projectingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnnouncesVia = defineLink({
  apiName: "announcesVia",
  one: {
    object: objDatomProjection,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "sourceProjection",
      displayName: "sourceProjection",
      pluralDisplayName: "sourceProjection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "subaruConnectivityCommonsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "subaruConnectivityCommonsGovernedRecords",
      displayName: "subaruConnectivityCommonsGovernedRecords",
      pluralDisplayName: "subaruConnectivityCommonsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSatelliteNode,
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
  apiName: "subaruConnectivityCommonsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "subaruConnectivityCommonsDomainItems",
      displayName: "subaruConnectivityCommonsDomainItems",
      pluralDisplayName: "subaruConnectivityCommonsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSatelliteNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSatelliteNode = defineCreateObjectAction({
  objectType: objSatelliteNode,
  apiName: "register-satellite-node",
  displayName: "Register Satellite Node",
  description: "Registers a new satellite node into the Subaru constellation with orbital parameters and operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeDesignation: reqStr(),
    orbitalPlane: reqStr(),
    altitudeKm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeLinkBudget = defineCreateObjectAction({
  objectType: objLinkBudgetRecord,
  apiName: "compute-link-budget",
  displayName: "Compute Link Budget",
  description: "Computes a link budget record for a satellite-to-ground communication path using frequency, power, gain, and loss parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frequencyBand: reqStr(),
    txPowerDbm: reqDbl(),
    antennaGainDb: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignOrbitalStewardship = defineCreateObjectAction({
  objectType: objOrbitalStewardshipEntry,
  apiName: "assign-orbital-stewardship",
  displayName: "Assign Orbital Stewardship",
  description: "Assigns stewardship responsibility for a satellite node to a steward identified by DID, with approval gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stewardDid: reqStr(),
    decisionScope: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitDatomProjection = defineCreateObjectAction({
  objectType: objDatomProjection,
  apiName: "emit-datom-projection",
  displayName: "Emit Datom Projection",
  description: "Emits a canonical Datom projection from the constellation state for transparent audit and deterministic replay.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectionDigest: reqStr(),
    sourceActor: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Publishes a social communication post from the Subaru constellation for public transparency and community engagement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    postAuthorDid: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
