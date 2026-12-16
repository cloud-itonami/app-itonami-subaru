import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeLinkBudget {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    antennaGainDb: {
      displayName: 'AntennaGainDb';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    freeSpaceLossDb: {
      displayName: 'FreeSpaceLossDb';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    frequencyBand: {
      displayName: 'FrequencyBand';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    txPowerDbm: {
      displayName: 'TxPowerDbm';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Computes a link budget record for a satellite-to-ground communication path using frequency, power, gain, and loss parameters.
   */
  export interface Params {
    readonly antennaGainDb: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly freeSpaceLossDb?: ActionParam.PrimitiveType<'double'> | null;

    readonly frequencyBand: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly txPowerDbm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes a link budget record for a satellite-to-ground communication path using frequency, power, gain, and loss parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeLinkBudget.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeLinkBudget.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes a link budget record for a satellite-to-ground communication path using frequency, power, gain, and loss parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} antennaGainDb
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [freeSpaceLossDb]
 * @param {ActionParam.PrimitiveType<"string">} frequencyBand
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} txPowerDbm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeLinkBudget extends ActionDefinition<computeLinkBudget.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeLinkBudget';
    description: 'Computes a link budget record for a satellite-to-ground communication path using frequency, power, gain, and loss parameters.';
    displayName: 'Compute Link Budget';
    modifiedEntities: {
      LinkBudgetRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: computeLinkBudget.ParamsDefinition;
    rid: 'ri.action.compute-link-budget';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-link-budget';

    signatures: computeLinkBudget.Signatures;
  };
  apiName: 'computeLinkBudget';
  type: 'action';
  unsanitizedApiName: 'compute-link-budget';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeLinkBudget: computeLinkBudget = {
  apiName: 'computeLinkBudget',
  type: 'action',
  unsanitizedApiName: 'compute-link-budget',
  osdkMetadata: $osdkMetadata,
};
