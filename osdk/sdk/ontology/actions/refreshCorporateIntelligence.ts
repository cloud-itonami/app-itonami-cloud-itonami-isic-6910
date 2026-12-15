import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshCorporateIntelligence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    flagsRaised: {
      displayName: 'FlagsRaised';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intelId: {
      displayName: 'IntelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceProvider: {
      displayName: 'SourceProvider';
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
   * Re-queries the corporate intelligence provider and updates confidence scores and flags.
   */
  export interface Params {
    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagsRaised: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intelId: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceProvider: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-queries the corporate intelligence provider and updates confidence scores and flags.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshCorporateIntelligence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshCorporateIntelligence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-queries the corporate intelligence provider and updates confidence scores and flags.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} flagsRaised
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intelId
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceProvider
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshCorporateIntelligence extends ActionDefinition<refreshCorporateIntelligence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshCorporateIntelligence';
    description: 'Re-queries the corporate intelligence provider and updates confidence scores and flags.';
    displayName: 'Refresh Corporate Intelligence';
    modifiedEntities: {
      CorporateIntelligence: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshCorporateIntelligence.ParamsDefinition;
    rid: 'ri.action.refresh-corporate-intelligence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-corporate-intelligence';

    signatures: refreshCorporateIntelligence.Signatures;
  };
  apiName: 'refreshCorporateIntelligence';
  type: 'action';
  unsanitizedApiName: 'refresh-corporate-intelligence';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshCorporateIntelligence: refreshCorporateIntelligence = {
  apiName: 'refreshCorporateIntelligence',
  type: 'action',
  unsanitizedApiName: 'refresh-corporate-intelligence',
  osdkMetadata: $osdkMetadata,
};
