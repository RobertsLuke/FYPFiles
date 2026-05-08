/**
 * StateMachine — tracks current state, dispatches to handlers.
 *
 * The router is the entry point for all student interactions. It:
 * 1. Receives student input.
 * 2. Routes to the current state handler.
 * 3. Gets back the updated context, tutor response, and next state.
 * 4. If the next state is non-interactive, runs it immediately and
 *    chains responses until an interactive state is reached.
 * 5. Returns separate message segments so the UI can render them
 *    with component flushes between each.
 */

import { createFreshContext, addConversationEntry } from "./context";
import type { StateContext } from "./context";
import { State } from "./models";
import type { Lesson, TeachingComponentDecl } from "./models";
import type { BaseState } from "../states/types";

/** A segment of the response — text and/or components to flush before it. */
export interface ResponseSegment {
  text: string;
  componentsBefore: TeachingComponentDecl[];
}

export class StateMachine {
  context: StateContext;
  private handlers: Map<State, BaseState> = new Map();

  constructor(lesson: Lesson, initialState: State = State.GROUNDING) {
    this.context = createFreshContext(lesson);
    this.context.currentState = initialState;
  }

  registerState(handler: BaseState): void {
    this.handlers.set(handler.stateId, handler);
  }

  registerStates(...handlers: BaseState[]): void {
    for (const handler of handlers) {
      this.registerState(handler);
    }
  }

  getHandler(state: State): BaseState {
    const handler = this.handlers.get(state);
    if (!handler) {
      const registered = [...this.handlers.keys()].map((s) => s);
      throw new Error(
        `No handler registered for state: ${state}. Registered: ${registered.join(", ")}`,
      );
    }
    return handler;
  }

  async start(): Promise<ResponseSegment[]> {
    const handler = this.getHandler(this.context.currentState);
    const [response, nextState] = await handler.execute(this.context);
    this.context.currentState = nextState;
    return this.chainNonInteractive(response);
  }

  async handleInput(studentInput: string): Promise<ResponseSegment[]> {
    if (this.context.questionPosedAt) {
      this.context.lastResponseTimeMs =
        Date.now() - this.context.questionPosedAt;
      this.context.questionPosedAt = null;
    } else {
      this.context.lastResponseTimeMs = 0;
    }

    addConversationEntry(this.context, "student", studentInput);

    const previousState = this.context.currentState;
    const handler = this.getHandler(this.context.currentState);
    const [response, nextState] = await handler.execute(
      this.context,
      studentInput,
    );

    if (response) {
      addConversationEntry(this.context, "tutor", response);
    }

    this.context.currentState = nextState;
    const stateChanged = nextState !== previousState;
    return this.chainNonInteractive(response, stateChanged);
  }

  private async chainNonInteractive(
    initialResponse: string,
    stateChanged: boolean = false,
  ): Promise<ResponseSegment[]> {
    const segments: ResponseSegment[] = [];

    // Capture any components already pending + the initial response as the first segment
    if (initialResponse || this.context.pendingComponents.length > 0) {
      segments.push({
        text: initialResponse,
        componentsBefore: [...this.context.pendingComponents],
      });
      this.context.pendingComponents = [];
    }

    const maxChain = 10;
    let chainCount = 0;

    while (chainCount < maxChain) {
      const handler = this.handlers.get(this.context.currentState);
      if (!handler) break;

      if (handler.isInteractive) {
        if (chainCount > 0 || !initialResponse || stateChanged) {
          const [openingResponse, nextState] = await handler.execute(
            this.context,
          );

          if (openingResponse || this.context.pendingComponents.length > 0) {
            segments.push({
              text: openingResponse,
              componentsBefore: [...this.context.pendingComponents],
            });
            this.context.pendingComponents = [];
            if (openingResponse) {
              addConversationEntry(this.context, "tutor", openingResponse);
            }
          }
          this.context.currentState = nextState;
        }
        break;
      }

      const [additionalResponse, nextState] = await handler.execute(
        this.context,
      );

      if (additionalResponse || this.context.pendingComponents.length > 0) {
        segments.push({
          text: additionalResponse,
          componentsBefore: [...this.context.pendingComponents],
        });
        this.context.pendingComponents = [];
        if (additionalResponse) {
          addConversationEntry(this.context, "tutor", additionalResponse);
        }
      }

      this.context.currentState = nextState;
      chainCount++;
    }

    if (chainCount >= maxChain) {
      console.error("Non-interactive chain hit safety limit!");
    }

    this.syncSessionPosition();
    return segments;
  }

  private syncSessionPosition(): void {
    const sr = this.context.sessionRecord;
    sr.lastNodeIndex = this.context.currentNodeIndex;
    sr.lastGranuleIndex = this.context.currentGranuleIndex;
    sr.lastState = this.context.currentState;
  }

  get currentState(): State {
    return this.context.currentState;
  }

  get isComplete(): boolean {
    return this.context.currentState === State.METRICS;
  }
}
