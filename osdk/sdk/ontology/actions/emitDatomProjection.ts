import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitDatomProjection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomKey: {
      displayName: 'DatomKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datomValue: {
      displayName: 'DatomValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isCanonical: {
      displayName: 'IsCanonical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    projectionTimestamp: {
      displayName: 'ProjectionTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Emits a canonical Datom projection from the Subaru actor state for transparent reconciliation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomKey: ActionParam.PrimitiveType<'string'>;

    readonly datomValue: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCanonical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly projectionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emits a canonical Datom projection from the Subaru actor state for transparent reconciliation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitDatomProjection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitDatomProjection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emits a canonical Datom projection from the Subaru actor state for transparent reconciliation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomKey
 * @param {ActionParam.PrimitiveType<"string">} datomValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCanonical]
 * @param {ActionParam.PrimitiveType<"timestamp">} projectionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitDatomProjection extends ActionDefinition<emitDatomProjection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitDatomProjection';
    description: 'Emits a canonical Datom projection from the Subaru actor state for transparent reconciliation.';
    displayName: 'Emit Datom Projection';
    modifiedEntities: {
      DatomProjection: {
        created: true;
        modified: false;
      };
    };
    parameters: emitDatomProjection.ParamsDefinition;
    rid: 'ri.action.emit-datom-projection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-datom-projection';

    signatures: emitDatomProjection.Signatures;
  };
  apiName: 'emitDatomProjection';
  type: 'action';
  unsanitizedApiName: 'emit-datom-projection';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitDatomProjection: emitDatomProjection = {
  apiName: 'emitDatomProjection',
  type: 'action',
  unsanitizedApiName: 'emit-datom-projection',
  osdkMetadata: $osdkMetadata,
};
