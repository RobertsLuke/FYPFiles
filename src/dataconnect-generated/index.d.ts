import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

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

interface CreateLessonRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateLessonVariables): MutationRef<CreateLessonData, CreateLessonVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateLessonVariables): MutationRef<CreateLessonData, CreateLessonVariables>;
  operationName: string;
}
export const createLessonRef: CreateLessonRef;

export function createLesson(vars: CreateLessonVariables): MutationPromise<CreateLessonData, CreateLessonVariables>;
export function createLesson(dc: DataConnect, vars: CreateLessonVariables): MutationPromise<CreateLessonData, CreateLessonVariables>;

interface CreateNodeRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNodeVariables): MutationRef<CreateNodeData, CreateNodeVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNodeVariables): MutationRef<CreateNodeData, CreateNodeVariables>;
  operationName: string;
}
export const createNodeRef: CreateNodeRef;

export function createNode(vars: CreateNodeVariables): MutationPromise<CreateNodeData, CreateNodeVariables>;
export function createNode(dc: DataConnect, vars: CreateNodeVariables): MutationPromise<CreateNodeData, CreateNodeVariables>;

interface CreateGranuleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGranuleVariables): MutationRef<CreateGranuleData, CreateGranuleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateGranuleVariables): MutationRef<CreateGranuleData, CreateGranuleVariables>;
  operationName: string;
}
export const createGranuleRef: CreateGranuleRef;

export function createGranule(vars: CreateGranuleVariables): MutationPromise<CreateGranuleData, CreateGranuleVariables>;
export function createGranule(dc: DataConnect, vars: CreateGranuleVariables): MutationPromise<CreateGranuleData, CreateGranuleVariables>;

interface CreateConceptRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateConceptVariables): MutationRef<CreateConceptData, CreateConceptVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateConceptVariables): MutationRef<CreateConceptData, CreateConceptVariables>;
  operationName: string;
}
export const createConceptRef: CreateConceptRef;

export function createConcept(vars: CreateConceptVariables): MutationPromise<CreateConceptData, CreateConceptVariables>;
export function createConcept(dc: DataConnect, vars: CreateConceptVariables): MutationPromise<CreateConceptData, CreateConceptVariables>;

interface CreateGlossaryEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGlossaryEntryVariables): MutationRef<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateGlossaryEntryVariables): MutationRef<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;
  operationName: string;
}
export const createGlossaryEntryRef: CreateGlossaryEntryRef;

export function createGlossaryEntry(vars: CreateGlossaryEntryVariables): MutationPromise<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;
export function createGlossaryEntry(dc: DataConnect, vars: CreateGlossaryEntryVariables): MutationPromise<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;

interface CreateTeachingComponentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTeachingComponentVariables): MutationRef<CreateTeachingComponentData, CreateTeachingComponentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTeachingComponentVariables): MutationRef<CreateTeachingComponentData, CreateTeachingComponentVariables>;
  operationName: string;
}
export const createTeachingComponentRef: CreateTeachingComponentRef;

export function createTeachingComponent(vars: CreateTeachingComponentVariables): MutationPromise<CreateTeachingComponentData, CreateTeachingComponentVariables>;
export function createTeachingComponent(dc: DataConnect, vars: CreateTeachingComponentVariables): MutationPromise<CreateTeachingComponentData, CreateTeachingComponentVariables>;

interface CreateDeckVariantRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateDeckVariantVariables): MutationRef<CreateDeckVariantData, CreateDeckVariantVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateDeckVariantVariables): MutationRef<CreateDeckVariantData, CreateDeckVariantVariables>;
  operationName: string;
}
export const createDeckVariantRef: CreateDeckVariantRef;

export function createDeckVariant(vars: CreateDeckVariantVariables): MutationPromise<CreateDeckVariantData, CreateDeckVariantVariables>;
export function createDeckVariant(dc: DataConnect, vars: CreateDeckVariantVariables): MutationPromise<CreateDeckVariantData, CreateDeckVariantVariables>;

interface UpsertStudentProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpsertStudentProfileVariables): MutationRef<UpsertStudentProfileData, UpsertStudentProfileVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpsertStudentProfileVariables): MutationRef<UpsertStudentProfileData, UpsertStudentProfileVariables>;
  operationName: string;
}
export const upsertStudentProfileRef: UpsertStudentProfileRef;

export function upsertStudentProfile(vars: UpsertStudentProfileVariables): MutationPromise<UpsertStudentProfileData, UpsertStudentProfileVariables>;
export function upsertStudentProfile(dc: DataConnect, vars: UpsertStudentProfileVariables): MutationPromise<UpsertStudentProfileData, UpsertStudentProfileVariables>;

