import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SatelliteNode } from './SatelliteNode.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LinkBudgetRecord {
  export type PropertyKeys =
    | 'computedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isWithinThreshold'
    | 'marginDb'
    | 'noiseFloorDb'
    | 'signalStrengthDb'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly measuredBySatellite: $SingleLinkAccessor<SatelliteNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsWithinThreshold'
     */
    readonly isWithinThreshold: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarginDb'
     */
    readonly marginDb: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoiseFloorDb'
     */
    readonly noiseFloorDb: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalStrengthDb'
     */
    readonly signalStrengthDb: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LinkBudgetRecord, LinkBudgetRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LinkBudgetRecord.Props = keyof LinkBudgetRecord.Props,
  > = $Osdk.Instance<LinkBudgetRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LinkBudgetRecord.Props = keyof LinkBudgetRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LinkBudgetRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LinkBudgetRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LinkBudgetRecord.ObjectSet;
    props: LinkBudgetRecord.Props;
    linksType: LinkBudgetRecord.Links;
    strictProps: LinkBudgetRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LinkBudgetRecord';
    description: 'A computed link budget measurement between a satellite node and a ground station or peer satellite.';
    displayName: 'Link Budget Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      measuredBySatellite: $ObjectMetadata.Link<SatelliteNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsWithinThreshold'
       */
      isWithinThreshold: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarginDb'
       */
      marginDb: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoiseFloorDb'
       */
      noiseFloorDb: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalStrengthDb'
       */
      signalStrengthDb: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LinkBudgetRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LinkBudgetRecord = {
  type: 'object',
  apiName: 'LinkBudgetRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LinkBudgetRecord',
  },
} satisfies LinkBudgetRecord & { internalDoNotUseMetadata: { rid: string } } as LinkBudgetRecord;
