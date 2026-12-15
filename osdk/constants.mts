export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6910" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-691-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.globalincorporationactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6910" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 6910 Incorporation Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the global company-formation actor covering incorporation filings, registered-agent oversight, KYC verification, and registrar-governed lifecycle management under ISIC Rev.5 code 6910." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/global-incorporation-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IncorporationFiling": "entityId",
  "RegisteredAgent": "agentId",
  "KycVerification": "verificationId",
  "RegistrarGovernor": "governorId",
  "FormationPhase": "phaseId",
  "CorporateIntelligence": "intelId"
} as const;
export const ACTION_BINDINGS = {
  "submit-incorporation-filing": {
    "objectType": "IncorporationFiling",
    "primaryKey": "entityId"
  },
  "approve-kyc-verification": {
    "objectType": "KycVerification",
    "primaryKey": "verificationId"
  },
  "suspend-registered-agent": {
    "objectType": "RegisteredAgent",
    "primaryKey": "agentId"
  },
  "advance-formation-phase": {
    "objectType": "FormationPhase",
    "primaryKey": "phaseId"
  },
  "update-governor-policy": {
    "objectType": "RegistrarGovernor",
    "primaryKey": "governorId"
  },
  "refresh-corporate-intelligence": {
    "objectType": "CorporateIntelligence",
    "primaryKey": "intelId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