interface SaveLearningSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SaveLearningSessionVariables): MutationRef<SaveLearningSessionData, SaveLearningSessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SaveLearningSessionVariables): MutationRef<SaveLearningSessionData, SaveLearningSessionVariables>;
  operationName: string;
}
export const saveLearningSessionRef: SaveLearningSessionRef;

export function saveLearningSession(vars: SaveLearningSessionVariables): MutationPromise<SaveLearningSessionData, SaveLearningSessionVariables>;
export function saveLearningSession(dc: DataConnect, vars: SaveLearningSessionVariables): MutationPromise<SaveLearningSessionData, SaveLearningSessionVariables>;

interface SaveSessionConceptEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SaveSessionConceptEventVariables): MutationRef<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SaveSessionConceptEventVariables): MutationRef<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;
  operationName: string;
}
export const saveSessionConceptEventRef: SaveSessionConceptEventRef;

export function saveSessionConceptEvent(vars: SaveSessionConceptEventVariables): MutationPromise<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;
export function saveSessionConceptEvent(dc: DataConnect, vars: SaveSessionConceptEventVariables): MutationPromise<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;

interface UpsertConceptMasteryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpsertConceptMasteryVariables): MutationRef<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpsertConceptMasteryVariables): MutationRef<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;
  operationName: string;
}
export const upsertConceptMasteryRef: UpsertConceptMasteryRef;

export function upsertConceptMastery(vars: UpsertConceptMasteryVariables): MutationPromise<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;
export function upsertConceptMastery(dc: DataConnect, vars: UpsertConceptMasteryVariables): MutationPromise<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;

interface ClearInProgressSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ClearInProgressSessionVariables): MutationRef<ClearInProgressSessionData, ClearInProgressSessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ClearInProgressSessionVariables): MutationRef<ClearInProgressSessionData, ClearInProgressSessionVariables>;
  operationName: string;
}
export const clearInProgressSessionRef: ClearInProgressSessionRef;

export function clearInProgressSession(vars: ClearInProgressSessionVariables): MutationPromise<ClearInProgressSessionData, ClearInProgressSessionVariables>;
export function clearInProgressSession(dc: DataConnect, vars: ClearInProgressSessionVariables): MutationPromise<ClearInProgressSessionData, ClearInProgressSessionVariables>;

interface CreateCourseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateCourseVariables): MutationRef<CreateCourseData, CreateCourseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateCourseVariables): MutationRef<CreateCourseData, CreateCourseVariables>;
  operationName: string;
}
export const createCourseRef: CreateCourseRef;

export function createCourse(vars: CreateCourseVariables): MutationPromise<CreateCourseData, CreateCourseVariables>;
export function createCourse(dc: DataConnect, vars: CreateCourseVariables): MutationPromise<CreateCourseData, CreateCourseVariables>;

interface AddCourseLessonRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddCourseLessonVariables): MutationRef<AddCourseLessonData, AddCourseLessonVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddCourseLessonVariables): MutationRef<AddCourseLessonData, AddCourseLessonVariables>;
  operationName: string;
}
export const addCourseLessonRef: AddCourseLessonRef;

export function addCourseLesson(vars: AddCourseLessonVariables): MutationPromise<AddCourseLessonData, AddCourseLessonVariables>;
export function addCourseLesson(dc: DataConnect, vars: AddCourseLessonVariables): MutationPromise<AddCourseLessonData, AddCourseLessonVariables>;

interface EnrollRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: EnrollVariables): MutationRef<EnrollData, EnrollVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: EnrollVariables): MutationRef<EnrollData, EnrollVariables>;
  operationName: string;
}
export const enrollRef: EnrollRef;

export function enroll(vars: EnrollVariables): MutationPromise<EnrollData, EnrollVariables>;
export function enroll(dc: DataConnect, vars: EnrollVariables): MutationPromise<EnrollData, EnrollVariables>;

interface UpdateEnrollmentProgressRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateEnrollmentProgressVariables): MutationRef<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateEnrollmentProgressVariables): MutationRef<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;
  operationName: string;
}
export const updateEnrollmentProgressRef: UpdateEnrollmentProgressRef;

export function updateEnrollmentProgress(vars: UpdateEnrollmentProgressVariables): MutationPromise<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;
export function updateEnrollmentProgress(dc: DataConnect, vars: UpdateEnrollmentProgressVariables): MutationPromise<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;

interface UpdateLessonProgressRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateLessonProgressVariables): MutationRef<UpdateLessonProgressData, UpdateLessonProgressVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateLessonProgressVariables): MutationRef<UpdateLessonProgressData, UpdateLessonProgressVariables>;
  operationName: string;
}
export const updateLessonProgressRef: UpdateLessonProgressRef;

