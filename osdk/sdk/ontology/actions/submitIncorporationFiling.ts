import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitIncorporationFiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingStatus: {
      displayName: 'FilingStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedName: {
      displayName: 'ProposedName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Transitions a draft filing to submitted status and triggers the registrar-LLM review pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly proposedName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a draft filing to submitted status and triggers the registrar-LLM review pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitIncorporationFiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitIncorporationFiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a draft filing to submitted status and triggers the registrar-LLM review pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filingStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} proposedName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitIncorporationFiling extends ActionDefinition<submitIncorporationFiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitIncorporationFiling';
    description: 'Transitions a draft filing to submitted status and triggers the registrar-LLM review pipeline.';
    displayName: 'Submit Incorporation Filing';
    modifiedEntities: {
      IncorporationFiling: {
        created: true;
        modified: false;
      };
    };
    parameters: submitIncorporationFiling.ParamsDefinition;
    rid: 'ri.action.submit-incorporation-filing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-incorporation-filing';

    signatures: submitIncorporationFiling.Signatures;
  };
  apiName: 'submitIncorporationFiling';
  type: 'action';
  unsanitizedApiName: 'submit-incorporation-filing';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitIncorporationFiling: submitIncorporationFiling = {
  apiName: 'submitIncorporationFiling',
  type: 'action',
  unsanitizedApiName: 'submit-incorporation-filing',
  osdkMetadata: $osdkMetadata,
};
