import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerBuild {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildId: {
      displayName: 'BuildId';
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
    legsFile: {
      displayName: 'LegsFile';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outputDirectory: {
      displayName: 'OutputDirectory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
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
   * Initiates a kbb build for a given game spec, rendering runtime sources and audio cues.
   */
  export interface Params {
    readonly buildId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly legsFile: ActionParam.PrimitiveType<'string'>;

    readonly outputDirectory: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a kbb build for a given game spec, rendering runtime sources and audio cues.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerBuild.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerBuild.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a kbb build for a given game spec, rendering runtime sources and audio cues.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} legsFile
 * @param {ActionParam.PrimitiveType<"string">} outputDirectory
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerBuild extends ActionDefinition<triggerBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerBuild';
    description: 'Initiates a kbb build for a given game spec, rendering runtime sources and audio cues.';
    displayName: 'Trigger Build';
    modifiedEntities: {
      BuildPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerBuild.ParamsDefinition;
    rid: 'ri.action.trigger-build';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-build';

    signatures: triggerBuild.Signatures;
  };
  apiName: 'triggerBuild';
  type: 'action';
  unsanitizedApiName: 'trigger-build';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerBuild: triggerBuild = {
  apiName: 'triggerBuild',
  type: 'action',
  unsanitizedApiName: 'trigger-build',
  osdkMetadata: $osdkMetadata,
};
