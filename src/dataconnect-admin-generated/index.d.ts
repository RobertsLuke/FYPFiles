import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export interface AddCourseLessonData {
  courseLesson_insert: CourseLesson_Key;
}

export interface AddCourseLessonVariables {
  courseId: UUIDString;
  lessonId: UUIDString;
  order: number;
  displayName?: string | null;
}

export interface AddLiveSessionStudentData {
  liveSessionStudent_insert: LiveSessionStudent_Key;
}

export interface AddLiveSessionStudentVariables {
  sessionId: UUIDString;
  studentUid?: string | null;
  studentName: string;
}

export interface ClearInProgressSessionData {
  learningSession_update?: LearningSession_Key | null;
}

export interface ClearInProgressSessionVariables {
  sessionId: UUIDString;
}

export interface ConceptMastery_Key {
  id: UUIDString;
  __typename?: 'ConceptMastery_Key';
}

export interface Concept_Key {
  id: UUIDString;
  __typename?: 'Concept_Key';
}

export interface CourseLesson_Key {
  id: UUIDString;
  __typename?: 'CourseLesson_Key';
}

export interface Course_Key {
  id: UUIDString;
  __typename?: 'Course_Key';
}

export interface CreateConceptData {
  concept_insert: Concept_Key;
}

export interface CreateConceptVariables {
  granuleId: UUIDString;
  conceptKey: string;
  detail: string;
}

export interface CreateCourseData {
  course_insert: Course_Key;
}

export interface CreateCourseVariables {
  id: UUIDString;
  title: string;
  subject: string;
  level: string;
  yearGroup?: string | null;
  curriculum?: string | null;
  institutionId?: string | null;
  color: string;
  icon: string;
  teacher: string;
  createdByUid: string;
}

export interface CreateDeckVariantData {
  deckVariant_insert: DeckVariant_Key;
}

export interface CreateDeckVariantVariables {
  granuleId: UUIDString;
  type: string;
  conceptKeys: string[];
  question?: string | null;
  answer?: string | null;
  sentence?: string | null;
  hint?: string | null;
  options?: string | null;
  pairs?: string | null;
}

export interface CreateGlossaryEntryData {
  glossaryEntry_insert: GlossaryEntry_Key;
}

export interface CreateGlossaryEntryVariables {
  lessonId: UUIDString;
  term: string;
  aliases?: string[] | null;
  definition: string;
}

export interface CreateGranuleData {
  granule_insert: Granule_Key;
}

export interface CreateGranuleVariables {
  id: UUIDString;
  nodeId: UUIDString;
  lessonId: UUIDString;
  order: number;
  points: number;
  teach: string;
  verifyQuestion: string;
  verifyAccept: string[];
  verifyPassThreshold?: number | null;
}

export interface CreateLessonData {
  lesson_insert: Lesson_Key;
}

export interface CreateLessonVariables {
  id: UUIDString;
  title: string;
  subject: string;
  tags: string[];
  totalPoints: number;
  groundingThreshold: number;
  lessonType: string;
  status: string;
  createdByUid: string;
}

export interface CreateLiveSessionData {
  liveSession_insert: LiveSession_Key;
}

export interface CreateLiveSessionVariables {
  teacherUid: string;
  lessonId: UUIDString;
  sessionCode: string;
  cardCount: number;
}

export interface CreateNodeData {
  node_insert: Node_Key;
}

export interface CreateNodeVariables {
  id: UUIDString;
  lessonId: UUIDString;
  title: string;
  order: number;
}

export interface CreateTeachingComponentData {
  teachingComponent_insert: TeachingComponent_Key;
}

export interface CreateTeachingComponentVariables {
  granuleId: UUIDString;
  type: string;
  description?: string | null;
  props: string;
}

export interface DeckVariant_Key {
  id: UUIDString;
  __typename?: 'DeckVariant_Key';
}

export interface EndLiveSessionData {
  liveSession_update?: LiveSession_Key | null;
}