export function updateLessonProgress(vars: UpdateLessonProgressVariables): MutationPromise<UpdateLessonProgressData, UpdateLessonProgressVariables>;
export function updateLessonProgress(dc: DataConnect, vars: UpdateLessonProgressVariables): MutationPromise<UpdateLessonProgressData, UpdateLessonProgressVariables>;

interface CreateLiveSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateLiveSessionVariables): MutationRef<CreateLiveSessionData, CreateLiveSessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateLiveSessionVariables): MutationRef<CreateLiveSessionData, CreateLiveSessionVariables>;
  operationName: string;
}
export const createLiveSessionRef: CreateLiveSessionRef;

export function createLiveSession(vars: CreateLiveSessionVariables): MutationPromise<CreateLiveSessionData, CreateLiveSessionVariables>;
export function createLiveSession(dc: DataConnect, vars: CreateLiveSessionVariables): MutationPromise<CreateLiveSessionData, CreateLiveSessionVariables>;

interface AddLiveSessionStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddLiveSessionStudentVariables): MutationRef<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddLiveSessionStudentVariables): MutationRef<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;
  operationName: string;
}
export const addLiveSessionStudentRef: AddLiveSessionStudentRef;

export function addLiveSessionStudent(vars: AddLiveSessionStudentVariables): MutationPromise<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;
export function addLiveSessionStudent(dc: DataConnect, vars: AddLiveSessionStudentVariables): MutationPromise<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;

interface RecordLiveResponseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordLiveResponseVariables): MutationRef<RecordLiveResponseData, RecordLiveResponseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RecordLiveResponseVariables): MutationRef<RecordLiveResponseData, RecordLiveResponseVariables>;
  operationName: string;
}
export const recordLiveResponseRef: RecordLiveResponseRef;

export function recordLiveResponse(vars: RecordLiveResponseVariables): MutationPromise<RecordLiveResponseData, RecordLiveResponseVariables>;
export function recordLiveResponse(dc: DataConnect, vars: RecordLiveResponseVariables): MutationPromise<RecordLiveResponseData, RecordLiveResponseVariables>;

interface EndLiveSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: EndLiveSessionVariables): MutationRef<EndLiveSessionData, EndLiveSessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: EndLiveSessionVariables): MutationRef<EndLiveSessionData, EndLiveSessionVariables>;
  operationName: string;
}
export const endLiveSessionRef: EndLiveSessionRef;

export function endLiveSession(vars: EndLiveSessionVariables): MutationPromise<EndLiveSessionData, EndLiveSessionVariables>;
export function endLiveSession(dc: DataConnect, vars: EndLiveSessionVariables): MutationPromise<EndLiveSessionData, EndLiveSessionVariables>;

interface GetLessonRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLessonVariables): QueryRef<GetLessonData, GetLessonVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetLessonVariables): QueryRef<GetLessonData, GetLessonVariables>;
  operationName: string;
}
export const getLessonRef: GetLessonRef;

export function getLesson(vars: GetLessonVariables, options?: ExecuteQueryOptions): QueryPromise<GetLessonData, GetLessonVariables>;
export function getLesson(dc: DataConnect, vars: GetLessonVariables, options?: ExecuteQueryOptions): QueryPromise<GetLessonData, GetLessonVariables>;

interface ListLessonsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListLessonsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListLessonsData, undefined>;
  operationName: string;
}
export const listLessonsRef: ListLessonsRef;

export function listLessons(options?: ExecuteQueryOptions): QueryPromise<ListLessonsData, undefined>;
export function listLessons(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListLessonsData, undefined>;

interface GetGranulesByConceptsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetGranulesByConceptsVariables): QueryRef<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetGranulesByConceptsVariables): QueryRef<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;
  operationName: string;
}
export const getGranulesByConceptsRef: GetGranulesByConceptsRef;

export function getGranulesByConcepts(vars: GetGranulesByConceptsVariables, options?: ExecuteQueryOptions): QueryPromise<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;
export function getGranulesByConcepts(dc: DataConnect, vars: GetGranulesByConceptsVariables, options?: ExecuteQueryOptions): QueryPromise<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;

interface GetStudentProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudentProfileVariables): QueryRef<GetStudentProfileData, GetStudentProfileVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetStudentProfileVariables): QueryRef<GetStudentProfileData, GetStudentProfileVariables>;
  operationName: string;
}
export const getStudentProfileRef: GetStudentProfileRef;

export function getStudentProfile(vars: GetStudentProfileVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudentProfileData, GetStudentProfileVariables>;
export function getStudentProfile(dc: DataConnect, vars: GetStudentProfileVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudentProfileData, GetStudentProfileVariables>;

interface GetStudentMasteryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudentMasteryVariables): QueryRef<GetStudentMasteryData, GetStudentMasteryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetStudentMasteryVariables): QueryRef<GetStudentMasteryData, GetStudentMasteryVariables>;
  operationName: string;
}
export const getStudentMasteryRef: GetStudentMasteryRef;

