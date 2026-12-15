import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignOrbitalStewardship {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deorbitScheduledAt: {
      displayName: 'DeorbitScheduledAt';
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
    slotAssignment: {
      displayName: 'SlotAssignment';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stewardDid: {
      displayName: 'StewardDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stewardshipActive: {
      displayName: 'StewardshipActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Assigns or updates orbital stewardship for a satellite node under the commons governance charter.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deorbitScheduledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly slotAssignment: ActionParam.PrimitiveType<'string'>;

    readonly stewardDid: ActionParam.PrimitiveType<'string'>;

    readonly stewardshipActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns or updates orbital stewardship for a satellite node under the commons governance charter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignOrbitalStewardship.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignOrbitalStewardship.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns or updates orbital stewardship for a satellite node under the commons governance charter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deorbitScheduledAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} slotAssignment
 * @param {ActionParam.PrimitiveType<"string">} stewardDid
 * @param {ActionParam.PrimitiveType<"boolean">} [stewardshipActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignOrbitalStewardship extends ActionDefinition<assignOrbitalStewardship.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignOrbitalStewardship';
    description: 'Assigns or updates orbital stewardship for a satellite node under the commons governance charter.';
    displayName: 'Assign Orbital Stewardship';
    modifiedEntities: {
      OrbitalStewardshipEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: assignOrbitalStewardship.ParamsDefinition;
    rid: 'ri.action.assign-orbital-stewardship';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-orbital-stewardship';

    signatures: assignOrbitalStewardship.Signatures;
  };
  apiName: 'assignOrbitalStewardship';
  type: 'action';
  unsanitizedApiName: 'assign-orbital-stewardship';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignOrbitalStewardship: assignOrbitalStewardship = {
  apiName: 'assignOrbitalStewardship',
  type: 'action',
  unsanitizedApiName: 'assign-orbital-stewardship',
  osdkMetadata: $osdkMetadata,
};