export interface EndLiveSessionVariables {
  sessionId: UUIDString;
  endedAt: TimestampString;
}

export interface EnrollData {
  enrollment_insert: Enrollment_Key;
}

export interface EnrollVariables {
  uid: string;
  courseId: UUIDString;
}

export interface Enrollment_Key {
  id: UUIDString;
  __typename?: 'Enrollment_Key';
}

export interface GetClassLessonHistoryData {
  liveSessions: ({
    startedAt: TimestampString;
    sessionCode: string;
    classParticipants: ({
      studentName: string;
      classResponses: ({
        cardIndex: number;
        responseType?: string | null;
        rating?: number | null;
      })[];
    })[];
  })[];
}

export interface GetClassLessonHistoryVariables {
  teacherUid: string;
  lessonId: UUIDString;
}

export interface GetEnrollmentsData {
  enrollments: ({
    id: UUIDString;
    pctComplete: number;
    currentLessonOrder: number;
    enrolledAt: TimestampString;
    course: {
      id: UUIDString;
      title: string;
      subject: string;
      level: string;
      color: string;
      icon: string;
      teacher: string;
    } & Course_Key;
      progresses: ({
        lesson: {
          id: UUIDString;
        } & Lesson_Key;
          status: string;
          pct: number;
      })[];
  } & Enrollment_Key)[];
}

export interface GetEnrollmentsVariables {
  uid: string;
}

export interface GetGranulesByConceptsData {
  concepts: ({
    conceptKey: string;
    detail: string;
    granule: {
      id: UUIDString;
      teach: string;
      lesson: {
        id: UUIDString;
        title: string;
      } & Lesson_Key;
        deckVariants: ({
          type: string;
          conceptKeys: string[];
          question?: string | null;
          answer?: string | null;
          options?: string | null;
          pairs?: string | null;
          hint?: string | null;
          sentence?: string | null;
        })[];
    } & Granule_Key;
  })[];
}

export interface GetGranulesByConceptsVariables {
  conceptKeys: string[];
}

export interface GetInProgressSessionData {
  studentProfiles: ({
    inProgressSessions: ({
      id: UUIDString;
      startedAt: TimestampString;
      totalAttempts: number;
      totalResponseTimeMs: number;
      averageResponseTimeMs: number;
      lastNodeIndex: number;
      lastGranuleIndex: number;
      lastState: string;
      languageSignalCounts: string;
      lesson: {
        id: UUIDString;
        title: string;
      } & Lesson_Key;
        inProgressEvents: ({
          conceptKey: string;
          granuleId: string;
          earnedAt: TimestampString;
          attemptNumber: number;
        })[];
    } & LearningSession_Key)[];
  })[];
}

export interface GetInProgressSessionVariables {
  uid: string;
}

export interface GetLessonData {
  lesson?: {
    id: UUIDString;
    title: string;
    subject: string;
    tags: string[];
    totalPoints: number;
    groundingThreshold: number;
    lessonType: string;
    glossaryEntries: ({
      term: string;
      aliases?: string[] | null;
      definition: string;
    })[];
      nodes: ({
        id: UUIDString;
        title: string;
        order: number;
        granules: ({
          id: UUIDString;
          order: number;
          points: number;
          teach: string;
          verifyQuestion: string;
          verifyAccept: string[];
          verifyPassThreshold?: number | null;
          concepts: ({
            conceptKey: string;
            detail: string;
          })[];
            teachingComponents: ({
              type: string;
              description?: string | null;
              props: string;
            })[];
              deckVariants: ({
                type: string;
                conceptKeys: string[];
                question?: string | null;
                answer?: string | null;
                sentence?: string | null;
                hint?: string | null;
                options?: string | null;
                pairs?: string | null;
              })[];
        } & Granule_Key)[];
      } & Node_Key)[];
  } & Lesson_Key;
}

export interface GetLessonVariables {
  lessonId: UUIDString;
}

