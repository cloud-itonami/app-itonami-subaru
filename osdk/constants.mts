export const REPO_FULL_NAME = "cloud-itonami/app-itonami-subaru" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-subaru-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.subaruconnectivitycommons" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSubaru" as const;
export const ONTOLOGY_DISPLAY_NAME = "Subaru Connectivity Commons Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an open, transparent, non-profit satellite connectivity commons modeling link budgets, coverage, orbital stewardship, and canonical Datom projections." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/subaru-connectivity-commons-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SatelliteNode": "entityId",
  "CoverageZone": "entityId",
  "LinkBudgetRecord": "entityId",
  "OrbitalStewardshipEntry": "entityId",
  "DatomProjection": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-satellite-node": {
    "objectType": "SatelliteNode",
    "primaryKey": "entityId"
  },
  "compute-link-budget": {
    "objectType": "LinkBudgetRecord",
    "primaryKey": "entityId"
  },
  "assign-orbital-stewardship": {
    "objectType": "OrbitalStewardshipEntry",
    "primaryKey": "entityId"
  },
  "emit-datom-projection": {
    "objectType": "DatomProjection",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
