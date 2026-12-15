import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendRegisteredAgent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    agentId: {
      displayName: 'AgentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    jurisdictions: {
      displayName: 'Jurisdictions';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseNumber: {
      displayName: 'LicenseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Sets the agent's active status to false and blocks new filing assignments until reinstatement.
   */
  export interface Params {
    readonly activeStatus: ActionParam.PrimitiveType<'boolean'>;

    readonly agentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictions: ActionParam.PrimitiveType<'string'>;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the agent's active status to false and blocks new filing assignments until reinstatement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendRegisteredAgent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendRegisteredAgent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the agent's active status to false and blocks new filing assignments until reinstatement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} activeStatus
 * @param {ActionParam.PrimitiveType<"string">} agentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictions
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendRegisteredAgent extends ActionDefinition<suspendRegisteredAgent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendRegisteredAgent';
    description: "Sets the agent's active status to false and blocks new filing assignments until reinstatement.";
    displayName: 'Suspend Registered Agent';
    modifiedEntities: {
      RegisteredAgent: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendRegisteredAgent.ParamsDefinition;
    rid: 'ri.action.suspend-registered-agent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-registered-agent';

    signatures: suspendRegisteredAgent.Signatures;
  };
  apiName: 'suspendRegisteredAgent';
  type: 'action';
  unsanitizedApiName: 'suspend-registered-agent';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendRegisteredAgent: suspendRegisteredAgent = {
  apiName: 'suspendRegisteredAgent',
  type: 'action',
  unsanitizedApiName: 'suspend-registered-agent',
  osdkMetadata: $osdkMetadata,
};