export interface GetLiveSessionResultsData {
  liveSession?: {
    sessionCode: string;
    startedAt: TimestampString;
    cardCount: number;
    lesson: {
      id: UUIDString;
      title: string;
    } & Lesson_Key;
      participants: ({
        studentName: string;
        studentUid?: string | null;
        cardResponses: ({
          cardIndex: number;
          responseType?: string | null;
          rating?: number | null;
          responseTimeMs?: number | null;
        })[];
      })[];
  };
}

export interface GetLiveSessionResultsVariables {
  sessionId: UUIDString;
}

export interface GetSessionHistoryData {
  studentProfiles: ({
    allSessions: ({
      id: UUIDString;
      startedAt: TimestampString;
      endedAt?: TimestampString | null;
      totalAttempts: number;
      totalResponseTimeMs: number;
      averageResponseTimeMs: number;
      lastNodeIndex: number;
      lastGranuleIndex: number;
      lastState: string;
      isInProgress: boolean;
      languageSignalCounts: string;
      lesson: {
        id: UUIDString;
        title: string;
        subject: string;
      } & Lesson_Key;
        allEvents: ({
          conceptKey: string;
          granuleId: string;
          earnedAt: TimestampString;
          attemptNumber: number;
        })[];
    } & LearningSession_Key)[];
  })[];
}

export interface GetSessionHistoryVariables {
  uid: string;
}

export interface GetSessionsForLessonData {
  studentProfiles: ({
    lessonSessions: ({
      id: UUIDString;
      startedAt: TimestampString;
      endedAt?: TimestampString | null;
      totalAttempts: number;
      averageResponseTimeMs: number;
      lastState: string;
      isInProgress: boolean;
      conceptEvents: ({
        conceptKey: string;
        granuleId: string;
        earnedAt: TimestampString;
        attemptNumber: number;
      })[];
    } & LearningSession_Key)[];
  })[];
}

export interface GetSessionsForLessonVariables {
  uid: string;
  lessonId: UUIDString;
}

export interface GetStudentMasteryData {
  studentProfiles: ({
    sessionCount: number;
    masteries: ({
      conceptKey: string;
      proven: boolean;
      attempts: number;
      lastSeen: TimestampString;
    })[];
      recentSessions: ({
        lesson: {
          id: UUIDString;
          title: string;
          subject: string;
        } & Lesson_Key;
          startedAt: TimestampString;
          endedAt?: TimestampString | null;
          totalAttempts: number;
          averageResponseTimeMs: number;
          events: ({
            conceptKey: string;
            attemptNumber: number;
          })[];
      })[];
  })[];
}

export interface GetStudentMasteryVariables {
  uid: string;
}

export interface GetStudentProfileData {
  studentProfiles: ({
    id: UUIDString;
    uid: string;
    sessionCount: number;
    chunkingPreference?: number | null;
    analogyPreferences?: string[] | null;
  } & StudentProfile_Key)[];
}

export interface GetStudentProfileVariables {
  uid: string;
}

export interface GlossaryEntry_Key {
  id: UUIDString;
  __typename?: 'GlossaryEntry_Key';
}

export interface Granule_Key {
  id: UUIDString;
  __typename?: 'Granule_Key';
}

export interface LearningSession_Key {
  id: UUIDString;
  __typename?: 'LearningSession_Key';
}

export interface LessonProgress_Key {
  id: UUIDString;
  __typename?: 'LessonProgress_Key';
}

export interface Lesson_Key {
  id: UUIDString;
  __typename?: 'Lesson_Key';
}

export interface ListCoursesBySubjectData {
  courses: ({
    id: UUIDString;
    title: string;
    subject: string;
    level: string;
    yearGroup?: string | null;
    curriculum?: string | null;
    color: string;
    icon: string;
    teacher: string;
    filteredLessons: ({
      order: number;
      displayName?: string | null;
      lesson: {
        id: UUIDString;
        title: string;
      } & Lesson_Key;
    })[];
  } & Course_Key)[];
}

