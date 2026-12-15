import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mirrorAudioCue {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cueName: {
      displayName: 'CueName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    durationMs: {
      displayName: 'DurationMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isMirrored: {
      displayName: 'IsMirrored';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    renderHost: {
      displayName: 'RenderHost';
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
   * Mirrors a rendered audio artifact from murakumo.cloud to the persistent artifact store.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cueName: ActionParam.PrimitiveType<'string'>;

    readonly durationMs: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMirrored?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly renderHost: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mirrors a rendered audio artifact from murakumo.cloud to the persistent artifact store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mirrorAudioCue.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mirrorAudioCue.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mirrors a rendered audio artifact from murakumo.cloud to the persistent artifact store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cueName
 * @param {ActionParam.PrimitiveType<"integer">} durationMs
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMirrored]
 * @param {ActionParam.PrimitiveType<"string">} renderHost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface mirrorAudioCue extends ActionDefinition<mirrorAudioCue.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mirrorAudioCue';
    description: 'Mirrors a rendered audio artifact from murakumo.cloud to the persistent artifact store.';
    displayName: 'Mirror Audio Cue';
    modifiedEntities: {
      AudioCue: {
        created: true;
        modified: false;
      };
    };
    parameters: mirrorAudioCue.ParamsDefinition;
    rid: 'ri.action.mirror-audio-cue';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mirror-audio-cue';

    signatures: mirrorAudioCue.Signatures;
  };
  apiName: 'mirrorAudioCue';
  type: 'action';
  unsanitizedApiName: 'mirror-audio-cue';
  osdkMetadata: typeof $osdkMetadata;
}

export const mirrorAudioCue: mirrorAudioCue = {
  apiName: 'mirrorAudioCue',
  type: 'action',
  unsanitizedApiName: 'mirror-audio-cue',
  osdkMetadata: $osdkMetadata,
};
