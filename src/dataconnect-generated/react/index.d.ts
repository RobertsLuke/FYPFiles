import { CreateLessonData, CreateLessonVariables, CreateNodeData, CreateNodeVariables, CreateGranuleData, CreateGranuleVariables, CreateConceptData, CreateConceptVariables, CreateGlossaryEntryData, CreateGlossaryEntryVariables, CreateTeachingComponentData, CreateTeachingComponentVariables, CreateDeckVariantData, CreateDeckVariantVariables, UpsertStudentProfileData, UpsertStudentProfileVariables, SaveLearningSessionData, SaveLearningSessionVariables, SaveSessionConceptEventData, SaveSessionConceptEventVariables, UpsertConceptMasteryData, UpsertConceptMasteryVariables, ClearInProgressSessionData, ClearInProgressSessionVariables, CreateCourseData, CreateCourseVariables, AddCourseLessonData, AddCourseLessonVariables, EnrollData, EnrollVariables, UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables, UpdateLessonProgressData, UpdateLessonProgressVariables, CreateLiveSessionData, CreateLiveSessionVariables, AddLiveSessionStudentData, AddLiveSessionStudentVariables, RecordLiveResponseData, RecordLiveResponseVariables, EndLiveSessionData, EndLiveSessionVariables, GetLessonData, GetLessonVariables, ListLessonsData, GetGranulesByConceptsData, GetGranulesByConceptsVariables, GetStudentProfileData, GetStudentProfileVariables, GetStudentMasteryData, GetStudentMasteryVariables, GetSessionsForLessonData, GetSessionsForLessonVariables, GetSessionHistoryData, GetSessionHistoryVariables, GetInProgressSessionData, GetInProgressSessionVariables, ListCoursesData, ListCoursesBySubjectData, ListCoursesBySubjectVariables, GetEnrollmentsData, GetEnrollmentsVariables, GetLiveSessionResultsData, GetLiveSessionResultsVariables, GetClassLessonHistoryData, GetClassLessonHistoryVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateLesson(options?: useDataConnectMutationOptions<CreateLessonData, FirebaseError, CreateLessonVariables>): UseDataConnectMutationResult<CreateLessonData, CreateLessonVariables>;
export function useCreateLesson(dc: DataConnect, options?: useDataConnectMutationOptions<CreateLessonData, FirebaseError, CreateLessonVariables>): UseDataConnectMutationResult<CreateLessonData, CreateLessonVariables>;

export function useCreateNode(options?: useDataConnectMutationOptions<CreateNodeData, FirebaseError, CreateNodeVariables>): UseDataConnectMutationResult<CreateNodeData, CreateNodeVariables>;
export function useCreateNode(dc: DataConnect, options?: useDataConnectMutationOptions<CreateNodeData, FirebaseError, CreateNodeVariables>): UseDataConnectMutationResult<CreateNodeData, CreateNodeVariables>;

export function useCreateGranule(options?: useDataConnectMutationOptions<CreateGranuleData, FirebaseError, CreateGranuleVariables>): UseDataConnectMutationResult<CreateGranuleData, CreateGranuleVariables>;
export function useCreateGranule(dc: DataConnect, options?: useDataConnectMutationOptions<CreateGranuleData, FirebaseError, CreateGranuleVariables>): UseDataConnectMutationResult<CreateGranuleData, CreateGranuleVariables>;

export function useCreateConcept(options?: useDataConnectMutationOptions<CreateConceptData, FirebaseError, CreateConceptVariables>): UseDataConnectMutationResult<CreateConceptData, CreateConceptVariables>;
export function useCreateConcept(dc: DataConnect, options?: useDataConnectMutationOptions<CreateConceptData, FirebaseError, CreateConceptVariables>): UseDataConnectMutationResult<CreateConceptData, CreateConceptVariables>;

export function useCreateGlossaryEntry(options?: useDataConnectMutationOptions<CreateGlossaryEntryData, FirebaseError, CreateGlossaryEntryVariables>): UseDataConnectMutationResult<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;
export function useCreateGlossaryEntry(dc: DataConnect, options?: useDataConnectMutationOptions<CreateGlossaryEntryData, FirebaseError, CreateGlossaryEntryVariables>): UseDataConnectMutationResult<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;

export function useCreateTeachingComponent(options?: useDataConnectMutationOptions<CreateTeachingComponentData, FirebaseError, CreateTeachingComponentVariables>): UseDataConnectMutationResult<CreateTeachingComponentData, CreateTeachingComponentVariables>;
export function useCreateTeachingComponent(dc: DataConnect, options?: useDataConnectMutationOptions<CreateTeachingComponentData, FirebaseError, CreateTeachingComponentVariables>): UseDataConnectMutationResult<CreateTeachingComponentData, CreateTeachingComponentVariables>;

export function useCreateDeckVariant(options?: useDataConnectMutationOptions<CreateDeckVariantData, FirebaseError, CreateDeckVariantVariables>): UseDataConnectMutationResult<CreateDeckVariantData, CreateDeckVariantVariables>;
export function useCreateDeckVariant(dc: DataConnect, options?: useDataConnectMutationOptions<CreateDeckVariantData, FirebaseError, CreateDeckVariantVariables>): UseDataConnectMutationResult<CreateDeckVariantData, CreateDeckVariantVariables>;

export function useUpsertStudentProfile(options?: useDataConnectMutationOptions<UpsertStudentProfileData, FirebaseError, UpsertStudentProfileVariables>): UseDataConnectMutationResult<UpsertStudentProfileData, UpsertStudentProfileVariables>;
export function useUpsertStudentProfile(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertStudentProfileData, FirebaseError, UpsertStudentProfileVariables>): UseDataConnectMutationResult<UpsertStudentProfileData, UpsertStudentProfileVariables>;

export function useSaveLearningSession(options?: useDataConnectMutationOptions<SaveLearningSessionData, FirebaseError, SaveLearningSessionVariables>): UseDataConnectMutationResult<SaveLearningSessionData, SaveLearningSessionVariables>;
export function useSaveLearningSession(dc: DataConnect, options?: useDataConnectMutationOptions<SaveLearningSessionData, FirebaseError, SaveLearningSessionVariables>): UseDataConnectMutationResult<SaveLearningSessionData, SaveLearningSessionVariables>;

export function useSaveSessionConceptEvent(options?: useDataConnectMutationOptions<SaveSessionConceptEventData, FirebaseError, SaveSessionConceptEventVariables>): UseDataConnectMutationResult<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;
export function useSaveSessionConceptEvent(dc: DataConnect, options?: useDataConnectMutationOptions<SaveSessionConceptEventData, FirebaseError, SaveSessionConceptEventVariables>): UseDataConnectMutationResult<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;

export function useUpsertConceptMastery(options?: useDataConnectMutationOptions<UpsertConceptMasteryData, FirebaseError, UpsertConceptMasteryVariables>): UseDataConnectMutationResult<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;
export function useUpsertConceptMastery(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertConceptMasteryData, FirebaseError, UpsertConceptMasteryVariables>): UseDataConnectMutationResult<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;

export function useClearInProgressSession(options?: useDataConnectMutationOptions<ClearInProgressSessionData, FirebaseError, ClearInProgressSessionVariables>): UseDataConnectMutationResult<ClearInProgressSessionData, ClearInProgressSessionVariables>;
export function useClearInProgressSession(dc: DataConnect, options?: useDataConnectMutationOptions<ClearInProgressSessionData, FirebaseError, ClearInProgressSessionVariables>): UseDataConnectMutationResult<ClearInProgressSessionData, ClearInProgressSessionVariables>;

export function useCreateCourse(options?: useDataConnectMutationOptions<CreateCourseData, FirebaseError, CreateCourseVariables>): UseDataConnectMutationResult<CreateCourseData, CreateCourseVariables>;
export function useCreateCourse(dc: DataConnect, options?: useDataConnectMutationOptions<CreateCourseData, FirebaseError, CreateCourseVariables>): UseDataConnectMutationResult<CreateCourseData, CreateCourseVariables>;

export function useAddCourseLesson(options?: useDataConnectMutationOptions<AddCourseLessonData, FirebaseError, AddCourseLessonVariables>): UseDataConnectMutationResult<AddCourseLessonData, AddCourseLessonVariables>;
export function useAddCourseLesson(dc: DataConnect, options?: useDataConnectMutationOptions<AddCourseLessonData, FirebaseError, AddCourseLessonVariables>): UseDataConnectMutationResult<AddCourseLessonData, AddCourseLessonVariables>;

export function useEnroll(options?: useDataConnectMutationOptions<EnrollData, FirebaseError, EnrollVariables>): UseDataConnectMutationResult<EnrollData, EnrollVariables>;
export function useEnroll(dc: DataConnect, options?: useDataConnectMutationOptions<EnrollData, FirebaseError, EnrollVariables>): UseDataConnectMutationResult<EnrollData, EnrollVariables>;

export function useUpdateEnrollmentProgress(options?: useDataConnectMutationOptions<UpdateEnrollmentProgressData, FirebaseError, UpdateEnrollmentProgressVariables>): UseDataConnectMutationResult<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;
export function useUpdateEnrollmentProgress(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateEnrollmentProgressData, FirebaseError, UpdateEnrollmentProgressVariables>): UseDataConnectMutationResult<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;

export function useUpdateLessonProgress(options?: useDataConnectMutationOptions<UpdateLessonProgressData, FirebaseError, UpdateLessonProgressVariables>): UseDataConnectMutationResult<UpdateLessonProgressData, UpdateLessonProgressVariables>;
export function useUpdateLessonProgress(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateLessonProgressData, FirebaseError, UpdateLessonProgressVariables>): UseDataConnectMutationResult<UpdateLessonProgressData, UpdateLessonProgressVariables>;

export function useCreateLiveSession(options?: useDataConnectMutationOptions<CreateLiveSessionData, FirebaseError, CreateLiveSessionVariables>): UseDataConnectMutationResult<CreateLiveSessionData, CreateLiveSessionVariables>;
export function useCreateLiveSession(dc: DataConnect, options?: useDataConnectMutationOptions<CreateLiveSessionData, FirebaseError, CreateLiveSessionVariables>): UseDataConnectMutationResult<CreateLiveSessionData, CreateLiveSessionVariables>;

export function useAddLiveSessionStudent(options?: useDataConnectMutationOptions<AddLiveSessionStudentData, FirebaseError, AddLiveSessionStudentVariables>): UseDataConnectMutationResult<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;
export function useAddLiveSessionStudent(dc: DataConnect, options?: useDataConnectMutationOptions<AddLiveSessionStudentData, FirebaseError, AddLiveSessionStudentVariables>): UseDataConnectMutationResult<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;

export function useRecordLiveResponse(options?: useDataConnectMutationOptions<RecordLiveResponseData, FirebaseError, RecordLiveResponseVariables>): UseDataConnectMutationResult<RecordLiveResponseData, RecordLiveResponseVariables>;
export function useRecordLiveResponse(dc: DataConnect, options?: useDataConnectMutationOptions<RecordLiveResponseData, FirebaseError, RecordLiveResponseVariables>): UseDataConnectMutationResult<RecordLiveResponseData, RecordLiveResponseVariables>;

export function useEndLiveSession(options?: useDataConnectMutationOptions<EndLiveSessionData, FirebaseError, EndLiveSessionVariables>): UseDataConnectMutationResult<EndLiveSessionData, EndLiveSessionVariables>;
export function useEndLiveSession(dc: DataConnect, options?: useDataConnectMutationOptions<EndLiveSessionData, FirebaseError, EndLiveSessionVariables>): UseDataConnectMutationResult<EndLiveSessionData, EndLiveSessionVariables>;

export function useGetLesson(vars: GetLessonVariables, options?: useDataConnectQueryOptions<GetLessonData>): UseDataConnectQueryResult<GetLessonData, GetLessonVariables>;
export function useGetLesson(dc: DataConnect, vars: GetLessonVariables, options?: useDataConnectQueryOptions<GetLessonData>): UseDataConnectQueryResult<GetLessonData, GetLessonVariables>;

export function useListLessons(options?: useDataConnectQueryOptions<ListLessonsData>): UseDataConnectQueryResult<ListLessonsData, undefined>;
export function useListLessons(dc: DataConnect, options?: useDataConnectQueryOptions<ListLessonsData>): UseDataConnectQueryResult<ListLessonsData, undefined>;

export function useGetGranulesByConcepts(vars: GetGranulesByConceptsVariables, options?: useDataConnectQueryOptions<GetGranulesByConceptsData>): UseDataConnectQueryResult<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;
export function useGetGranulesByConcepts(dc: DataConnect, vars: GetGranulesByConceptsVariables, options?: useDataConnectQueryOptions<GetGranulesByConceptsData>): UseDataConnectQueryResult<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;

export function useGetStudentProfile(vars: GetStudentProfileVariables, options?: useDataConnectQueryOptions<GetStudentProfileData>): UseDataConnectQueryResult<GetStudentProfileData, GetStudentProfileVariables>;
export function useGetStudentProfile(dc: DataConnect, vars: GetStudentProfileVariables, options?: useDataConnectQueryOptions<GetStudentProfileData>): UseDataConnectQueryResult<GetStudentProfileData, GetStudentProfileVariables>;

export function useGetStudentMastery(vars: GetStudentMasteryVariables, options?: useDataConnectQueryOptions<GetStudentMasteryData>): UseDataConnectQueryResult<GetStudentMasteryData, GetStudentMasteryVariables>;
export function useGetStudentMastery(dc: DataConnect, vars: GetStudentMasteryVariables, options?: useDataConnectQueryOptions<GetStudentMasteryData>): UseDataConnectQueryResult<GetStudentMasteryData, GetStudentMasteryVariables>;

export function useGetSessionsForLesson(vars: GetSessionsForLessonVariables, options?: useDataConnectQueryOptions<GetSessionsForLessonData>): UseDataConnectQueryResult<GetSessionsForLessonData, GetSessionsForLessonVariables>;
export function useGetSessionsForLesson(dc: DataConnect, vars: GetSessionsForLessonVariables, options?: useDataConnectQueryOptions<GetSessionsForLessonData>): UseDataConnectQueryResult<GetSessionsForLessonData, GetSessionsForLessonVariables>;

export function useGetSessionHistory(vars: GetSessionHistoryVariables, options?: useDataConnectQueryOptions<GetSessionHistoryData>): UseDataConnectQueryResult<GetSessionHistoryData, GetSessionHistoryVariables>;
export function useGetSessionHistory(dc: DataConnect, vars: GetSessionHistoryVariables, options?: useDataConnectQueryOptions<GetSessionHistoryData>): UseDataConnectQueryResult<GetSessionHistoryData, GetSessionHistoryVariables>;

export function useGetInProgressSession(vars: GetInProgressSessionVariables, options?: useDataConnectQueryOptions<GetInProgressSessionData>): UseDataConnectQueryResult<GetInProgressSessionData, GetInProgressSessionVariables>;
export function useGetInProgressSession(dc: DataConnect, vars: GetInProgressSessionVariables, options?: useDataConnectQueryOptions<GetInProgressSessionData>): UseDataConnectQueryResult<GetInProgressSessionData, GetInProgressSessionVariables>;

export function useListCourses(options?: useDataConnectQueryOptions<ListCoursesData>): UseDataConnectQueryResult<ListCoursesData, undefined>;
export function useListCourses(dc: DataConnect, options?: useDataConnectQueryOptions<ListCoursesData>): UseDataConnectQueryResult<ListCoursesData, undefined>;

export function useListCoursesBySubject(vars: ListCoursesBySubjectVariables, options?: useDataConnectQueryOptions<ListCoursesBySubjectData>): UseDataConnectQueryResult<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;
export function useListCoursesBySubject(dc: DataConnect, vars: ListCoursesBySubjectVariables, options?: useDataConnectQueryOptions<ListCoursesBySubjectData>): UseDataConnectQueryResult<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;

export function useGetEnrollments(vars: GetEnrollmentsVariables, options?: useDataConnectQueryOptions<GetEnrollmentsData>): UseDataConnectQueryResult<GetEnrollmentsData, GetEnrollmentsVariables>;
export function useGetEnrollments(dc: DataConnect, vars: GetEnrollmentsVariables, options?: useDataConnectQueryOptions<GetEnrollmentsData>): UseDataConnectQueryResult<GetEnrollmentsData, GetEnrollmentsVariables>;

export function useGetLiveSessionResults(vars: GetLiveSessionResultsVariables, options?: useDataConnectQueryOptions<GetLiveSessionResultsData>): UseDataConnectQueryResult<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;
export function useGetLiveSessionResults(dc: DataConnect, vars: GetLiveSessionResultsVariables, options?: useDataConnectQueryOptions<GetLiveSessionResultsData>): UseDataConnectQueryResult<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;

export function useGetClassLessonHistory(vars: GetClassLessonHistoryVariables, options?: useDataConnectQueryOptions<GetClassLessonHistoryData>): UseDataConnectQueryResult<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;
export function useGetClassLessonHistory(dc: DataConnect, vars: GetClassLessonHistoryVariables, options?: useDataConnectQueryOptions<GetClassLessonHistoryData>): UseDataConnectQueryResult<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;
