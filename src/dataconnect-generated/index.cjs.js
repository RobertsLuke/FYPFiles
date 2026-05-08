const { queryRef, executeQuery, validateArgsWithOptions, mutationRef, executeMutation, validateArgs, makeMemoryCacheProvider } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'kasm',
  service: 'kasm',
  location: 'us-west2'
};
exports.connectorConfig = connectorConfig;
const dataConnectSettings = {
  cacheSettings: {
    cacheProvider: makeMemoryCacheProvider()
  }
};
exports.dataConnectSettings = dataConnectSettings;

const createLessonRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateLesson', inputVars);
}
createLessonRef.operationName = 'CreateLesson';
exports.createLessonRef = createLessonRef;

exports.createLesson = function createLesson(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createLessonRef(dcInstance, inputVars));
}
;

const createNodeRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNode', inputVars);
}
createNodeRef.operationName = 'CreateNode';
exports.createNodeRef = createNodeRef;

exports.createNode = function createNode(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createNodeRef(dcInstance, inputVars));
}
;

const createGranuleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateGranule', inputVars);
}
createGranuleRef.operationName = 'CreateGranule';
exports.createGranuleRef = createGranuleRef;

exports.createGranule = function createGranule(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createGranuleRef(dcInstance, inputVars));
}
;

const createConceptRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateConcept', inputVars);
}
createConceptRef.operationName = 'CreateConcept';
exports.createConceptRef = createConceptRef;

exports.createConcept = function createConcept(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createConceptRef(dcInstance, inputVars));
}
;

const createGlossaryEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateGlossaryEntry', inputVars);
}
createGlossaryEntryRef.operationName = 'CreateGlossaryEntry';
exports.createGlossaryEntryRef = createGlossaryEntryRef;

exports.createGlossaryEntry = function createGlossaryEntry(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createGlossaryEntryRef(dcInstance, inputVars));
}
;

const createTeachingComponentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateTeachingComponent', inputVars);
}
createTeachingComponentRef.operationName = 'CreateTeachingComponent';
exports.createTeachingComponentRef = createTeachingComponentRef;

exports.createTeachingComponent = function createTeachingComponent(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createTeachingComponentRef(dcInstance, inputVars));
}
;

const createDeckVariantRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateDeckVariant', inputVars);
}
createDeckVariantRef.operationName = 'CreateDeckVariant';
exports.createDeckVariantRef = createDeckVariantRef;

exports.createDeckVariant = function createDeckVariant(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createDeckVariantRef(dcInstance, inputVars));
}
;

const upsertStudentProfileRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpsertStudentProfile', inputVars);
}
upsertStudentProfileRef.operationName = 'UpsertStudentProfile';
exports.upsertStudentProfileRef = upsertStudentProfileRef;

exports.upsertStudentProfile = function upsertStudentProfile(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(upsertStudentProfileRef(dcInstance, inputVars));
}
;

const saveLearningSessionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'SaveLearningSession', inputVars);
}
saveLearningSessionRef.operationName = 'SaveLearningSession';
exports.saveLearningSessionRef = saveLearningSessionRef;

exports.saveLearningSession = function saveLearningSession(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(saveLearningSessionRef(dcInstance, inputVars));
}
;

const saveSessionConceptEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'SaveSessionConceptEvent', inputVars);
}
saveSessionConceptEventRef.operationName = 'SaveSessionConceptEvent';
exports.saveSessionConceptEventRef = saveSessionConceptEventRef;

exports.saveSessionConceptEvent = function saveSessionConceptEvent(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(saveSessionConceptEventRef(dcInstance, inputVars));
}
;

const upsertConceptMasteryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpsertConceptMastery', inputVars);
}
upsertConceptMasteryRef.operationName = 'UpsertConceptMastery';
exports.upsertConceptMasteryRef = upsertConceptMasteryRef;

exports.upsertConceptMastery = function upsertConceptMastery(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(upsertConceptMasteryRef(dcInstance, inputVars));
}
;

const clearInProgressSessionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'ClearInProgressSession', inputVars);
}
clearInProgressSessionRef.operationName = 'ClearInProgressSession';
exports.clearInProgressSessionRef = clearInProgressSessionRef;

exports.clearInProgressSession = function clearInProgressSession(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(clearInProgressSessionRef(dcInstance, inputVars));
}
;

const createCourseRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateCourse', inputVars);
}
createCourseRef.operationName = 'CreateCourse';
exports.createCourseRef = createCourseRef;

exports.createCourse = function createCourse(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createCourseRef(dcInstance, inputVars));
}
;

const addCourseLessonRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddCourseLesson', inputVars);
}
addCourseLessonRef.operationName = 'AddCourseLesson';
exports.addCourseLessonRef = addCourseLessonRef;

exports.addCourseLesson = function addCourseLesson(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(addCourseLessonRef(dcInstance, inputVars));
}
;

const enrollRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'Enroll', inputVars);
}
enrollRef.operationName = 'Enroll';
exports.enrollRef = enrollRef;

exports.enroll = function enroll(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(enrollRef(dcInstance, inputVars));
}
;

const updateEnrollmentProgressRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateEnrollmentProgress', inputVars);
}
updateEnrollmentProgressRef.operationName = 'UpdateEnrollmentProgress';
exports.updateEnrollmentProgressRef = updateEnrollmentProgressRef;

