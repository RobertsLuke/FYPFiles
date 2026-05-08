/**
 * useTutorSession — core hook managing the state machine lifecycle.
 *
 * Accepts a pre-loaded Lesson object (from useLesson hook) and a student ID
 * (Firebase Auth UID). No YAML loading — the caller provides the data.
 */

import { useState, useCallback, useRef, useEffect } from "react";
import { StateMachine } from "../core/state-machine";
import type { ResponseSegment } from "../core/state-machine";
import { State } from "../core/models";
import type { Lesson, GlossaryEntry, TeachingComponentDecl } from "../core/models";
import { GroundingState } from "../states/grounding";
import { SkipLogicState } from "../states/skip-logic";
import { TeachingState } from "../states/teaching";
import { MicroVerifyState } from "../states/micro-verify";
import { MetricsState } from "../states/metrics";
import { MacroVerifyState } from "../states/macro-verify";
import { ProficiencyCheckpointState } from "../states/proficiency-checkpoint";
import { ProficiencyVerifyState } from "../states/proficiency-verify";
import { SpacedRecallState } from "../states/spaced-recall";
import { VerifyFeedbackState } from "../states/verify-feedback";
import { QuestionAnsweringState } from "../states/question-answering";
import type { SessionProgress } from "../core/session-progress";
import { computeSessionProgress } from "../core/session-progress";
import { studentStore } from "../core/student-store";
import { PostgresStudentStore, migrateFromLocalStorage } from "../core/postgres-student-store";

export interface ChatMessage {
  id: string;
  role: "tutor" | "student" | "component";
  content: string;
  state: State;
  timestamp: number;
  components?: TeachingComponentDecl[];
}

export interface TutorSession {
  messages: ChatMessage[];
  currentState: State;
  isLoading: boolean;
  isComplete: boolean;
  isAwaitingComponentAnswer: boolean;
  blurBeforeIndex: number | null;
  sendMessage: (text: string) => Promise<void>;
  sendComponentAnswer: (answer: string) => Promise<void>;
  restart: () => void;
  glossary: GlossaryEntry[];
  sessionProgress: SessionProgress | null;
}

let messageCounter = 0;
function nextId(): string {
  return `msg-${++messageCounter}-${Date.now()}`;
}

/**
 * @param lesson - Pre-loaded Lesson object (from useLesson hook or similar)
 * @param studentId - Firebase Auth UID of the current user
 */
