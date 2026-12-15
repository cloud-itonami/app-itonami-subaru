import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSatelliteNode {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    launchTimestamp: {
      displayName: 'LaunchTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    linkBudgetDb: {
      displayName: 'LinkBudgetDb';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orbitalPlane: {
      displayName: 'OrbitalPlane';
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
   * Registers a new satellite node into the Subaru constellation with initial orbital and link budget parameters.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly launchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly linkBudgetDb?: ActionParam.PrimitiveType<'double'> | null;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly operationalStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orbitalPlane: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new satellite node into the Subaru constellation with initial orbital and link budget parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSatelliteNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSatelliteNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new satellite node into the Subaru constellation with initial orbital and link budget parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} launchTimestamp
 * @param {ActionParam.PrimitiveType<"double">} [linkBudgetDb]
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"boolean">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"string">} orbitalPlane
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSatelliteNode extends ActionDefinition<registerSatelliteNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSatelliteNode';
    description: 'Registers a new satellite node into the Subaru constellation with initial orbital and link budget parameters.';
    displayName: 'Register Satellite Node';
    modifiedEntities: {
      SatelliteNode: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSatelliteNode.ParamsDefinition;
    rid: 'ri.action.register-satellite-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-satellite-node';

    signatures: registerSatelliteNode.Signatures;
  };
  apiName: 'registerSatelliteNode';
  type: 'action';
  unsanitizedApiName: 'register-satellite-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSatelliteNode: registerSatelliteNode = {
  apiName: 'registerSatelliteNode',
  type: 'action',
  unsanitizedApiName: 'register-satellite-node',
  osdkMetadata: $osdkMetadata,
};