exports.updateEnrollmentProgress = function updateEnrollmentProgress(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateEnrollmentProgressRef(dcInstance, inputVars));
}
;

const updateLessonProgressRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateLessonProgress', inputVars);
}
updateLessonProgressRef.operationName = 'UpdateLessonProgress';
exports.updateLessonProgressRef = updateLessonProgressRef;

exports.updateLessonProgress = function updateLessonProgress(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateLessonProgressRef(dcInstance, inputVars));
}
;

const createLiveSessionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateLiveSession', inputVars);
}
createLiveSessionRef.operationName = 'CreateLiveSession';
exports.createLiveSessionRef = createLiveSessionRef;

exports.createLiveSession = function createLiveSession(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createLiveSessionRef(dcInstance, inputVars));
}
;

const addLiveSessionStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddLiveSessionStudent', inputVars);
}
addLiveSessionStudentRef.operationName = 'AddLiveSessionStudent';
exports.addLiveSessionStudentRef = addLiveSessionStudentRef;

exports.addLiveSessionStudent = function addLiveSessionStudent(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(addLiveSessionStudentRef(dcInstance, inputVars));
}
;

const recordLiveResponseRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordLiveResponse', inputVars);
}
recordLiveResponseRef.operationName = 'RecordLiveResponse';
exports.recordLiveResponseRef = recordLiveResponseRef;

exports.recordLiveResponse = function recordLiveResponse(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(recordLiveResponseRef(dcInstance, inputVars));
}
;

const endLiveSessionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'EndLiveSession', inputVars);
}
endLiveSessionRef.operationName = 'EndLiveSession';
exports.endLiveSessionRef = endLiveSessionRef;

exports.endLiveSession = function endLiveSession(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(endLiveSessionRef(dcInstance, inputVars));
}
;

const getLessonRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetLesson', inputVars);
}
getLessonRef.operationName = 'GetLesson';
exports.getLessonRef = getLessonRef;

exports.getLesson = function getLesson(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getLessonRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const listLessonsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListLessons');
}
listLessonsRef.operationName = 'ListLessons';
exports.listLessonsRef = listLessonsRef;

exports.listLessons = function listLessons(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listLessonsRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getGranulesByConceptsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetGranulesByConcepts', inputVars);
}
getGranulesByConceptsRef.operationName = 'GetGranulesByConcepts';
exports.getGranulesByConceptsRef = getGranulesByConceptsRef;

exports.getGranulesByConcepts = function getGranulesByConcepts(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getGranulesByConceptsRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getStudentProfileRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentProfile', inputVars);
}
getStudentProfileRef.operationName = 'GetStudentProfile';
exports.getStudentProfileRef = getStudentProfileRef;

exports.getStudentProfile = function getStudentProfile(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getStudentProfileRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getStudentMasteryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentMastery', inputVars);
}
getStudentMasteryRef.operationName = 'GetStudentMastery';
exports.getStudentMasteryRef = getStudentMasteryRef;

exports.getStudentMastery = function getStudentMastery(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getStudentMasteryRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getSessionsForLessonRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetSessionsForLesson', inputVars);
}
getSessionsForLessonRef.operationName = 'GetSessionsForLesson';
exports.getSessionsForLessonRef = getSessionsForLessonRef;

exports.getSessionsForLesson = function getSessionsForLesson(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getSessionsForLessonRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getSessionHistoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetSessionHistory', inputVars);
}
getSessionHistoryRef.operationName = 'GetSessionHistory';
exports.getSessionHistoryRef = getSessionHistoryRef;

exports.getSessionHistory = function getSessionHistory(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getSessionHistoryRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getInProgressSessionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetInProgressSession', inputVars);
}
getInProgressSessionRef.operationName = 'GetInProgressSession';
exports.getInProgressSessionRef = getInProgressSessionRef;

exports.getInProgressSession = function getInProgressSession(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getInProgressSessionRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const listCoursesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListCourses');
}
listCoursesRef.operationName = 'ListCourses';
exports.listCoursesRef = listCoursesRef;

exports.listCourses = function listCourses(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listCoursesRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const listCoursesBySubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListCoursesBySubject', inputVars);
}
listCoursesBySubjectRef.operationName = 'ListCoursesBySubject';
exports.listCoursesBySubjectRef = listCoursesBySubjectRef;

exports.listCoursesBySubject = function listCoursesBySubject(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listCoursesBySubjectRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getEnrollmentsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetEnrollments', inputVars);
}
getEnrollmentsRef.operationName = 'GetEnrollments';
exports.getEnrollmentsRef = getEnrollmentsRef;

exports.getEnrollments = function getEnrollments(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getEnrollmentsRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getLiveSessionResultsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetLiveSessionResults', inputVars);
}
getLiveSessionResultsRef.operationName = 'GetLiveSessionResults';
exports.getLiveSessionResultsRef = getLiveSessionResultsRef;

exports.getLiveSessionResults = function getLiveSessionResults(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getLiveSessionResultsRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getClassLessonHistoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClassLessonHistory', inputVars);
}
getClassLessonHistoryRef.operationName = 'GetClassLessonHistory';
exports.getClassLessonHistoryRef = getClassLessonHistoryRef;

exports.getClassLessonHistory = function getClassLessonHistory(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getClassLessonHistoryRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;