export interface ListCoursesBySubjectVariables {
  subject: string;
}

export interface ListCoursesData {
  courses: ({
    id: UUIDString;
    title: string;
    subject: string;
    level: string;
    yearGroup?: string | null;
    curriculum?: string | null;
    color: string;
    icon: string;
    teacher: string;
    lessons: ({
      order: number;
      displayName?: string | null;
      lesson: {
        id: UUIDString;
        title: string;
      } & Lesson_Key;
    })[];
  } & Course_Key)[];
}

export interface ListLessonsData {
  lessons: ({
    id: UUIDString;
    title: string;
    subject: string;
    tags: string[];
    status: string;
    lessonType: string;
  } & Lesson_Key)[];
}

export interface LiveSessionResponse_Key {
  id: UUIDString;
  __typename?: 'LiveSessionResponse_Key';
}

export interface LiveSessionStudent_Key {
  id: UUIDString;
  __typename?: 'LiveSessionStudent_Key';
}

export interface LiveSession_Key {
  id: UUIDString;
  __typename?: 'LiveSession_Key';
}

export interface Node_Key {
  id: UUIDString;
  __typename?: 'Node_Key';
}

export interface RecordLiveResponseData {
  liveSessionResponse_insert: LiveSessionResponse_Key;
}

export interface RecordLiveResponseVariables {
  sessionId: UUIDString;
  studentId: UUIDString;
  cardIndex: number;
  granuleId?: string | null;
  conceptKeys?: string[] | null;
  responseType?: string | null;
  rating?: number | null;
  responseTimeMs?: number | null;
}

export interface SaveLearningSessionData {
  learningSession_upsert: LearningSession_Key;
}

export interface SaveLearningSessionVariables {
  id: UUIDString;
  studentId: UUIDString;
  lessonId: UUIDString;
  startedAt: TimestampString;
  endedAt?: TimestampString | null;
  totalAttempts: number;
  totalResponseTimeMs: number;
  averageResponseTimeMs: number;
  lastNodeIndex: number;
  lastGranuleIndex: number;
  lastState: string;
  isInProgress: boolean;
  languageSignalCounts: string;
}

export interface SaveSessionConceptEventData {
  sessionConceptEvent_insert: SessionConceptEvent_Key;
}

export interface SaveSessionConceptEventVariables {
  sessionId: UUIDString;
  conceptKey: string;
  granuleId: string;
  earnedAt: TimestampString;
  attemptNumber: number;
}

export interface SessionConceptEvent_Key {
  id: UUIDString;
  __typename?: 'SessionConceptEvent_Key';
}

export interface StudentProfile_Key {
  id: UUIDString;
  __typename?: 'StudentProfile_Key';
}

export interface TeachingComponent_Key {
  id: UUIDString;
  __typename?: 'TeachingComponent_Key';
}

export interface UpdateEnrollmentProgressData {
  enrollment_update?: Enrollment_Key | null;
}

export interface UpdateEnrollmentProgressVariables {
  enrollmentId: UUIDString;
  pctComplete: number;
  currentLessonOrder: number;
}

export interface UpdateLessonProgressData {
  lessonProgress_upsert: LessonProgress_Key;
}

export interface UpdateLessonProgressVariables {
  id: UUIDString;
  enrollmentId: UUIDString;
  lessonId: UUIDString;
  status: string;
  pct: number;
}

export interface UpsertConceptMasteryData {
  conceptMastery_upsert: ConceptMastery_Key;
}

export interface UpsertConceptMasteryVariables {
  id: UUIDString;
  studentId: UUIDString;
  conceptKey: string;
  proven: boolean;
  attempts: number;
  lastSeen: TimestampString;
}

export interface UpsertStudentProfileData {
  studentProfile_upsert: StudentProfile_Key;
}

export interface UpsertStudentProfileVariables {
  id: UUIDString;
  uid: string;
  sessionCount: number;
  chunkingPreference?: number | null;
  analogyPreferences?: string[] | null;
}

