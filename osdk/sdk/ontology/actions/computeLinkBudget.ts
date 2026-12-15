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
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isWithinThreshold: {
      displayName: 'IsWithinThreshold';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    marginDb: {
      displayName: 'MarginDb';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    noiseFloorDb: {
      displayName: 'NoiseFloorDb';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    signalStrengthDb: {
      displayName: 'SignalStrengthDb';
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
   * Computes a new link budget record between a satellite node and a ground station or peer satellite.
   */
  export interface Params {
    readonly computedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinThreshold?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly marginDb?: ActionParam.PrimitiveType<'double'> | null;

    readonly noiseFloorDb: ActionParam.PrimitiveType<'double'>;

    readonly signalStrengthDb: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes a new link budget record between a satellite node and a ground station or peer satellite.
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
 * Computes a new link budget record between a satellite node and a ground station or peer satellite.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} computedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinThreshold]
 * @param {ActionParam.PrimitiveType<"double">} [marginDb]
 * @param {ActionParam.PrimitiveType<"double">} noiseFloorDb
 * @param {ActionParam.PrimitiveType<"double">} signalStrengthDb
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeLinkBudget extends ActionDefinition<computeLinkBudget.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeLinkBudget';
    description: 'Computes a new link budget record between a satellite node and a ground station or peer satellite.';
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