export function useTutorSession(lesson: Lesson | null, studentId: string): TutorSession {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentState, setCurrentState] = useState<State>(State.GROUNDING);
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isAwaitingComponentAnswer, setIsAwaitingComponentAnswer] = useState(false);
  const [blurBeforeIndex, setBlurBeforeIndex] = useState<number | null>(null);
  const [glossary, setGlossary] = useState<GlossaryEntry[]>([]);
  const [sessionProgress, setSessionProgress] =
    useState<SessionProgress | null>(null);
  const machineRef = useRef<StateMachine | null>(null);

  const buildMachine = useCallback((l: Lesson): StateMachine => {
    const machine = new StateMachine(l);
    machine.registerStates(
      new GroundingState(),
      new SkipLogicState(),
      new TeachingState(),
      new MicroVerifyState(),
      new VerifyFeedbackState(),
      new QuestionAnsweringState(),
      new MacroVerifyState(),
      new ProficiencyCheckpointState(),
      new ProficiencyVerifyState(),
      new SpacedRecallState(),
      new MetricsState(),
    );
    machineRef.current = machine;
    return machine;
  }, []);

  const initMachine = useCallback(async (l: Lesson): Promise<StateMachine> => {
    setGlossary(l.glossary ?? []);
    const machine = buildMachine(l);

    // One-time migration from localStorage to Postgres
    if (studentStore instanceof PostgresStudentStore) {
      await migrateFromLocalStorage(studentId, studentStore);
    }

    const savedProfile = await studentStore.loadProfile(studentId);
    if (savedProfile) {
      machine.context.studentProfile = savedProfile;
      machine.context.isFirstSession = savedProfile.sessionCount === 0;
    }

    return machine;
  }, [buildMachine, studentId]);

  const addMessage = useCallback(
    (role: "tutor" | "student" | "component", content: string, state: State, components?: TeachingComponentDecl[]) => {
      const msg: ChatMessage = {
        id: nextId(),
        role,
        content,
        state,
        timestamp: Date.now(),
        components,
      };
      setMessages((prev) => [...prev, msg]);
    },
    [],
  );

  const addSegments = useCallback(
    (segments: ResponseSegment[], state: State) => {
      let hasVerification = false;
      const isVerifyState = [
        "micro_verify_ask",
        "proficiency_verify",
        "spaced_recall",
      ].includes(state);

      setMessages((prev) => {
        if (isVerifyState && blurBeforeIndex === null) {
          setBlurBeforeIndex(prev.length);
        }
        return prev;
      });

      for (const segment of segments) {
        if (segment.componentsBefore.length > 0) {
          if (segment.componentsBefore.some((c) =>
            ["quiz", "fill-blank", "drag-match"].includes(c.type),
          )) {
            hasVerification = true;
            setMessages((prev) => {
              if (blurBeforeIndex === null) {
                setBlurBeforeIndex(prev.length);
              }
              return prev;
            });
          }
          addMessage("component", "", state, [...segment.componentsBefore]);
        }

        if (segment.text) {
          addMessage("tutor", segment.text, state);
        }
      }

      if (!isVerifyState && !hasVerification) {
        setBlurBeforeIndex(null);
      }

      setIsAwaitingComponentAnswer(hasVerification);
    },
    [addMessage, blurBeforeIndex],
  );

  const startedRef = useRef(false);

  useEffect(() => {
    if (!lesson) return;
    if (startedRef.current) return;
    startedRef.current = true;

    setIsLoading(true);
    initMachine(lesson)
      .then((machine) => machine.start().then((segments) => ({ machine, segments })))
      .then(({ machine, segments }) => {
        addSegments(segments, machine.currentState);
        setCurrentState(machine.currentState);
        setSessionProgress(computeSessionProgress(machine.context));
      })
      .catch((err) => {
        console.error("Failed to start session:", err);
        addMessage("tutor", "Something went wrong starting the session. Please check your API key and try again.", State.GROUNDING);
      })
      .finally(() => setIsLoading(false));
  }, [lesson, initMachine, addMessage, addSegments]);

  const sendMessage = useCallback(
    async (text: string) => {
      const machine = machineRef.current;
      if (!machine || isLoading) return;

      addMessage("student", text, machine.currentState);
      setIsLoading(true);

      try {
        const segments = await machine.handleInput(text);
        addSegments(segments, machine.currentState);
        setCurrentState(machine.currentState);
        setSessionProgress(computeSessionProgress(machine.context));

        studentStore.saveInProgressSession(
          studentId,
          machine.context.sessionRecord,
        );

        if (machine.isComplete) {
          machine.context.sessionRecord.endedAt = new Date().toISOString();
          await studentStore.saveSession(studentId, machine.context.sessionRecord);
          await studentStore.saveProfile(studentId, machine.context.studentProfile);
          await studentStore.clearInProgressSession(studentId);
          setIsComplete(true);
        }
      } catch (err) {
        console.error("Error handling input:", err);
        addMessage("tutor", "Something went wrong. Please try again.", machine.currentState);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, addMessage, addSegments, studentId],
  );

  const sendComponentAnswer = useCallback(
    async (answer: string) => {
      const machine = machineRef.current;
      if (!machine || isLoading) return;

      setIsLoading(true);

      try {
        const segments = await machine.handleInput(answer);
        addSegments(segments, machine.currentState);
        setCurrentState(machine.currentState);
        setSessionProgress(computeSessionProgress(machine.context));

        studentStore.saveInProgressSession(
          studentId,
          machine.context.sessionRecord,
        );

        if (machine.isComplete) {
          machine.context.sessionRecord.endedAt = new Date().toISOString();
          await studentStore.saveSession(studentId, machine.context.sessionRecord);
          await studentStore.saveProfile(studentId, machine.context.studentProfile);
          await studentStore.clearInProgressSession(studentId);
          setIsComplete(true);
        }
      } catch (err) {
        console.error("Error handling component answer:", err);
        addMessage("tutor", "Something went wrong. Please try again.", machine.currentState);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, addMessage, addSegments, studentId],
  );

  const restart = useCallback(() => {
    if (!lesson) return;
    startedRef.current = false;
    messageCounter = 0;
    setMessages([]);
    setIsComplete(false);
    setCurrentState(State.GROUNDING);
    setSessionProgress(null);

    setIsLoading(true);
    initMachine(lesson)
      .then((machine) => machine.start().then((segments) => ({ machine, segments })))
      .then(({ machine, segments }) => {
        addSegments(segments, machine.currentState);
        setCurrentState(machine.currentState);
        setSessionProgress(computeSessionProgress(machine.context));
      })
      .catch((err) => {
        console.error("Failed to restart session:", err);
      })
      .finally(() => setIsLoading(false));
  }, [lesson, initMachine, addMessage, addSegments]);

  return {
    messages,
    currentState,
    isLoading,
    isComplete,
    isAwaitingComponentAnswer,
    blurBeforeIndex,
    sendMessage,
    sendComponentAnswer,
    restart,
    glossary,
    sessionProgress,
  };
}