/** Generated Node Admin SDK operation action function for the 'CreateLesson' Mutation. Allow users to execute without passing in DataConnect. */
export function createLesson(dc: DataConnect, vars: CreateLessonVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateLessonData>>;
/** Generated Node Admin SDK operation action function for the 'CreateLesson' Mutation. Allow users to pass in custom DataConnect instances. */
export function createLesson(vars: CreateLessonVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateLessonData>>;

/** Generated Node Admin SDK operation action function for the 'CreateNode' Mutation. Allow users to execute without passing in DataConnect. */
export function createNode(dc: DataConnect, vars: CreateNodeVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateNodeData>>;
/** Generated Node Admin SDK operation action function for the 'CreateNode' Mutation. Allow users to pass in custom DataConnect instances. */
export function createNode(vars: CreateNodeVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateNodeData>>;

/** Generated Node Admin SDK operation action function for the 'CreateGranule' Mutation. Allow users to execute without passing in DataConnect. */
export function createGranule(dc: DataConnect, vars: CreateGranuleVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateGranuleData>>;
/** Generated Node Admin SDK operation action function for the 'CreateGranule' Mutation. Allow users to pass in custom DataConnect instances. */
export function createGranule(vars: CreateGranuleVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateGranuleData>>;

/** Generated Node Admin SDK operation action function for the 'CreateConcept' Mutation. Allow users to execute without passing in DataConnect. */
export function createConcept(dc: DataConnect, vars: CreateConceptVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateConceptData>>;
/** Generated Node Admin SDK operation action function for the 'CreateConcept' Mutation. Allow users to pass in custom DataConnect instances. */
export function createConcept(vars: CreateConceptVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateConceptData>>;

/** Generated Node Admin SDK operation action function for the 'CreateGlossaryEntry' Mutation. Allow users to execute without passing in DataConnect. */
export function createGlossaryEntry(dc: DataConnect, vars: CreateGlossaryEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateGlossaryEntryData>>;
/** Generated Node Admin SDK operation action function for the 'CreateGlossaryEntry' Mutation. Allow users to pass in custom DataConnect instances. */
export function createGlossaryEntry(vars: CreateGlossaryEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateGlossaryEntryData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTeachingComponent' Mutation. Allow users to execute without passing in DataConnect. */
export function createTeachingComponent(dc: DataConnect, vars: CreateTeachingComponentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTeachingComponentData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTeachingComponent' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTeachingComponent(vars: CreateTeachingComponentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTeachingComponentData>>;

/** Generated Node Admin SDK operation action function for the 'CreateDeckVariant' Mutation. Allow users to execute without passing in DataConnect. */
export function createDeckVariant(dc: DataConnect, vars: CreateDeckVariantVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateDeckVariantData>>;
/** Generated Node Admin SDK operation action function for the 'CreateDeckVariant' Mutation. Allow users to pass in custom DataConnect instances. */
export function createDeckVariant(vars: CreateDeckVariantVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateDeckVariantData>>;

/** Generated Node Admin SDK operation action function for the 'UpsertStudentProfile' Mutation. Allow users to execute without passing in DataConnect. */
export function upsertStudentProfile(dc: DataConnect, vars: UpsertStudentProfileVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpsertStudentProfileData>>;
/** Generated Node Admin SDK operation action function for the 'UpsertStudentProfile' Mutation. Allow users to pass in custom DataConnect instances. */
export function upsertStudentProfile(vars: UpsertStudentProfileVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpsertStudentProfileData>>;

/** Generated Node Admin SDK operation action function for the 'SaveLearningSession' Mutation. Allow users to execute without passing in DataConnect. */
export function saveLearningSession(dc: DataConnect, vars: SaveLearningSessionVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<SaveLearningSessionData>>;
/** Generated Node Admin SDK operation action function for the 'SaveLearningSession' Mutation. Allow users to pass in custom DataConnect instances. */
export function saveLearningSession(vars: SaveLearningSessionVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<SaveLearningSessionData>>;

/** Generated Node Admin SDK operation action function for the 'SaveSessionConceptEvent' Mutation. Allow users to execute without passing in DataConnect. */
export function saveSessionConceptEvent(dc: DataConnect, vars: SaveSessionConceptEventVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<SaveSessionConceptEventData>>;
/** Generated Node Admin SDK operation action function for the 'SaveSessionConceptEvent' Mutation. Allow users to pass in custom DataConnect instances. */
export function saveSessionConceptEvent(vars: SaveSessionConceptEventVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<SaveSessionConceptEventData>>;

/** Generated Node Admin SDK operation action function for the 'UpsertConceptMastery' Mutation. Allow users to execute without passing in DataConnect. */
export function upsertConceptMastery(dc: DataConnect, vars: UpsertConceptMasteryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpsertConceptMasteryData>>;
/** Generated Node Admin SDK operation action function for the 'UpsertConceptMastery' Mutation. Allow users to pass in custom DataConnect instances. */
export function upsertConceptMastery(vars: UpsertConceptMasteryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpsertConceptMasteryData>>;

/** Generated Node Admin SDK operation action function for the 'ClearInProgressSession' Mutation. Allow users to execute without passing in DataConnect. */
export function clearInProgressSession(dc: DataConnect, vars: ClearInProgressSessionVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ClearInProgressSessionData>>;
/** Generated Node Admin SDK operation action function for the 'ClearInProgressSession' Mutation. Allow users to pass in custom DataConnect instances. */
export function clearInProgressSession(vars: ClearInProgressSessionVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ClearInProgressSessionData>>;

/** Generated Node Admin SDK operation action function for the 'CreateCourse' Mutation. Allow users to execute without passing in DataConnect. */
export function createCourse(dc: DataConnect, vars: CreateCourseVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateCourseData>>;
/** Generated Node Admin SDK operation action function for the 'CreateCourse' Mutation. Allow users to pass in custom DataConnect instances. */
export function createCourse(vars: CreateCourseVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateCourseData>>;

/** Generated Node Admin SDK operation action function for the 'AddCourseLesson' Mutation. Allow users to execute without passing in DataConnect. */
export function addCourseLesson(dc: DataConnect, vars: AddCourseLessonVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<AddCourseLessonData>>;
/** Generated Node Admin SDK operation action function for the 'AddCourseLesson' Mutation. Allow users to pass in custom DataConnect instances. */
export function addCourseLesson(vars: AddCourseLessonVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<AddCourseLessonData>>;

/** Generated Node Admin SDK operation action function for the 'Enroll' Mutation. Allow users to execute without passing in DataConnect. */
export function enroll(dc: DataConnect, vars: EnrollVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<EnrollData>>;
/** Generated Node Admin SDK operation action function for the 'Enroll' Mutation. Allow users to pass in custom DataConnect instances. */
export function enroll(vars: EnrollVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<EnrollData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateEnrollmentProgress' Mutation. Allow users to execute without passing in DataConnect. */
export function updateEnrollmentProgress(dc: DataConnect, vars: UpdateEnrollmentProgressVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateEnrollmentProgressData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateEnrollmentProgress' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateEnrollmentProgress(vars: UpdateEnrollmentProgressVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateEnrollmentProgressData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateLessonProgress' Mutation. Allow users to execute without passing in DataConnect. */
export function updateLessonProgress(dc: DataConnect, vars: UpdateLessonProgressVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateLessonProgressData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateLessonProgress' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateLessonProgress(vars: UpdateLessonProgressVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateLessonProgressData>>;

/** Generated Node Admin SDK operation action function for the 'CreateLiveSession' Mutation. Allow users to execute without passing in DataConnect. */
export function createLiveSession(dc: DataConnect, vars: CreateLiveSessionVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateLiveSessionData>>;
/** Generated Node Admin SDK operation action function for the 'CreateLiveSession' Mutation. Allow users to pass in custom DataConnect instances. */
export function createLiveSession(vars: CreateLiveSessionVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateLiveSessionData>>;

/** Generated Node Admin SDK operation action function for the 'AddLiveSessionStudent' Mutation. Allow users to execute without passing in DataConnect. */
export function addLiveSessionStudent(dc: DataConnect, vars: AddLiveSessionStudentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<AddLiveSessionStudentData>>;
/** Generated Node Admin SDK operation action function for the 'AddLiveSessionStudent' Mutation. Allow users to pass in custom DataConnect instances. */
export function addLiveSessionStudent(vars: AddLiveSessionStudentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<AddLiveSessionStudentData>>;

/** Generated Node Admin SDK operation action function for the 'RecordLiveResponse' Mutation. Allow users to execute without passing in DataConnect. */
export function recordLiveResponse(dc: DataConnect, vars: RecordLiveResponseVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RecordLiveResponseData>>;
/** Generated Node Admin SDK operation action function for the 'RecordLiveResponse' Mutation. Allow users to pass in custom DataConnect instances. */
export function recordLiveResponse(vars: RecordLiveResponseVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RecordLiveResponseData>>;

/** Generated Node Admin SDK operation action function for the 'EndLiveSession' Mutation. Allow users to execute without passing in DataConnect. */
export function endLiveSession(dc: DataConnect, vars: EndLiveSessionVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<EndLiveSessionData>>;
/** Generated Node Admin SDK operation action function for the 'EndLiveSession' Mutation. Allow users to pass in custom DataConnect instances. */
export function endLiveSession(vars: EndLiveSessionVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<EndLiveSessionData>>;

/** Generated Node Admin SDK operation action function for the 'GetLesson' Query. Allow users to execute without passing in DataConnect. */
export function getLesson(dc: DataConnect, vars: GetLessonVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetLessonData>>;
/** Generated Node Admin SDK operation action function for the 'GetLesson' Query. Allow users to pass in custom DataConnect instances. */
export function getLesson(vars: GetLessonVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetLessonData>>;

/** Generated Node Admin SDK operation action function for the 'ListLessons' Query. Allow users to execute without passing in DataConnect. */
export function listLessons(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListLessonsData>>;
/** Generated Node Admin SDK operation action function for the 'ListLessons' Query. Allow users to pass in custom DataConnect instances. */
export function listLessons(options?: OperationOptions): Promise<ExecuteOperationResponse<ListLessonsData>>;

/** Generated Node Admin SDK operation action function for the 'GetGranulesByConcepts' Query. Allow users to execute without passing in DataConnect. */
export function getGranulesByConcepts(dc: DataConnect, vars: GetGranulesByConceptsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetGranulesByConceptsData>>;
/** Generated Node Admin SDK operation action function for the 'GetGranulesByConcepts' Query. Allow users to pass in custom DataConnect instances. */
export function getGranulesByConcepts(vars: GetGranulesByConceptsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetGranulesByConceptsData>>;

/** Generated Node Admin SDK operation action function for the 'GetStudentProfile' Query. Allow users to execute without passing in DataConnect. */
export function getStudentProfile(dc: DataConnect, vars: GetStudentProfileVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetStudentProfileData>>;
/** Generated Node Admin SDK operation action function for the 'GetStudentProfile' Query. Allow users to pass in custom DataConnect instances. */
export function getStudentProfile(vars: GetStudentProfileVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetStudentProfileData>>;

/** Generated Node Admin SDK operation action function for the 'GetStudentMastery' Query. Allow users to execute without passing in DataConnect. */
export function getStudentMastery(dc: DataConnect, vars: GetStudentMasteryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetStudentMasteryData>>;
/** Generated Node Admin SDK operation action function for the 'GetStudentMastery' Query. Allow users to pass in custom DataConnect instances. */
export function getStudentMastery(vars: GetStudentMasteryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetStudentMasteryData>>;

/** Generated Node Admin SDK operation action function for the 'GetSessionsForLesson' Query. Allow users to execute without passing in DataConnect. */
export function getSessionsForLesson(dc: DataConnect, vars: GetSessionsForLessonVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetSessionsForLessonData>>;
/** Generated Node Admin SDK operation action function for the 'GetSessionsForLesson' Query. Allow users to pass in custom DataConnect instances. */
export function getSessionsForLesson(vars: GetSessionsForLessonVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetSessionsForLessonData>>;

/** Generated Node Admin SDK operation action function for the 'GetSessionHistory' Query. Allow users to execute without passing in DataConnect. */
export function getSessionHistory(dc: DataConnect, vars: GetSessionHistoryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetSessionHistoryData>>;
/** Generated Node Admin SDK operation action function for the 'GetSessionHistory' Query. Allow users to pass in custom DataConnect instances. */
export function getSessionHistory(vars: GetSessionHistoryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetSessionHistoryData>>;

/** Generated Node Admin SDK operation action function for the 'GetInProgressSession' Query. Allow users to execute without passing in DataConnect. */
export function getInProgressSession(dc: DataConnect, vars: GetInProgressSessionVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetInProgressSessionData>>;
/** Generated Node Admin SDK operation action function for the 'GetInProgressSession' Query. Allow users to pass in custom DataConnect instances. */
export function getInProgressSession(vars: GetInProgressSessionVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetInProgressSessionData>>;

/** Generated Node Admin SDK operation action function for the 'ListCourses' Query. Allow users to execute without passing in DataConnect. */
export function listCourses(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListCoursesData>>;
/** Generated Node Admin SDK operation action function for the 'ListCourses' Query. Allow users to pass in custom DataConnect instances. */
export function listCourses(options?: OperationOptions): Promise<ExecuteOperationResponse<ListCoursesData>>;

/** Generated Node Admin SDK operation action function for the 'ListCoursesBySubject' Query. Allow users to execute without passing in DataConnect. */
export function listCoursesBySubject(dc: DataConnect, vars: ListCoursesBySubjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListCoursesBySubjectData>>;
/** Generated Node Admin SDK operation action function for the 'ListCoursesBySubject' Query. Allow users to pass in custom DataConnect instances. */
export function listCoursesBySubject(vars: ListCoursesBySubjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListCoursesBySubjectData>>;

/** Generated Node Admin SDK operation action function for the 'GetEnrollments' Query. Allow users to execute without passing in DataConnect. */
export function getEnrollments(dc: DataConnect, vars: GetEnrollmentsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetEnrollmentsData>>;
/** Generated Node Admin SDK operation action function for the 'GetEnrollments' Query. Allow users to pass in custom DataConnect instances. */
export function getEnrollments(vars: GetEnrollmentsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetEnrollmentsData>>;

/** Generated Node Admin SDK operation action function for the 'GetLiveSessionResults' Query. Allow users to execute without passing in DataConnect. */
export function getLiveSessionResults(dc: DataConnect, vars: GetLiveSessionResultsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetLiveSessionResultsData>>;
/** Generated Node Admin SDK operation action function for the 'GetLiveSessionResults' Query. Allow users to pass in custom DataConnect instances. */
export function getLiveSessionResults(vars: GetLiveSessionResultsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetLiveSessionResultsData>>;

/** Generated Node Admin SDK operation action function for the 'GetClassLessonHistory' Query. Allow users to execute without passing in DataConnect. */
export function getClassLessonHistory(dc: DataConnect, vars: GetClassLessonHistoryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetClassLessonHistoryData>>;
/** Generated Node Admin SDK operation action function for the 'GetClassLessonHistory' Query. Allow users to pass in custom DataConnect instances. */
export function getClassLessonHistory(vars: GetClassLessonHistoryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetClassLessonHistoryData>>;

