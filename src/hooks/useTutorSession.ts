/**
 * useTutorSession — core hook managing the state machine lifecycle.
 *
 * Handles YAML lesson loading, state machine initialization, message flow,
 * session progress tracking, and persistence via StudentStore.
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
import { loadLessonFromYaml } from "../core/yaml-loader";
import { microscopyLesson } from "../data/microscopy";
import type { SessionProgress } from "../core/session-progress";
import { computeSessionProgress } from "../core/session-progress";
import { studentStore } from "../core/student-store";

// Temporary default student ID until auth is implemented
const DEFAULT_STUDENT_ID = "default-student";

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
  /** Message count when verification blur started. Messages before this get blurred. */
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

export interface LessonInfo {
  id: string;
  path: string;
  title: string;
  subject: string;
  order: number;
}

export const AVAILABLE_LESSONS: LessonInfo[] = [
  { id: "microscopy", path: "/data/microscopy.yaml", title: "Comparing Microscopy Techniques", subject: "Biology", order: 1 },
  { id: "python-basics", path: "/data/python-basics.yaml", title: "Output, Variables, and Errors", subject: "Python", order: 1 },
  { id: "python-functions-loops", path: "/data/python-functions-loops.yaml", title: "Functions, Input, and Loops", subject: "Python", order: 2 },
];

export function useTutorSession(lessonPath?: string): TutorSession {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentState, setCurrentState] = useState<State>(State.GROUNDING);
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isAwaitingComponentAnswer, setIsAwaitingComponentAnswer] = useState(false);
  const [blurBeforeIndex, setBlurBeforeIndex] = useState<number | null>(null);
  const [glossary, setGlossary] = useState<GlossaryEntry[]>(
    microscopyLesson.glossary ?? [],
  );
  const [sessionProgress, setSessionProgress] =
    useState<SessionProgress | null>(null);
  const machineRef = useRef<StateMachine | null>(null);

  const buildMachine = useCallback((lesson: Lesson): StateMachine => {
    const machine = new StateMachine(lesson);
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

  const initMachine = useCallback(async (): Promise<StateMachine> => {
    let lesson: Lesson;
    const yamlPath = lessonPath ?? "/data/microscopy.yaml";
    try {
      lesson = await loadLessonFromYaml(yamlPath);
    } catch (err) {
      console.warn("YAML load failed, falling back to baked data:", err);
      lesson = microscopyLesson;
    }
    setGlossary(lesson.glossary ?? []);

    const machine = buildMachine(lesson);

    // Restore student profile from persistence
    const savedProfile = await studentStore.loadProfile(DEFAULT_STUDENT_ID);
    if (savedProfile) {
      machine.context.studentProfile = savedProfile;
      machine.context.isFirstSession = savedProfile.sessionCount === 0;
    }

    return machine;
  }, [buildMachine, lessonPath]);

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

  /**
   * Process response segments from the state machine.
   * Each segment has components (shown first) and text (shown after).
   * Tracks blur state: when verification starts, record current message count
   * so only earlier messages get blurred.
   */
  const addSegments = useCallback(
    (segments: ResponseSegment[], state: State) => {
      let hasVerification = false;
      const isVerifyState = [
        "micro_verify_ask",
        "proficiency_verify",
        "spaced_recall",
      ].includes(state);

      // If entering a verify state and blur isn't active yet, mark the blur point
      setMessages((prev) => {
        if (isVerifyState && blurBeforeIndex === null) {
          setBlurBeforeIndex(prev.length);
        }
        return prev;
      });

      for (const segment of segments) {
        if (segment.componentsBefore.length > 0) {
          if (segment.componentsBefore.some((c) =>
            ["quiz", "fill-blank", "drag-match", "code-exercise"].includes(c.type),
          )) {
            hasVerification = true;
            // Set blur point just before the verification component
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

      // Clear blur when leaving verification states
      if (!isVerifyState && !hasVerification) {
        setBlurBeforeIndex(null);
      }

      setIsAwaitingComponentAnswer(hasVerification);
    },
    [addMessage, blurBeforeIndex],
  );

  const startedRef = useRef(false);

  useEffect(() => {
    // Don't start until a lesson path is provided
    if (!lessonPath) return;
    // Guard against StrictMode double-fire
    if (startedRef.current) return;
    startedRef.current = true;

    setIsLoading(true);
    initMachine()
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
  }, [lessonPath, initMachine, addMessage, addSegments]);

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

        // Auto-save in-progress session after each interaction
        studentStore.saveInProgressSession(
          DEFAULT_STUDENT_ID,
          machine.context.sessionRecord,
        );

        if (machine.isComplete) {
          machine.context.sessionRecord.endedAt = new Date().toISOString();

          // Persist completed session + updated profile
          await studentStore.saveSession(
            DEFAULT_STUDENT_ID,
            machine.context.sessionRecord,
          );
          await studentStore.saveProfile(
            DEFAULT_STUDENT_ID,
            machine.context.studentProfile,
          );
          await studentStore.clearInProgressSession(DEFAULT_STUDENT_ID);

          setIsComplete(true);
        }
      } catch (err) {
        console.error("Error handling input:", err);
        addMessage(
          "tutor",
          "Something went wrong. Please try again.",
          machine.currentState,
        );
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, addMessage, addSegments],
  );

  /** Send a component answer without showing a student message bubble. */
  const sendComponentAnswer = useCallback(
    async (answer: string) => {
      const machine = machineRef.current;
      if (!machine || isLoading) return;

      // No student bubble — the component already shows the interaction
      setIsLoading(true);

      try {
        const segments = await machine.handleInput(answer);
        addSegments(segments, machine.currentState);
        setCurrentState(machine.currentState);
        setSessionProgress(computeSessionProgress(machine.context));

        studentStore.saveInProgressSession(
          DEFAULT_STUDENT_ID,
          machine.context.sessionRecord,
        );

        if (machine.isComplete) {
          machine.context.sessionRecord.endedAt = new Date().toISOString();
          await studentStore.saveSession(
            DEFAULT_STUDENT_ID,
            machine.context.sessionRecord,
          );
          await studentStore.saveProfile(
            DEFAULT_STUDENT_ID,
            machine.context.studentProfile,
          );
          await studentStore.clearInProgressSession(DEFAULT_STUDENT_ID);
          setIsComplete(true);
        }
      } catch (err) {
        console.error("Error handling component answer:", err);
        addMessage(
          "tutor",
          "Something went wrong. Please try again.",
          machine.currentState,
        );
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, addMessage, addSegments],
  );

  const restart = useCallback(() => {
    startedRef.current = false;
    messageCounter = 0;
    setMessages([]);
    setIsComplete(false);
    setCurrentState(State.GROUNDING);
    setSessionProgress(null);

    setIsLoading(true);
    initMachine()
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
  }, [initMachine, addMessage, addSegments]);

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
