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
  description: "Common governed interface for cloud-itonami/app-itonami-subaru under ADR-2608130100 and ADR-0093.",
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

export const objSatelliteNode = defineObject({
  apiName: "SatelliteNode",
  displayName: "Satellite Node",
  pluralDisplayName: "Satellite Nodes",
  description: "A physical satellite within the Subaru constellation operating under the transparent connectivity commons charter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    orbitalPlane: str(),
    launchTimestamp: ts(),
    operationalStatus: bool(),
    linkBudgetDb: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageZone = defineObject({
  apiName: "CoverageZone",
  displayName: "Coverage Zone",
  pluralDisplayName: "Coverage Zones",
  description: "A geographic region covered by one or more satellite nodes within the constellation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneName: str(),
    coverageAreaKm2: dbl(),
    minElevationDeg: dbl(),
    activeSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLinkBudgetRecord = defineObject({
  apiName: "LinkBudgetRecord",
  displayName: "Link Budget Record",
  pluralDisplayName: "Link Budget Records",
  description: "A computed link budget measurement between a satellite node and a ground station or peer satellite.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    computedAt: ts(),
    signalStrengthDb: dbl(),
    noiseFloorDb: dbl(),
    marginDb: dbl(),
    isWithinThreshold: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrbitalStewardshipEntry = defineObject({
  apiName: "OrbitalStewardshipEntry",
  displayName: "Orbital Stewardship Entry",
  pluralDisplayName: "Orbital Stewardship Entrys",
  description: "A stewardship record governing orbital slot allocation and deorbit planning for a satellite node.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stewardDid: str(),
    slotAssignment: str(),
    deorbitScheduledAt: ts(),
    stewardshipActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomProjection = defineObject({
  apiName: "DatomProjection",
  displayName: "Datom Projection",
  pluralDisplayName: "Datom Projections",
  description: "A canonical Datom projection emitted by the Subaru actor for transparent state reconciliation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectionTimestamp: ts(),
    datomKey: str(),
    datomValue: str(),
    isCanonical: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social cell post within the Subaru constellation actor used for community coordination and transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postAuthorDid: str(),
    postContent: str(),
    postedAt: ts(),
    isPublic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "coveringSatellites",
      displayName: "coveringSatellites",
      pluralDisplayName: "coveringSatellites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeasuresLink = defineLink({
  apiName: "measuresLink",
  one: {
    object: objSatelliteNode,
    metadata: {
      apiName: "linkBudgetRecords",
      displayName: "linkBudgetRecords",
      pluralDisplayName: "linkBudgetRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLinkBudgetRecord,
    metadata: {
      apiName: "measuredBySatellite",
      displayName: "measuredBySatellite",
      pluralDisplayName: "measuredBySatellite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernsOrbit = defineLink({
  apiName: "governsOrbit",
  one: {
    object: objOrbitalStewardshipEntry,
    metadata: {
      apiName: "governedSatellites",
      displayName: "governedSatellites",
      pluralDisplayName: "governedSatellites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSatelliteNode,
    metadata: {
      apiName: "governingEntry",
      displayName: "governingEntry",
      pluralDisplayName: "governingEntry",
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
      apiName: "projectedBySatellite",
      displayName: "projectedBySatellite",
      pluralDisplayName: "projectedBySatellite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthoredBy = defineLink({
  apiName: "authoredBy",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "authoredPosts",
      displayName: "authoredPosts",
      pluralDisplayName: "authoredPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrbitalStewardshipEntry,
    metadata: {
      apiName: "authorStewardship",
      displayName: "authorStewardship",
      pluralDisplayName: "authorStewardship",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSatelliteNode = defineCreateObjectAction({
  objectType: objSatelliteNode,
  apiName: "register-satellite-node",
  displayName: "Register Satellite Node",
  description: "Registers a new satellite node into the Subaru constellation with initial orbital and link budget parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    orbitalPlane: reqStr(),
    launchTimestamp: reqTs(),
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
  description: "Computes a new link budget record between a satellite node and a ground station or peer satellite.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    computedAt: reqTs(),
    signalStrengthDb: reqDbl(),
    noiseFloorDb: reqDbl(),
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
  description: "Assigns or updates orbital stewardship for a satellite node under the commons governance charter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stewardDid: reqStr(),
    slotAssignment: reqStr(),
    deorbitScheduledAt: reqTs(),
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
  description: "Emits a canonical Datom projection from the Subaru actor state for transparent reconciliation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectionTimestamp: reqTs(),
    datomKey: reqStr(),
    datomValue: reqStr(),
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
  description: "Publishes a new social post within the Subaru constellation actor for community coordination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postAuthorDid: reqStr(),
    postContent: reqStr(),
    postedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
