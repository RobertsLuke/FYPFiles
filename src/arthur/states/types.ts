/**
 * BaseState -- the interface every state in the system implements.
 */

import type { StateContext } from "../core/context";
import { State } from "../core/models";

export type StateResult = [string, State];

export interface BaseState {
  readonly stateId: State;
  readonly isInteractive: boolean;
  execute(
    context: StateContext,
    studentInput?: string,
  ): Promise<StateResult>;
}
