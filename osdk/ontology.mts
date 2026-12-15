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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6910 under ADR-2608130100 and ADR-0093.",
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

export const objIncorporationFiling = defineObject({
  apiName: "IncorporationFiling",
  displayName: "Incorporation Filing",
  pluralDisplayName: "Incorporation Filings",
  description: "A company formation filing record representing a prospective entity seeking registration under ISIC 6910.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedName: str(),
    jurisdictionCode: str(),
    filingStatus: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegisteredAgent = defineObject({
  apiName: "RegisteredAgent",
  displayName: "Registered Agent",
  pluralDisplayName: "Registered Agents",
  description: "A licensed registered-agent entity authorized to file and manage incorporation documents on behalf of founders.",
  primaryKeyPropertyApiName: "agentId",
  titlePropertyApiName: "agentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agentId: str(),
    licenseNumber: str(),
    activeStatus: bool(),
    jurisdictions: str(),
    registeredAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKycVerification = defineObject({
  apiName: "KycVerification",
  displayName: "KYC Verification",
  pluralDisplayName: "KYC Verifications",
  description: "A know-your-customer verification record associated with an incorporation filing, tracking identity and compliance checks.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    documentType: str(),
    verificationResult: str(),
    riskScore: dbl(),
    verifiedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistrarGovernor = defineObject({
  apiName: "RegistrarGovernor",
  displayName: "Registrar Governor",
  pluralDisplayName: "Registrar Governors",
  description: "The governance actor responsible for supervising registrar-LLM decisions, enforcing policy boundaries, and maintaining audit integrity.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    policyVersion: str(),
    enforcementMode: str(),
    auditTrailEnabled: bool(),
    lastPolicyUpdate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormationPhase = defineObject({
  apiName: "FormationPhase",
  displayName: "Formation Phase",
  pluralDisplayName: "Formation Phases",
  description: "A discrete phase in the company formation lifecycle, tracked through the StateGraph superstep loop.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    completed: bool(),
    startedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorporateIntelligence = defineObject({
  apiName: "CorporateIntelligence",
  displayName: "Corporate Intelligence",
  pluralDisplayName: "Corporate Intelligences",
  description: "An optional enrichment record providing corporate intelligence data linked to an incorporation filing for due diligence.",
  primaryKeyPropertyApiName: "intelId",
  titlePropertyApiName: "intelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intelId: str(),
    sourceProvider: str(),
    confidenceLevel: dbl(),
    flagsRaised: int(),
    retrievedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFilingAssignedToAgent = defineLink({
  apiName: "filingAssignedToAgent",
  one: {
    object: objIncorporationFiling,
    metadata: {
      apiName: "filingRecords",
      displayName: "filingRecords",
      pluralDisplayName: "filingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegisteredAgent,
    metadata: {
      apiName: "assignedAgent",
      displayName: "assignedAgent",
      pluralDisplayName: "assignedAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingRequiresKyc = defineLink({
  apiName: "filingRequiresKyc",
  one: {
    object: objIncorporationFiling,
    metadata: {
      apiName: "verificationRecords",
      displayName: "verificationRecords",
      pluralDisplayName: "verificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKycVerification,
    metadata: {
      apiName: "requiredFiling",
      displayName: "requiredFiling",
      pluralDisplayName: "requiredFiling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorSupervisesFiling = defineLink({
  apiName: "governorSupervisesFiling",
  one: {
    object: objRegistrarGovernor,
    metadata: {
      apiName: "supervisedFilings",
      displayName: "supervisedFilings",
      pluralDisplayName: "supervisedFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncorporationFiling,
    metadata: {
      apiName: "supervisingGovernor",
      displayName: "supervisingGovernor",
      pluralDisplayName: "supervisingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkFilingContainsPhase = defineLink({
  apiName: "filingContainsPhase",
  one: {
    object: objIncorporationFiling,
    metadata: {
      apiName: "phaseRecords",
      displayName: "phaseRecords",
      pluralDisplayName: "phaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormationPhase,
    metadata: {
      apiName: "containingFiling",
      displayName: "containingFiling",
      pluralDisplayName: "containingFiling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingEnrichedByIntel = defineLink({
  apiName: "filingEnrichedByIntel",
  one: {
    object: objIncorporationFiling,
    metadata: {
      apiName: "intelRecords",
      displayName: "intelRecords",
      pluralDisplayName: "intelRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorporateIntelligence,
    metadata: {
      apiName: "enrichingFiling",
      displayName: "enrichingFiling",
      pluralDisplayName: "enrichingFiling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitIncorporationFiling = defineCreateObjectAction({
  objectType: objIncorporationFiling,
  apiName: "submit-incorporation-filing",
  displayName: "Submit Incorporation Filing",
  description: "Transitions a draft filing to submitted status and triggers the registrar-LLM review pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedName: reqStr(),
    jurisdictionCode: reqStr(),
    filingStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveKycVerification = defineCreateObjectAction({
  objectType: objKycVerification,
  apiName: "approve-kyc-verification",
  displayName: "Approve KYC Verification",
  description: "Marks a pending KYC verification as passed after governor review and updates the linked filing status.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    documentType: reqStr(),
    verificationResult: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendRegisteredAgent = defineCreateObjectAction({
  objectType: objRegisteredAgent,
  apiName: "suspend-registered-agent",
  displayName: "Suspend Registered Agent",
  description: "Sets the agent's active status to false and blocks new filing assignments until reinstatement.",
  status: "active",
  parameterConfiguration: {
    agentId: reqStr(),
    licenseNumber: reqStr(),
    activeStatus: reqBool(),
    jurisdictions: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceFormationPhase = defineCreateObjectAction({
  objectType: objFormationPhase,
  apiName: "advance-formation-phase",
  displayName: "Advance Formation Phase",
  description: "Marks the current phase as completed and activates the next sequential phase in the StateGraph.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    completed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objRegistrarGovernor,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Applies a new policy version to the governor and logs the change in the audit trail.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    policyVersion: reqStr(),
    enforcementMode: reqStr(),
    auditTrailEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshCorporateIntelligence = defineCreateObjectAction({
  objectType: objCorporateIntelligence,
  apiName: "refresh-corporate-intelligence",
  displayName: "Refresh Corporate Intelligence",
  description: "Re-queries the corporate intelligence provider and updates confidence scores and flags.",
  status: "active",
  parameterConfiguration: {
    intelId: reqStr(),
    sourceProvider: reqStr(),
    confidenceLevel: reqDbl(),
    flagsRaised: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