export function getStudentMastery(vars: GetStudentMasteryVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudentMasteryData, GetStudentMasteryVariables>;
export function getStudentMastery(dc: DataConnect, vars: GetStudentMasteryVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudentMasteryData, GetStudentMasteryVariables>;

interface GetSessionsForLessonRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSessionsForLessonVariables): QueryRef<GetSessionsForLessonData, GetSessionsForLessonVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetSessionsForLessonVariables): QueryRef<GetSessionsForLessonData, GetSessionsForLessonVariables>;
  operationName: string;
}
export const getSessionsForLessonRef: GetSessionsForLessonRef;

export function getSessionsForLesson(vars: GetSessionsForLessonVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionsForLessonData, GetSessionsForLessonVariables>;
export function getSessionsForLesson(dc: DataConnect, vars: GetSessionsForLessonVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionsForLessonData, GetSessionsForLessonVariables>;

interface GetSessionHistoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSessionHistoryVariables): QueryRef<GetSessionHistoryData, GetSessionHistoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetSessionHistoryVariables): QueryRef<GetSessionHistoryData, GetSessionHistoryVariables>;
  operationName: string;
}
export const getSessionHistoryRef: GetSessionHistoryRef;

export function getSessionHistory(vars: GetSessionHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionHistoryData, GetSessionHistoryVariables>;
export function getSessionHistory(dc: DataConnect, vars: GetSessionHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionHistoryData, GetSessionHistoryVariables>;

interface GetInProgressSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetInProgressSessionVariables): QueryRef<GetInProgressSessionData, GetInProgressSessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetInProgressSessionVariables): QueryRef<GetInProgressSessionData, GetInProgressSessionVariables>;
  operationName: string;
}
export const getInProgressSessionRef: GetInProgressSessionRef;

export function getInProgressSession(vars: GetInProgressSessionVariables, options?: ExecuteQueryOptions): QueryPromise<GetInProgressSessionData, GetInProgressSessionVariables>;
export function getInProgressSession(dc: DataConnect, vars: GetInProgressSessionVariables, options?: ExecuteQueryOptions): QueryPromise<GetInProgressSessionData, GetInProgressSessionVariables>;

interface ListCoursesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCoursesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListCoursesData, undefined>;
  operationName: string;
}
export const listCoursesRef: ListCoursesRef;

export function listCourses(options?: ExecuteQueryOptions): QueryPromise<ListCoursesData, undefined>;
export function listCourses(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListCoursesData, undefined>;

interface ListCoursesBySubjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListCoursesBySubjectVariables): QueryRef<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListCoursesBySubjectVariables): QueryRef<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;
  operationName: string;
}
export const listCoursesBySubjectRef: ListCoursesBySubjectRef;

export function listCoursesBySubject(vars: ListCoursesBySubjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;
export function listCoursesBySubject(dc: DataConnect, vars: ListCoursesBySubjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;

interface GetEnrollmentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetEnrollmentsVariables): QueryRef<GetEnrollmentsData, GetEnrollmentsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetEnrollmentsVariables): QueryRef<GetEnrollmentsData, GetEnrollmentsVariables>;
  operationName: string;
}
export const getEnrollmentsRef: GetEnrollmentsRef;

export function getEnrollments(vars: GetEnrollmentsVariables, options?: ExecuteQueryOptions): QueryPromise<GetEnrollmentsData, GetEnrollmentsVariables>;
export function getEnrollments(dc: DataConnect, vars: GetEnrollmentsVariables, options?: ExecuteQueryOptions): QueryPromise<GetEnrollmentsData, GetEnrollmentsVariables>;

interface GetLiveSessionResultsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLiveSessionResultsVariables): QueryRef<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetLiveSessionResultsVariables): QueryRef<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;
  operationName: string;
}
export const getLiveSessionResultsRef: GetLiveSessionResultsRef;

export function getLiveSessionResults(vars: GetLiveSessionResultsVariables, options?: ExecuteQueryOptions): QueryPromise<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;
export function getLiveSessionResults(dc: DataConnect, vars: GetLiveSessionResultsVariables, options?: ExecuteQueryOptions): QueryPromise<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;

interface GetClassLessonHistoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClassLessonHistoryVariables): QueryRef<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetClassLessonHistoryVariables): QueryRef<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;
  operationName: string;
}
export const getClassLessonHistoryRef: GetClassLessonHistoryRef;

export function getClassLessonHistory(vars: GetClassLessonHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;
export function getClassLessonHistory(dc: DataConnect, vars: GetClassLessonHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;

