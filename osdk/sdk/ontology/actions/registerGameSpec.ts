import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGameSpec {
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
    estimatedCost: {
      displayName: 'EstimatedCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isConsistent: {
      displayName: 'IsConsistent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    specName: {
      displayName: 'SpecName';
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
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new game specification into the catalog, validating consistency and computing initial cost estimates.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsistent: ActionParam.PrimitiveType<'boolean'>;

    readonly specName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new game specification into the catalog, validating consistency and computing initial cost estimates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGameSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGameSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new game specification into the catalog, validating consistency and computing initial cost estimates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedCost]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isConsistent
 * @param {ActionParam.PrimitiveType<"string">} specName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} version
 */
export interface registerGameSpec extends ActionDefinition<registerGameSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGameSpec';
    description: 'Registers a new game specification into the catalog, validating consistency and computing initial cost estimates.';
    displayName: 'Register Game Specification';
    modifiedEntities: {
      GameSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGameSpec.ParamsDefinition;
    rid: 'ri.action.register-game-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-game-spec';

    signatures: registerGameSpec.Signatures;
  };
  apiName: 'registerGameSpec';
  type: 'action';
  unsanitizedApiName: 'register-game-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGameSpec: registerGameSpec = {
  apiName: 'registerGameSpec',
  type: 'action',
  unsanitizedApiName: 'register-game-spec',
  osdkMetadata: $osdkMetadata,
};
