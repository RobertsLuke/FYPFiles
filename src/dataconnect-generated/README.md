# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `kasm`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetLesson*](#getlesson)
  - [*ListLessons*](#listlessons)
  - [*GetGranulesByConcepts*](#getgranulesbyconcepts)
  - [*GetStudentProfile*](#getstudentprofile)
  - [*GetStudentMastery*](#getstudentmastery)
  - [*GetSessionsForLesson*](#getsessionsforlesson)
  - [*GetSessionHistory*](#getsessionhistory)
  - [*GetInProgressSession*](#getinprogresssession)
  - [*ListCourses*](#listcourses)
  - [*ListCoursesBySubject*](#listcoursesbysubject)
  - [*GetEnrollments*](#getenrollments)
  - [*GetLiveSessionResults*](#getlivesessionresults)
  - [*GetClassLessonHistory*](#getclasslessonhistory)
- [**Mutations**](#mutations)
  - [*CreateLesson*](#createlesson)
  - [*CreateNode*](#createnode)
  - [*CreateGranule*](#creategranule)
  - [*CreateConcept*](#createconcept)
  - [*CreateGlossaryEntry*](#createglossaryentry)
  - [*CreateTeachingComponent*](#createteachingcomponent)
  - [*CreateDeckVariant*](#createdeckvariant)
  - [*UpsertStudentProfile*](#upsertstudentprofile)
  - [*SaveLearningSession*](#savelearningsession)
  - [*SaveSessionConceptEvent*](#savesessionconceptevent)
  - [*UpsertConceptMastery*](#upsertconceptmastery)
  - [*ClearInProgressSession*](#clearinprogresssession)
  - [*CreateCourse*](#createcourse)
  - [*AddCourseLesson*](#addcourselesson)
  - [*Enroll*](#enroll)
  - [*UpdateEnrollmentProgress*](#updateenrollmentprogress)
  - [*UpdateLessonProgress*](#updatelessonprogress)
  - [*CreateLiveSession*](#createlivesession)
  - [*AddLiveSessionStudent*](#addlivesessionstudent)
  - [*RecordLiveResponse*](#recordliveresponse)
  - [*EndLiveSession*](#endlivesession)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `kasm`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `kasm` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetLesson
You can execute the `GetLesson` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getLesson(vars: GetLessonVariables, options?: ExecuteQueryOptions): QueryPromise<GetLessonData, GetLessonVariables>;

interface GetLessonRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLessonVariables): QueryRef<GetLessonData, GetLessonVariables>;
}
export const getLessonRef: GetLessonRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getLesson(dc: DataConnect, vars: GetLessonVariables, options?: ExecuteQueryOptions): QueryPromise<GetLessonData, GetLessonVariables>;

interface GetLessonRef {
  ...
  (dc: DataConnect, vars: GetLessonVariables): QueryRef<GetLessonData, GetLessonVariables>;
}
export const getLessonRef: GetLessonRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getLessonRef:
```typescript
const name = getLessonRef.operationName;
console.log(name);
```

### Variables
The `GetLesson` query requires an argument of type `GetLessonVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetLessonVariables {
  lessonId: UUIDString;
}
```
### Return Type
Recall that executing the `GetLesson` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetLessonData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetLesson`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getLesson, GetLessonVariables } from '@dataconnect/generated';

// The `GetLesson` query requires an argument of type `GetLessonVariables`:
const getLessonVars: GetLessonVariables = {
  lessonId: ..., 
};

// Call the `getLesson()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getLesson(getLessonVars);
// Variables can be defined inline as well.
const { data } = await getLesson({ lessonId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getLesson(dataConnect, getLessonVars);

console.log(data.lesson);

// Or, you can use the `Promise` API.
getLesson(getLessonVars).then((response) => {
  const data = response.data;
  console.log(data.lesson);
});
```

### Using `GetLesson`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getLessonRef, GetLessonVariables } from '@dataconnect/generated';

// The `GetLesson` query requires an argument of type `GetLessonVariables`:
const getLessonVars: GetLessonVariables = {
  lessonId: ..., 
};

// Call the `getLessonRef()` function to get a reference to the query.
const ref = getLessonRef(getLessonVars);
// Variables can be defined inline as well.
const ref = getLessonRef({ lessonId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getLessonRef(dataConnect, getLessonVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.lesson);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.lesson);
});
```

## ListLessons
You can execute the `ListLessons` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listLessons(options?: ExecuteQueryOptions): QueryPromise<ListLessonsData, undefined>;

interface ListLessonsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListLessonsData, undefined>;
}
export const listLessonsRef: ListLessonsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listLessons(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListLessonsData, undefined>;

interface ListLessonsRef {
  ...
  (dc: DataConnect): QueryRef<ListLessonsData, undefined>;
}
export const listLessonsRef: ListLessonsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listLessonsRef:
```typescript
const name = listLessonsRef.operationName;
console.log(name);
```

### Variables
The `ListLessons` query has no variables.
### Return Type
Recall that executing the `ListLessons` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListLessonsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListLessons`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listLessons } from '@dataconnect/generated';


// Call the `listLessons()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listLessons();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listLessons(dataConnect);

console.log(data.lessons);

// Or, you can use the `Promise` API.
listLessons().then((response) => {
  const data = response.data;
  console.log(data.lessons);
});
```

### Using `ListLessons`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listLessonsRef } from '@dataconnect/generated';


// Call the `listLessonsRef()` function to get a reference to the query.
const ref = listLessonsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listLessonsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.lessons);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.lessons);
});
```

## GetGranulesByConcepts
You can execute the `GetGranulesByConcepts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getGranulesByConcepts(vars: GetGranulesByConceptsVariables, options?: ExecuteQueryOptions): QueryPromise<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;

interface GetGranulesByConceptsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetGranulesByConceptsVariables): QueryRef<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;
}
export const getGranulesByConceptsRef: GetGranulesByConceptsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getGranulesByConcepts(dc: DataConnect, vars: GetGranulesByConceptsVariables, options?: ExecuteQueryOptions): QueryPromise<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;

interface GetGranulesByConceptsRef {
  ...
  (dc: DataConnect, vars: GetGranulesByConceptsVariables): QueryRef<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;
}
export const getGranulesByConceptsRef: GetGranulesByConceptsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getGranulesByConceptsRef:
```typescript
const name = getGranulesByConceptsRef.operationName;
console.log(name);
```

### Variables
The `GetGranulesByConcepts` query requires an argument of type `GetGranulesByConceptsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetGranulesByConceptsVariables {
  conceptKeys: string[];
}
```
### Return Type
Recall that executing the `GetGranulesByConcepts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetGranulesByConceptsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetGranulesByConcepts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getGranulesByConcepts, GetGranulesByConceptsVariables } from '@dataconnect/generated';

// The `GetGranulesByConcepts` query requires an argument of type `GetGranulesByConceptsVariables`:
const getGranulesByConceptsVars: GetGranulesByConceptsVariables = {
  conceptKeys: ..., 
};

// Call the `getGranulesByConcepts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getGranulesByConcepts(getGranulesByConceptsVars);
// Variables can be defined inline as well.
const { data } = await getGranulesByConcepts({ conceptKeys: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getGranulesByConcepts(dataConnect, getGranulesByConceptsVars);

console.log(data.concepts);

// Or, you can use the `Promise` API.
getGranulesByConcepts(getGranulesByConceptsVars).then((response) => {
  const data = response.data;
  console.log(data.concepts);
});
```

### Using `GetGranulesByConcepts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getGranulesByConceptsRef, GetGranulesByConceptsVariables } from '@dataconnect/generated';

// The `GetGranulesByConcepts` query requires an argument of type `GetGranulesByConceptsVariables`:
const getGranulesByConceptsVars: GetGranulesByConceptsVariables = {
  conceptKeys: ..., 
};

// Call the `getGranulesByConceptsRef()` function to get a reference to the query.
const ref = getGranulesByConceptsRef(getGranulesByConceptsVars);
// Variables can be defined inline as well.
const ref = getGranulesByConceptsRef({ conceptKeys: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getGranulesByConceptsRef(dataConnect, getGranulesByConceptsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.concepts);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.concepts);
});
```

## GetStudentProfile
You can execute the `GetStudentProfile` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getStudentProfile(vars: GetStudentProfileVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudentProfileData, GetStudentProfileVariables>;

interface GetStudentProfileRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudentProfileVariables): QueryRef<GetStudentProfileData, GetStudentProfileVariables>;
}
export const getStudentProfileRef: GetStudentProfileRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStudentProfile(dc: DataConnect, vars: GetStudentProfileVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudentProfileData, GetStudentProfileVariables>;

interface GetStudentProfileRef {
  ...
  (dc: DataConnect, vars: GetStudentProfileVariables): QueryRef<GetStudentProfileData, GetStudentProfileVariables>;
}
export const getStudentProfileRef: GetStudentProfileRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStudentProfileRef:
```typescript
const name = getStudentProfileRef.operationName;
console.log(name);
```

### Variables
The `GetStudentProfile` query requires an argument of type `GetStudentProfileVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetStudentProfileVariables {
  uid: string;
}
```
### Return Type
Recall that executing the `GetStudentProfile` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStudentProfileData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetStudentProfileData {
  studentProfiles: ({
    id: UUIDString;
    uid: string;
    sessionCount: number;
    chunkingPreference?: number | null;
    analogyPreferences?: string[] | null;
  } & StudentProfile_Key)[];
}
```
### Using `GetStudentProfile`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStudentProfile, GetStudentProfileVariables } from '@dataconnect/generated';

// The `GetStudentProfile` query requires an argument of type `GetStudentProfileVariables`:
const getStudentProfileVars: GetStudentProfileVariables = {
  uid: ..., 
};

// Call the `getStudentProfile()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStudentProfile(getStudentProfileVars);
// Variables can be defined inline as well.
const { data } = await getStudentProfile({ uid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStudentProfile(dataConnect, getStudentProfileVars);

console.log(data.studentProfiles);

// Or, you can use the `Promise` API.
getStudentProfile(getStudentProfileVars).then((response) => {
  const data = response.data;
  console.log(data.studentProfiles);
});
```

### Using `GetStudentProfile`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStudentProfileRef, GetStudentProfileVariables } from '@dataconnect/generated';

// The `GetStudentProfile` query requires an argument of type `GetStudentProfileVariables`:
const getStudentProfileVars: GetStudentProfileVariables = {
  uid: ..., 
};

// Call the `getStudentProfileRef()` function to get a reference to the query.
const ref = getStudentProfileRef(getStudentProfileVars);
// Variables can be defined inline as well.
const ref = getStudentProfileRef({ uid: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStudentProfileRef(dataConnect, getStudentProfileVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.studentProfiles);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.studentProfiles);
});
```

## GetStudentMastery
You can execute the `GetStudentMastery` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getStudentMastery(vars: GetStudentMasteryVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudentMasteryData, GetStudentMasteryVariables>;

interface GetStudentMasteryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudentMasteryVariables): QueryRef<GetStudentMasteryData, GetStudentMasteryVariables>;
}
export const getStudentMasteryRef: GetStudentMasteryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStudentMastery(dc: DataConnect, vars: GetStudentMasteryVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudentMasteryData, GetStudentMasteryVariables>;

interface GetStudentMasteryRef {
  ...
  (dc: DataConnect, vars: GetStudentMasteryVariables): QueryRef<GetStudentMasteryData, GetStudentMasteryVariables>;
}
export const getStudentMasteryRef: GetStudentMasteryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStudentMasteryRef:
```typescript
const name = getStudentMasteryRef.operationName;
console.log(name);
```

### Variables
The `GetStudentMastery` query requires an argument of type `GetStudentMasteryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetStudentMasteryVariables {
  uid: string;
}
```
### Return Type
Recall that executing the `GetStudentMastery` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStudentMasteryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetStudentMastery`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStudentMastery, GetStudentMasteryVariables } from '@dataconnect/generated';

// The `GetStudentMastery` query requires an argument of type `GetStudentMasteryVariables`:
const getStudentMasteryVars: GetStudentMasteryVariables = {
  uid: ..., 
};

// Call the `getStudentMastery()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStudentMastery(getStudentMasteryVars);
// Variables can be defined inline as well.
const { data } = await getStudentMastery({ uid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStudentMastery(dataConnect, getStudentMasteryVars);

console.log(data.studentProfiles);

// Or, you can use the `Promise` API.
getStudentMastery(getStudentMasteryVars).then((response) => {
  const data = response.data;
  console.log(data.studentProfiles);
});
```

### Using `GetStudentMastery`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStudentMasteryRef, GetStudentMasteryVariables } from '@dataconnect/generated';

// The `GetStudentMastery` query requires an argument of type `GetStudentMasteryVariables`:
const getStudentMasteryVars: GetStudentMasteryVariables = {
  uid: ..., 
};

// Call the `getStudentMasteryRef()` function to get a reference to the query.
const ref = getStudentMasteryRef(getStudentMasteryVars);
// Variables can be defined inline as well.
const ref = getStudentMasteryRef({ uid: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStudentMasteryRef(dataConnect, getStudentMasteryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.studentProfiles);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.studentProfiles);
});
```

## GetSessionsForLesson
You can execute the `GetSessionsForLesson` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getSessionsForLesson(vars: GetSessionsForLessonVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionsForLessonData, GetSessionsForLessonVariables>;

interface GetSessionsForLessonRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSessionsForLessonVariables): QueryRef<GetSessionsForLessonData, GetSessionsForLessonVariables>;
}
export const getSessionsForLessonRef: GetSessionsForLessonRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSessionsForLesson(dc: DataConnect, vars: GetSessionsForLessonVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionsForLessonData, GetSessionsForLessonVariables>;

interface GetSessionsForLessonRef {
  ...
  (dc: DataConnect, vars: GetSessionsForLessonVariables): QueryRef<GetSessionsForLessonData, GetSessionsForLessonVariables>;
}
export const getSessionsForLessonRef: GetSessionsForLessonRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSessionsForLessonRef:
```typescript
const name = getSessionsForLessonRef.operationName;
console.log(name);
```

### Variables
The `GetSessionsForLesson` query requires an argument of type `GetSessionsForLessonVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetSessionsForLessonVariables {
  uid: string;
  lessonId: UUIDString;
}
```
### Return Type
Recall that executing the `GetSessionsForLesson` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSessionsForLessonData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetSessionsForLesson`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSessionsForLesson, GetSessionsForLessonVariables } from '@dataconnect/generated';

// The `GetSessionsForLesson` query requires an argument of type `GetSessionsForLessonVariables`:
const getSessionsForLessonVars: GetSessionsForLessonVariables = {
  uid: ..., 
  lessonId: ..., 
};

// Call the `getSessionsForLesson()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSessionsForLesson(getSessionsForLessonVars);
// Variables can be defined inline as well.
const { data } = await getSessionsForLesson({ uid: ..., lessonId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSessionsForLesson(dataConnect, getSessionsForLessonVars);

console.log(data.studentProfiles);

// Or, you can use the `Promise` API.
getSessionsForLesson(getSessionsForLessonVars).then((response) => {
  const data = response.data;
  console.log(data.studentProfiles);
});
```

### Using `GetSessionsForLesson`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSessionsForLessonRef, GetSessionsForLessonVariables } from '@dataconnect/generated';

// The `GetSessionsForLesson` query requires an argument of type `GetSessionsForLessonVariables`:
const getSessionsForLessonVars: GetSessionsForLessonVariables = {
  uid: ..., 
  lessonId: ..., 
};

// Call the `getSessionsForLessonRef()` function to get a reference to the query.
const ref = getSessionsForLessonRef(getSessionsForLessonVars);
// Variables can be defined inline as well.
const ref = getSessionsForLessonRef({ uid: ..., lessonId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSessionsForLessonRef(dataConnect, getSessionsForLessonVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.studentProfiles);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.studentProfiles);
});
```

## GetSessionHistory
You can execute the `GetSessionHistory` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getSessionHistory(vars: GetSessionHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionHistoryData, GetSessionHistoryVariables>;

interface GetSessionHistoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSessionHistoryVariables): QueryRef<GetSessionHistoryData, GetSessionHistoryVariables>;
}
export const getSessionHistoryRef: GetSessionHistoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSessionHistory(dc: DataConnect, vars: GetSessionHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionHistoryData, GetSessionHistoryVariables>;

interface GetSessionHistoryRef {
  ...
  (dc: DataConnect, vars: GetSessionHistoryVariables): QueryRef<GetSessionHistoryData, GetSessionHistoryVariables>;
}
export const getSessionHistoryRef: GetSessionHistoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSessionHistoryRef:
```typescript
const name = getSessionHistoryRef.operationName;
console.log(name);
```

### Variables
The `GetSessionHistory` query requires an argument of type `GetSessionHistoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetSessionHistoryVariables {
  uid: string;
}
```
### Return Type
Recall that executing the `GetSessionHistory` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSessionHistoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetSessionHistory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSessionHistory, GetSessionHistoryVariables } from '@dataconnect/generated';

// The `GetSessionHistory` query requires an argument of type `GetSessionHistoryVariables`:
const getSessionHistoryVars: GetSessionHistoryVariables = {
  uid: ..., 
};

// Call the `getSessionHistory()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSessionHistory(getSessionHistoryVars);
// Variables can be defined inline as well.
const { data } = await getSessionHistory({ uid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSessionHistory(dataConnect, getSessionHistoryVars);

console.log(data.studentProfiles);

// Or, you can use the `Promise` API.
getSessionHistory(getSessionHistoryVars).then((response) => {
  const data = response.data;
  console.log(data.studentProfiles);
});
```

### Using `GetSessionHistory`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSessionHistoryRef, GetSessionHistoryVariables } from '@dataconnect/generated';

// The `GetSessionHistory` query requires an argument of type `GetSessionHistoryVariables`:
const getSessionHistoryVars: GetSessionHistoryVariables = {
  uid: ..., 
};

// Call the `getSessionHistoryRef()` function to get a reference to the query.
const ref = getSessionHistoryRef(getSessionHistoryVars);
// Variables can be defined inline as well.
const ref = getSessionHistoryRef({ uid: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSessionHistoryRef(dataConnect, getSessionHistoryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.studentProfiles);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.studentProfiles);
});
```

## GetInProgressSession
You can execute the `GetInProgressSession` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getInProgressSession(vars: GetInProgressSessionVariables, options?: ExecuteQueryOptions): QueryPromise<GetInProgressSessionData, GetInProgressSessionVariables>;

interface GetInProgressSessionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetInProgressSessionVariables): QueryRef<GetInProgressSessionData, GetInProgressSessionVariables>;
}
export const getInProgressSessionRef: GetInProgressSessionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getInProgressSession(dc: DataConnect, vars: GetInProgressSessionVariables, options?: ExecuteQueryOptions): QueryPromise<GetInProgressSessionData, GetInProgressSessionVariables>;

interface GetInProgressSessionRef {
  ...
  (dc: DataConnect, vars: GetInProgressSessionVariables): QueryRef<GetInProgressSessionData, GetInProgressSessionVariables>;
}
export const getInProgressSessionRef: GetInProgressSessionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getInProgressSessionRef:
```typescript
const name = getInProgressSessionRef.operationName;
console.log(name);
```

### Variables
The `GetInProgressSession` query requires an argument of type `GetInProgressSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetInProgressSessionVariables {
  uid: string;
}
```
### Return Type
Recall that executing the `GetInProgressSession` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetInProgressSessionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetInProgressSession`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getInProgressSession, GetInProgressSessionVariables } from '@dataconnect/generated';

// The `GetInProgressSession` query requires an argument of type `GetInProgressSessionVariables`:
const getInProgressSessionVars: GetInProgressSessionVariables = {
  uid: ..., 
};

// Call the `getInProgressSession()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getInProgressSession(getInProgressSessionVars);
// Variables can be defined inline as well.
const { data } = await getInProgressSession({ uid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getInProgressSession(dataConnect, getInProgressSessionVars);

console.log(data.studentProfiles);

// Or, you can use the `Promise` API.
getInProgressSession(getInProgressSessionVars).then((response) => {
  const data = response.data;
  console.log(data.studentProfiles);
});
```

### Using `GetInProgressSession`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getInProgressSessionRef, GetInProgressSessionVariables } from '@dataconnect/generated';

// The `GetInProgressSession` query requires an argument of type `GetInProgressSessionVariables`:
const getInProgressSessionVars: GetInProgressSessionVariables = {
  uid: ..., 
};

// Call the `getInProgressSessionRef()` function to get a reference to the query.
const ref = getInProgressSessionRef(getInProgressSessionVars);
// Variables can be defined inline as well.
const ref = getInProgressSessionRef({ uid: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getInProgressSessionRef(dataConnect, getInProgressSessionVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.studentProfiles);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.studentProfiles);
});
```

## ListCourses
You can execute the `ListCourses` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listCourses(options?: ExecuteQueryOptions): QueryPromise<ListCoursesData, undefined>;

interface ListCoursesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCoursesData, undefined>;
}
export const listCoursesRef: ListCoursesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listCourses(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListCoursesData, undefined>;

interface ListCoursesRef {
  ...
  (dc: DataConnect): QueryRef<ListCoursesData, undefined>;
}
export const listCoursesRef: ListCoursesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listCoursesRef:
```typescript
const name = listCoursesRef.operationName;
console.log(name);
```

### Variables
The `ListCourses` query has no variables.
### Return Type
Recall that executing the `ListCourses` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListCoursesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListCourses`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listCourses } from '@dataconnect/generated';


// Call the `listCourses()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listCourses();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listCourses(dataConnect);

console.log(data.courses);

// Or, you can use the `Promise` API.
listCourses().then((response) => {
  const data = response.data;
  console.log(data.courses);
});
```

### Using `ListCourses`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listCoursesRef } from '@dataconnect/generated';


// Call the `listCoursesRef()` function to get a reference to the query.
const ref = listCoursesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listCoursesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.courses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.courses);
});
```

## ListCoursesBySubject
You can execute the `ListCoursesBySubject` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listCoursesBySubject(vars: ListCoursesBySubjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;

interface ListCoursesBySubjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListCoursesBySubjectVariables): QueryRef<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;
}
export const listCoursesBySubjectRef: ListCoursesBySubjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listCoursesBySubject(dc: DataConnect, vars: ListCoursesBySubjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;

interface ListCoursesBySubjectRef {
  ...
  (dc: DataConnect, vars: ListCoursesBySubjectVariables): QueryRef<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;
}
export const listCoursesBySubjectRef: ListCoursesBySubjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listCoursesBySubjectRef:
```typescript
const name = listCoursesBySubjectRef.operationName;
console.log(name);
```

### Variables
The `ListCoursesBySubject` query requires an argument of type `ListCoursesBySubjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListCoursesBySubjectVariables {
  subject: string;
}
```
### Return Type
Recall that executing the `ListCoursesBySubject` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListCoursesBySubjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListCoursesBySubject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listCoursesBySubject, ListCoursesBySubjectVariables } from '@dataconnect/generated';

// The `ListCoursesBySubject` query requires an argument of type `ListCoursesBySubjectVariables`:
const listCoursesBySubjectVars: ListCoursesBySubjectVariables = {
  subject: ..., 
};

// Call the `listCoursesBySubject()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listCoursesBySubject(listCoursesBySubjectVars);
// Variables can be defined inline as well.
const { data } = await listCoursesBySubject({ subject: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listCoursesBySubject(dataConnect, listCoursesBySubjectVars);

console.log(data.courses);

// Or, you can use the `Promise` API.
listCoursesBySubject(listCoursesBySubjectVars).then((response) => {
  const data = response.data;
  console.log(data.courses);
});
```

### Using `ListCoursesBySubject`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listCoursesBySubjectRef, ListCoursesBySubjectVariables } from '@dataconnect/generated';

// The `ListCoursesBySubject` query requires an argument of type `ListCoursesBySubjectVariables`:
const listCoursesBySubjectVars: ListCoursesBySubjectVariables = {
  subject: ..., 
};

// Call the `listCoursesBySubjectRef()` function to get a reference to the query.
const ref = listCoursesBySubjectRef(listCoursesBySubjectVars);
// Variables can be defined inline as well.
const ref = listCoursesBySubjectRef({ subject: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listCoursesBySubjectRef(dataConnect, listCoursesBySubjectVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.courses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.courses);
});
```

## GetEnrollments
You can execute the `GetEnrollments` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getEnrollments(vars: GetEnrollmentsVariables, options?: ExecuteQueryOptions): QueryPromise<GetEnrollmentsData, GetEnrollmentsVariables>;

interface GetEnrollmentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetEnrollmentsVariables): QueryRef<GetEnrollmentsData, GetEnrollmentsVariables>;
}
export const getEnrollmentsRef: GetEnrollmentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getEnrollments(dc: DataConnect, vars: GetEnrollmentsVariables, options?: ExecuteQueryOptions): QueryPromise<GetEnrollmentsData, GetEnrollmentsVariables>;

interface GetEnrollmentsRef {
  ...
  (dc: DataConnect, vars: GetEnrollmentsVariables): QueryRef<GetEnrollmentsData, GetEnrollmentsVariables>;
}
export const getEnrollmentsRef: GetEnrollmentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getEnrollmentsRef:
```typescript
const name = getEnrollmentsRef.operationName;
console.log(name);
```

### Variables
The `GetEnrollments` query requires an argument of type `GetEnrollmentsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetEnrollmentsVariables {
  uid: string;
}
```
### Return Type
Recall that executing the `GetEnrollments` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetEnrollmentsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetEnrollments`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getEnrollments, GetEnrollmentsVariables } from '@dataconnect/generated';

// The `GetEnrollments` query requires an argument of type `GetEnrollmentsVariables`:
const getEnrollmentsVars: GetEnrollmentsVariables = {
  uid: ..., 
};

// Call the `getEnrollments()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getEnrollments(getEnrollmentsVars);
// Variables can be defined inline as well.
const { data } = await getEnrollments({ uid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getEnrollments(dataConnect, getEnrollmentsVars);

console.log(data.enrollments);

// Or, you can use the `Promise` API.
getEnrollments(getEnrollmentsVars).then((response) => {
  const data = response.data;
  console.log(data.enrollments);
});
```

### Using `GetEnrollments`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getEnrollmentsRef, GetEnrollmentsVariables } from '@dataconnect/generated';

// The `GetEnrollments` query requires an argument of type `GetEnrollmentsVariables`:
const getEnrollmentsVars: GetEnrollmentsVariables = {
  uid: ..., 
};

// Call the `getEnrollmentsRef()` function to get a reference to the query.
const ref = getEnrollmentsRef(getEnrollmentsVars);
// Variables can be defined inline as well.
const ref = getEnrollmentsRef({ uid: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getEnrollmentsRef(dataConnect, getEnrollmentsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.enrollments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.enrollments);
});
```

## GetLiveSessionResults
You can execute the `GetLiveSessionResults` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getLiveSessionResults(vars: GetLiveSessionResultsVariables, options?: ExecuteQueryOptions): QueryPromise<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;

interface GetLiveSessionResultsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLiveSessionResultsVariables): QueryRef<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;
}
export const getLiveSessionResultsRef: GetLiveSessionResultsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getLiveSessionResults(dc: DataConnect, vars: GetLiveSessionResultsVariables, options?: ExecuteQueryOptions): QueryPromise<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;

interface GetLiveSessionResultsRef {
  ...
  (dc: DataConnect, vars: GetLiveSessionResultsVariables): QueryRef<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;
}
export const getLiveSessionResultsRef: GetLiveSessionResultsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getLiveSessionResultsRef:
```typescript
const name = getLiveSessionResultsRef.operationName;
console.log(name);
```

### Variables
The `GetLiveSessionResults` query requires an argument of type `GetLiveSessionResultsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetLiveSessionResultsVariables {
  sessionId: UUIDString;
}
```
### Return Type
Recall that executing the `GetLiveSessionResults` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetLiveSessionResultsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetLiveSessionResults`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getLiveSessionResults, GetLiveSessionResultsVariables } from '@dataconnect/generated';

// The `GetLiveSessionResults` query requires an argument of type `GetLiveSessionResultsVariables`:
const getLiveSessionResultsVars: GetLiveSessionResultsVariables = {
  sessionId: ..., 
};

// Call the `getLiveSessionResults()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getLiveSessionResults(getLiveSessionResultsVars);
// Variables can be defined inline as well.
const { data } = await getLiveSessionResults({ sessionId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getLiveSessionResults(dataConnect, getLiveSessionResultsVars);

console.log(data.liveSession);

// Or, you can use the `Promise` API.
getLiveSessionResults(getLiveSessionResultsVars).then((response) => {
  const data = response.data;
  console.log(data.liveSession);
});
```

### Using `GetLiveSessionResults`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getLiveSessionResultsRef, GetLiveSessionResultsVariables } from '@dataconnect/generated';

// The `GetLiveSessionResults` query requires an argument of type `GetLiveSessionResultsVariables`:
const getLiveSessionResultsVars: GetLiveSessionResultsVariables = {
  sessionId: ..., 
};

// Call the `getLiveSessionResultsRef()` function to get a reference to the query.
const ref = getLiveSessionResultsRef(getLiveSessionResultsVars);
// Variables can be defined inline as well.
const ref = getLiveSessionResultsRef({ sessionId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getLiveSessionResultsRef(dataConnect, getLiveSessionResultsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.liveSession);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.liveSession);
});
```

## GetClassLessonHistory
You can execute the `GetClassLessonHistory` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getClassLessonHistory(vars: GetClassLessonHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;

interface GetClassLessonHistoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClassLessonHistoryVariables): QueryRef<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;
}
export const getClassLessonHistoryRef: GetClassLessonHistoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getClassLessonHistory(dc: DataConnect, vars: GetClassLessonHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;

interface GetClassLessonHistoryRef {
  ...
  (dc: DataConnect, vars: GetClassLessonHistoryVariables): QueryRef<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;
}
export const getClassLessonHistoryRef: GetClassLessonHistoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getClassLessonHistoryRef:
```typescript
const name = getClassLessonHistoryRef.operationName;
console.log(name);
```

### Variables
The `GetClassLessonHistory` query requires an argument of type `GetClassLessonHistoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetClassLessonHistoryVariables {
  teacherUid: string;
  lessonId: UUIDString;
}
```
### Return Type
Recall that executing the `GetClassLessonHistory` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetClassLessonHistoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetClassLessonHistory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getClassLessonHistory, GetClassLessonHistoryVariables } from '@dataconnect/generated';

// The `GetClassLessonHistory` query requires an argument of type `GetClassLessonHistoryVariables`:
const getClassLessonHistoryVars: GetClassLessonHistoryVariables = {
  teacherUid: ..., 
  lessonId: ..., 
};

// Call the `getClassLessonHistory()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getClassLessonHistory(getClassLessonHistoryVars);
// Variables can be defined inline as well.
const { data } = await getClassLessonHistory({ teacherUid: ..., lessonId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getClassLessonHistory(dataConnect, getClassLessonHistoryVars);

console.log(data.liveSessions);

// Or, you can use the `Promise` API.
getClassLessonHistory(getClassLessonHistoryVars).then((response) => {
  const data = response.data;
  console.log(data.liveSessions);
});
```

### Using `GetClassLessonHistory`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getClassLessonHistoryRef, GetClassLessonHistoryVariables } from '@dataconnect/generated';

// The `GetClassLessonHistory` query requires an argument of type `GetClassLessonHistoryVariables`:
const getClassLessonHistoryVars: GetClassLessonHistoryVariables = {
  teacherUid: ..., 
  lessonId: ..., 
};

// Call the `getClassLessonHistoryRef()` function to get a reference to the query.
const ref = getClassLessonHistoryRef(getClassLessonHistoryVars);
// Variables can be defined inline as well.
const ref = getClassLessonHistoryRef({ teacherUid: ..., lessonId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getClassLessonHistoryRef(dataConnect, getClassLessonHistoryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.liveSessions);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.liveSessions);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `kasm` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateLesson
You can execute the `CreateLesson` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createLesson(vars: CreateLessonVariables): MutationPromise<CreateLessonData, CreateLessonVariables>;

interface CreateLessonRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateLessonVariables): MutationRef<CreateLessonData, CreateLessonVariables>;
}
export const createLessonRef: CreateLessonRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createLesson(dc: DataConnect, vars: CreateLessonVariables): MutationPromise<CreateLessonData, CreateLessonVariables>;

interface CreateLessonRef {
  ...
  (dc: DataConnect, vars: CreateLessonVariables): MutationRef<CreateLessonData, CreateLessonVariables>;
}
export const createLessonRef: CreateLessonRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createLessonRef:
```typescript
const name = createLessonRef.operationName;
console.log(name);
```

### Variables
The `CreateLesson` mutation requires an argument of type `CreateLessonVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `CreateLesson` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateLessonData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateLessonData {
  lesson_insert: Lesson_Key;
}
```
### Using `CreateLesson`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createLesson, CreateLessonVariables } from '@dataconnect/generated';

// The `CreateLesson` mutation requires an argument of type `CreateLessonVariables`:
const createLessonVars: CreateLessonVariables = {
  id: ..., 
  title: ..., 
  subject: ..., 
  tags: ..., 
  totalPoints: ..., 
  groundingThreshold: ..., 
  lessonType: ..., 
  status: ..., 
  createdByUid: ..., 
};

// Call the `createLesson()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createLesson(createLessonVars);
// Variables can be defined inline as well.
const { data } = await createLesson({ id: ..., title: ..., subject: ..., tags: ..., totalPoints: ..., groundingThreshold: ..., lessonType: ..., status: ..., createdByUid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createLesson(dataConnect, createLessonVars);

console.log(data.lesson_insert);

// Or, you can use the `Promise` API.
createLesson(createLessonVars).then((response) => {
  const data = response.data;
  console.log(data.lesson_insert);
});
```

### Using `CreateLesson`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createLessonRef, CreateLessonVariables } from '@dataconnect/generated';

// The `CreateLesson` mutation requires an argument of type `CreateLessonVariables`:
const createLessonVars: CreateLessonVariables = {
  id: ..., 
  title: ..., 
  subject: ..., 
  tags: ..., 
  totalPoints: ..., 
  groundingThreshold: ..., 
  lessonType: ..., 
  status: ..., 
  createdByUid: ..., 
};

// Call the `createLessonRef()` function to get a reference to the mutation.
const ref = createLessonRef(createLessonVars);
// Variables can be defined inline as well.
const ref = createLessonRef({ id: ..., title: ..., subject: ..., tags: ..., totalPoints: ..., groundingThreshold: ..., lessonType: ..., status: ..., createdByUid: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createLessonRef(dataConnect, createLessonVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.lesson_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.lesson_insert);
});
```

## CreateNode
You can execute the `CreateNode` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createNode(vars: CreateNodeVariables): MutationPromise<CreateNodeData, CreateNodeVariables>;

interface CreateNodeRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNodeVariables): MutationRef<CreateNodeData, CreateNodeVariables>;
}
export const createNodeRef: CreateNodeRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createNode(dc: DataConnect, vars: CreateNodeVariables): MutationPromise<CreateNodeData, CreateNodeVariables>;

interface CreateNodeRef {
  ...
  (dc: DataConnect, vars: CreateNodeVariables): MutationRef<CreateNodeData, CreateNodeVariables>;
}
export const createNodeRef: CreateNodeRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createNodeRef:
```typescript
const name = createNodeRef.operationName;
console.log(name);
```

### Variables
The `CreateNode` mutation requires an argument of type `CreateNodeVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateNodeVariables {
  id: UUIDString;
  lessonId: UUIDString;
  title: string;
  order: number;
}
```
### Return Type
Recall that executing the `CreateNode` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateNodeData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateNodeData {
  node_insert: Node_Key;
}
```
### Using `CreateNode`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createNode, CreateNodeVariables } from '@dataconnect/generated';

// The `CreateNode` mutation requires an argument of type `CreateNodeVariables`:
const createNodeVars: CreateNodeVariables = {
  id: ..., 
  lessonId: ..., 
  title: ..., 
  order: ..., 
};

// Call the `createNode()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createNode(createNodeVars);
// Variables can be defined inline as well.
const { data } = await createNode({ id: ..., lessonId: ..., title: ..., order: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createNode(dataConnect, createNodeVars);

console.log(data.node_insert);

// Or, you can use the `Promise` API.
createNode(createNodeVars).then((response) => {
  const data = response.data;
  console.log(data.node_insert);
});
```

### Using `CreateNode`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createNodeRef, CreateNodeVariables } from '@dataconnect/generated';

// The `CreateNode` mutation requires an argument of type `CreateNodeVariables`:
const createNodeVars: CreateNodeVariables = {
  id: ..., 
  lessonId: ..., 
  title: ..., 
  order: ..., 
};

// Call the `createNodeRef()` function to get a reference to the mutation.
const ref = createNodeRef(createNodeVars);
// Variables can be defined inline as well.
const ref = createNodeRef({ id: ..., lessonId: ..., title: ..., order: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createNodeRef(dataConnect, createNodeVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.node_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.node_insert);
});
```

## CreateGranule
You can execute the `CreateGranule` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createGranule(vars: CreateGranuleVariables): MutationPromise<CreateGranuleData, CreateGranuleVariables>;

interface CreateGranuleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGranuleVariables): MutationRef<CreateGranuleData, CreateGranuleVariables>;
}
export const createGranuleRef: CreateGranuleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createGranule(dc: DataConnect, vars: CreateGranuleVariables): MutationPromise<CreateGranuleData, CreateGranuleVariables>;

interface CreateGranuleRef {
  ...
  (dc: DataConnect, vars: CreateGranuleVariables): MutationRef<CreateGranuleData, CreateGranuleVariables>;
}
export const createGranuleRef: CreateGranuleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createGranuleRef:
```typescript
const name = createGranuleRef.operationName;
console.log(name);
```

### Variables
The `CreateGranule` mutation requires an argument of type `CreateGranuleVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `CreateGranule` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateGranuleData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateGranuleData {
  granule_insert: Granule_Key;
}
```
### Using `CreateGranule`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createGranule, CreateGranuleVariables } from '@dataconnect/generated';

// The `CreateGranule` mutation requires an argument of type `CreateGranuleVariables`:
const createGranuleVars: CreateGranuleVariables = {
  id: ..., 
  nodeId: ..., 
  lessonId: ..., 
  order: ..., 
  points: ..., 
  teach: ..., 
  verifyQuestion: ..., 
  verifyAccept: ..., 
  verifyPassThreshold: ..., // optional
};

// Call the `createGranule()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createGranule(createGranuleVars);
// Variables can be defined inline as well.
const { data } = await createGranule({ id: ..., nodeId: ..., lessonId: ..., order: ..., points: ..., teach: ..., verifyQuestion: ..., verifyAccept: ..., verifyPassThreshold: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createGranule(dataConnect, createGranuleVars);

console.log(data.granule_insert);

// Or, you can use the `Promise` API.
createGranule(createGranuleVars).then((response) => {
  const data = response.data;
  console.log(data.granule_insert);
});
```

### Using `CreateGranule`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createGranuleRef, CreateGranuleVariables } from '@dataconnect/generated';

// The `CreateGranule` mutation requires an argument of type `CreateGranuleVariables`:
const createGranuleVars: CreateGranuleVariables = {
  id: ..., 
  nodeId: ..., 
  lessonId: ..., 
  order: ..., 
  points: ..., 
  teach: ..., 
  verifyQuestion: ..., 
  verifyAccept: ..., 
  verifyPassThreshold: ..., // optional
};

// Call the `createGranuleRef()` function to get a reference to the mutation.
const ref = createGranuleRef(createGranuleVars);
// Variables can be defined inline as well.
const ref = createGranuleRef({ id: ..., nodeId: ..., lessonId: ..., order: ..., points: ..., teach: ..., verifyQuestion: ..., verifyAccept: ..., verifyPassThreshold: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createGranuleRef(dataConnect, createGranuleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.granule_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.granule_insert);
});
```

## CreateConcept
You can execute the `CreateConcept` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createConcept(vars: CreateConceptVariables): MutationPromise<CreateConceptData, CreateConceptVariables>;

interface CreateConceptRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateConceptVariables): MutationRef<CreateConceptData, CreateConceptVariables>;
}
export const createConceptRef: CreateConceptRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createConcept(dc: DataConnect, vars: CreateConceptVariables): MutationPromise<CreateConceptData, CreateConceptVariables>;

interface CreateConceptRef {
  ...
  (dc: DataConnect, vars: CreateConceptVariables): MutationRef<CreateConceptData, CreateConceptVariables>;
}
export const createConceptRef: CreateConceptRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createConceptRef:
```typescript
const name = createConceptRef.operationName;
console.log(name);
```

### Variables
The `CreateConcept` mutation requires an argument of type `CreateConceptVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateConceptVariables {
  granuleId: UUIDString;
  conceptKey: string;
  detail: string;
}
```
### Return Type
Recall that executing the `CreateConcept` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateConceptData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateConceptData {
  concept_insert: Concept_Key;
}
```
### Using `CreateConcept`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createConcept, CreateConceptVariables } from '@dataconnect/generated';

// The `CreateConcept` mutation requires an argument of type `CreateConceptVariables`:
const createConceptVars: CreateConceptVariables = {
  granuleId: ..., 
  conceptKey: ..., 
  detail: ..., 
};

// Call the `createConcept()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createConcept(createConceptVars);
// Variables can be defined inline as well.
const { data } = await createConcept({ granuleId: ..., conceptKey: ..., detail: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createConcept(dataConnect, createConceptVars);

console.log(data.concept_insert);

// Or, you can use the `Promise` API.
createConcept(createConceptVars).then((response) => {
  const data = response.data;
  console.log(data.concept_insert);
});
```

### Using `CreateConcept`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createConceptRef, CreateConceptVariables } from '@dataconnect/generated';

// The `CreateConcept` mutation requires an argument of type `CreateConceptVariables`:
const createConceptVars: CreateConceptVariables = {
  granuleId: ..., 
  conceptKey: ..., 
  detail: ..., 
};

// Call the `createConceptRef()` function to get a reference to the mutation.
const ref = createConceptRef(createConceptVars);
// Variables can be defined inline as well.
const ref = createConceptRef({ granuleId: ..., conceptKey: ..., detail: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createConceptRef(dataConnect, createConceptVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.concept_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.concept_insert);
});
```

## CreateGlossaryEntry
You can execute the `CreateGlossaryEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createGlossaryEntry(vars: CreateGlossaryEntryVariables): MutationPromise<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;

interface CreateGlossaryEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGlossaryEntryVariables): MutationRef<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;
}
export const createGlossaryEntryRef: CreateGlossaryEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createGlossaryEntry(dc: DataConnect, vars: CreateGlossaryEntryVariables): MutationPromise<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;

interface CreateGlossaryEntryRef {
  ...
  (dc: DataConnect, vars: CreateGlossaryEntryVariables): MutationRef<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;
}
export const createGlossaryEntryRef: CreateGlossaryEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createGlossaryEntryRef:
```typescript
const name = createGlossaryEntryRef.operationName;
console.log(name);
```

### Variables
The `CreateGlossaryEntry` mutation requires an argument of type `CreateGlossaryEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateGlossaryEntryVariables {
  lessonId: UUIDString;
  term: string;
  aliases?: string[] | null;
  definition: string;
}
```
### Return Type
Recall that executing the `CreateGlossaryEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateGlossaryEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateGlossaryEntryData {
  glossaryEntry_insert: GlossaryEntry_Key;
}
```
### Using `CreateGlossaryEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createGlossaryEntry, CreateGlossaryEntryVariables } from '@dataconnect/generated';

// The `CreateGlossaryEntry` mutation requires an argument of type `CreateGlossaryEntryVariables`:
const createGlossaryEntryVars: CreateGlossaryEntryVariables = {
  lessonId: ..., 
  term: ..., 
  aliases: ..., // optional
  definition: ..., 
};

// Call the `createGlossaryEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createGlossaryEntry(createGlossaryEntryVars);
// Variables can be defined inline as well.
const { data } = await createGlossaryEntry({ lessonId: ..., term: ..., aliases: ..., definition: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createGlossaryEntry(dataConnect, createGlossaryEntryVars);

console.log(data.glossaryEntry_insert);

// Or, you can use the `Promise` API.
createGlossaryEntry(createGlossaryEntryVars).then((response) => {
  const data = response.data;
  console.log(data.glossaryEntry_insert);
});
```

### Using `CreateGlossaryEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createGlossaryEntryRef, CreateGlossaryEntryVariables } from '@dataconnect/generated';

// The `CreateGlossaryEntry` mutation requires an argument of type `CreateGlossaryEntryVariables`:
const createGlossaryEntryVars: CreateGlossaryEntryVariables = {
  lessonId: ..., 
  term: ..., 
  aliases: ..., // optional
  definition: ..., 
};

// Call the `createGlossaryEntryRef()` function to get a reference to the mutation.
const ref = createGlossaryEntryRef(createGlossaryEntryVars);
// Variables can be defined inline as well.
const ref = createGlossaryEntryRef({ lessonId: ..., term: ..., aliases: ..., definition: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createGlossaryEntryRef(dataConnect, createGlossaryEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.glossaryEntry_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.glossaryEntry_insert);
});
```

## CreateTeachingComponent
You can execute the `CreateTeachingComponent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTeachingComponent(vars: CreateTeachingComponentVariables): MutationPromise<CreateTeachingComponentData, CreateTeachingComponentVariables>;

interface CreateTeachingComponentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTeachingComponentVariables): MutationRef<CreateTeachingComponentData, CreateTeachingComponentVariables>;
}
export const createTeachingComponentRef: CreateTeachingComponentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTeachingComponent(dc: DataConnect, vars: CreateTeachingComponentVariables): MutationPromise<CreateTeachingComponentData, CreateTeachingComponentVariables>;

interface CreateTeachingComponentRef {
  ...
  (dc: DataConnect, vars: CreateTeachingComponentVariables): MutationRef<CreateTeachingComponentData, CreateTeachingComponentVariables>;
}
export const createTeachingComponentRef: CreateTeachingComponentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTeachingComponentRef:
```typescript
const name = createTeachingComponentRef.operationName;
console.log(name);
```

### Variables
The `CreateTeachingComponent` mutation requires an argument of type `CreateTeachingComponentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTeachingComponentVariables {
  granuleId: UUIDString;
  type: string;
  description?: string | null;
  props: string;
}
```
### Return Type
Recall that executing the `CreateTeachingComponent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTeachingComponentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTeachingComponentData {
  teachingComponent_insert: TeachingComponent_Key;
}
```
### Using `CreateTeachingComponent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTeachingComponent, CreateTeachingComponentVariables } from '@dataconnect/generated';

// The `CreateTeachingComponent` mutation requires an argument of type `CreateTeachingComponentVariables`:
const createTeachingComponentVars: CreateTeachingComponentVariables = {
  granuleId: ..., 
  type: ..., 
  description: ..., // optional
  props: ..., 
};

// Call the `createTeachingComponent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTeachingComponent(createTeachingComponentVars);
// Variables can be defined inline as well.
const { data } = await createTeachingComponent({ granuleId: ..., type: ..., description: ..., props: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTeachingComponent(dataConnect, createTeachingComponentVars);

console.log(data.teachingComponent_insert);

// Or, you can use the `Promise` API.
createTeachingComponent(createTeachingComponentVars).then((response) => {
  const data = response.data;
  console.log(data.teachingComponent_insert);
});
```

### Using `CreateTeachingComponent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTeachingComponentRef, CreateTeachingComponentVariables } from '@dataconnect/generated';

// The `CreateTeachingComponent` mutation requires an argument of type `CreateTeachingComponentVariables`:
const createTeachingComponentVars: CreateTeachingComponentVariables = {
  granuleId: ..., 
  type: ..., 
  description: ..., // optional
  props: ..., 
};

// Call the `createTeachingComponentRef()` function to get a reference to the mutation.
const ref = createTeachingComponentRef(createTeachingComponentVars);
// Variables can be defined inline as well.
const ref = createTeachingComponentRef({ granuleId: ..., type: ..., description: ..., props: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTeachingComponentRef(dataConnect, createTeachingComponentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teachingComponent_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teachingComponent_insert);
});
```

## CreateDeckVariant
You can execute the `CreateDeckVariant` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createDeckVariant(vars: CreateDeckVariantVariables): MutationPromise<CreateDeckVariantData, CreateDeckVariantVariables>;

interface CreateDeckVariantRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateDeckVariantVariables): MutationRef<CreateDeckVariantData, CreateDeckVariantVariables>;
}
export const createDeckVariantRef: CreateDeckVariantRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createDeckVariant(dc: DataConnect, vars: CreateDeckVariantVariables): MutationPromise<CreateDeckVariantData, CreateDeckVariantVariables>;

interface CreateDeckVariantRef {
  ...
  (dc: DataConnect, vars: CreateDeckVariantVariables): MutationRef<CreateDeckVariantData, CreateDeckVariantVariables>;
}
export const createDeckVariantRef: CreateDeckVariantRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createDeckVariantRef:
```typescript
const name = createDeckVariantRef.operationName;
console.log(name);
```

### Variables
The `CreateDeckVariant` mutation requires an argument of type `CreateDeckVariantVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `CreateDeckVariant` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateDeckVariantData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateDeckVariantData {
  deckVariant_insert: DeckVariant_Key;
}
```
### Using `CreateDeckVariant`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createDeckVariant, CreateDeckVariantVariables } from '@dataconnect/generated';

// The `CreateDeckVariant` mutation requires an argument of type `CreateDeckVariantVariables`:
const createDeckVariantVars: CreateDeckVariantVariables = {
  granuleId: ..., 
  type: ..., 
  conceptKeys: ..., 
  question: ..., // optional
  answer: ..., // optional
  sentence: ..., // optional
  hint: ..., // optional
  options: ..., // optional
  pairs: ..., // optional
};

// Call the `createDeckVariant()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createDeckVariant(createDeckVariantVars);
// Variables can be defined inline as well.
const { data } = await createDeckVariant({ granuleId: ..., type: ..., conceptKeys: ..., question: ..., answer: ..., sentence: ..., hint: ..., options: ..., pairs: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createDeckVariant(dataConnect, createDeckVariantVars);

console.log(data.deckVariant_insert);

// Or, you can use the `Promise` API.
createDeckVariant(createDeckVariantVars).then((response) => {
  const data = response.data;
  console.log(data.deckVariant_insert);
});
```

### Using `CreateDeckVariant`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createDeckVariantRef, CreateDeckVariantVariables } from '@dataconnect/generated';

// The `CreateDeckVariant` mutation requires an argument of type `CreateDeckVariantVariables`:
const createDeckVariantVars: CreateDeckVariantVariables = {
  granuleId: ..., 
  type: ..., 
  conceptKeys: ..., 
  question: ..., // optional
  answer: ..., // optional
  sentence: ..., // optional
  hint: ..., // optional
  options: ..., // optional
  pairs: ..., // optional
};

// Call the `createDeckVariantRef()` function to get a reference to the mutation.
const ref = createDeckVariantRef(createDeckVariantVars);
// Variables can be defined inline as well.
const ref = createDeckVariantRef({ granuleId: ..., type: ..., conceptKeys: ..., question: ..., answer: ..., sentence: ..., hint: ..., options: ..., pairs: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createDeckVariantRef(dataConnect, createDeckVariantVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.deckVariant_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.deckVariant_insert);
});
```

## UpsertStudentProfile
You can execute the `UpsertStudentProfile` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
upsertStudentProfile(vars: UpsertStudentProfileVariables): MutationPromise<UpsertStudentProfileData, UpsertStudentProfileVariables>;

interface UpsertStudentProfileRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpsertStudentProfileVariables): MutationRef<UpsertStudentProfileData, UpsertStudentProfileVariables>;
}
export const upsertStudentProfileRef: UpsertStudentProfileRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
upsertStudentProfile(dc: DataConnect, vars: UpsertStudentProfileVariables): MutationPromise<UpsertStudentProfileData, UpsertStudentProfileVariables>;

interface UpsertStudentProfileRef {
  ...
  (dc: DataConnect, vars: UpsertStudentProfileVariables): MutationRef<UpsertStudentProfileData, UpsertStudentProfileVariables>;
}
export const upsertStudentProfileRef: UpsertStudentProfileRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the upsertStudentProfileRef:
```typescript
const name = upsertStudentProfileRef.operationName;
console.log(name);
```

### Variables
The `UpsertStudentProfile` mutation requires an argument of type `UpsertStudentProfileVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpsertStudentProfileVariables {
  id: UUIDString;
  uid: string;
  sessionCount: number;
  chunkingPreference?: number | null;
  analogyPreferences?: string[] | null;
}
```
### Return Type
Recall that executing the `UpsertStudentProfile` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpsertStudentProfileData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpsertStudentProfileData {
  studentProfile_upsert: StudentProfile_Key;
}
```
### Using `UpsertStudentProfile`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, upsertStudentProfile, UpsertStudentProfileVariables } from '@dataconnect/generated';

// The `UpsertStudentProfile` mutation requires an argument of type `UpsertStudentProfileVariables`:
const upsertStudentProfileVars: UpsertStudentProfileVariables = {
  id: ..., 
  uid: ..., 
  sessionCount: ..., 
  chunkingPreference: ..., // optional
  analogyPreferences: ..., // optional
};

// Call the `upsertStudentProfile()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await upsertStudentProfile(upsertStudentProfileVars);
// Variables can be defined inline as well.
const { data } = await upsertStudentProfile({ id: ..., uid: ..., sessionCount: ..., chunkingPreference: ..., analogyPreferences: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await upsertStudentProfile(dataConnect, upsertStudentProfileVars);

console.log(data.studentProfile_upsert);

// Or, you can use the `Promise` API.
upsertStudentProfile(upsertStudentProfileVars).then((response) => {
  const data = response.data;
  console.log(data.studentProfile_upsert);
});
```

### Using `UpsertStudentProfile`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, upsertStudentProfileRef, UpsertStudentProfileVariables } from '@dataconnect/generated';

// The `UpsertStudentProfile` mutation requires an argument of type `UpsertStudentProfileVariables`:
const upsertStudentProfileVars: UpsertStudentProfileVariables = {
  id: ..., 
  uid: ..., 
  sessionCount: ..., 
  chunkingPreference: ..., // optional
  analogyPreferences: ..., // optional
};

// Call the `upsertStudentProfileRef()` function to get a reference to the mutation.
const ref = upsertStudentProfileRef(upsertStudentProfileVars);
// Variables can be defined inline as well.
const ref = upsertStudentProfileRef({ id: ..., uid: ..., sessionCount: ..., chunkingPreference: ..., analogyPreferences: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = upsertStudentProfileRef(dataConnect, upsertStudentProfileVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.studentProfile_upsert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.studentProfile_upsert);
});
```

## SaveLearningSession
You can execute the `SaveLearningSession` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
saveLearningSession(vars: SaveLearningSessionVariables): MutationPromise<SaveLearningSessionData, SaveLearningSessionVariables>;

interface SaveLearningSessionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SaveLearningSessionVariables): MutationRef<SaveLearningSessionData, SaveLearningSessionVariables>;
}
export const saveLearningSessionRef: SaveLearningSessionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
saveLearningSession(dc: DataConnect, vars: SaveLearningSessionVariables): MutationPromise<SaveLearningSessionData, SaveLearningSessionVariables>;

interface SaveLearningSessionRef {
  ...
  (dc: DataConnect, vars: SaveLearningSessionVariables): MutationRef<SaveLearningSessionData, SaveLearningSessionVariables>;
}
export const saveLearningSessionRef: SaveLearningSessionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the saveLearningSessionRef:
```typescript
const name = saveLearningSessionRef.operationName;
console.log(name);
```

### Variables
The `SaveLearningSession` mutation requires an argument of type `SaveLearningSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `SaveLearningSession` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SaveLearningSessionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface SaveLearningSessionData {
  learningSession_upsert: LearningSession_Key;
}
```
### Using `SaveLearningSession`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, saveLearningSession, SaveLearningSessionVariables } from '@dataconnect/generated';

// The `SaveLearningSession` mutation requires an argument of type `SaveLearningSessionVariables`:
const saveLearningSessionVars: SaveLearningSessionVariables = {
  id: ..., 
  studentId: ..., 
  lessonId: ..., 
  startedAt: ..., 
  endedAt: ..., // optional
  totalAttempts: ..., 
  totalResponseTimeMs: ..., 
  averageResponseTimeMs: ..., 
  lastNodeIndex: ..., 
  lastGranuleIndex: ..., 
  lastState: ..., 
  isInProgress: ..., 
  languageSignalCounts: ..., 
};

// Call the `saveLearningSession()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await saveLearningSession(saveLearningSessionVars);
// Variables can be defined inline as well.
const { data } = await saveLearningSession({ id: ..., studentId: ..., lessonId: ..., startedAt: ..., endedAt: ..., totalAttempts: ..., totalResponseTimeMs: ..., averageResponseTimeMs: ..., lastNodeIndex: ..., lastGranuleIndex: ..., lastState: ..., isInProgress: ..., languageSignalCounts: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await saveLearningSession(dataConnect, saveLearningSessionVars);

console.log(data.learningSession_upsert);

// Or, you can use the `Promise` API.
saveLearningSession(saveLearningSessionVars).then((response) => {
  const data = response.data;
  console.log(data.learningSession_upsert);
});
```

### Using `SaveLearningSession`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, saveLearningSessionRef, SaveLearningSessionVariables } from '@dataconnect/generated';

// The `SaveLearningSession` mutation requires an argument of type `SaveLearningSessionVariables`:
const saveLearningSessionVars: SaveLearningSessionVariables = {
  id: ..., 
  studentId: ..., 
  lessonId: ..., 
  startedAt: ..., 
  endedAt: ..., // optional
  totalAttempts: ..., 
  totalResponseTimeMs: ..., 
  averageResponseTimeMs: ..., 
  lastNodeIndex: ..., 
  lastGranuleIndex: ..., 
  lastState: ..., 
  isInProgress: ..., 
  languageSignalCounts: ..., 
};

// Call the `saveLearningSessionRef()` function to get a reference to the mutation.
const ref = saveLearningSessionRef(saveLearningSessionVars);
// Variables can be defined inline as well.
const ref = saveLearningSessionRef({ id: ..., studentId: ..., lessonId: ..., startedAt: ..., endedAt: ..., totalAttempts: ..., totalResponseTimeMs: ..., averageResponseTimeMs: ..., lastNodeIndex: ..., lastGranuleIndex: ..., lastState: ..., isInProgress: ..., languageSignalCounts: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = saveLearningSessionRef(dataConnect, saveLearningSessionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.learningSession_upsert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.learningSession_upsert);
});
```

## SaveSessionConceptEvent
You can execute the `SaveSessionConceptEvent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
saveSessionConceptEvent(vars: SaveSessionConceptEventVariables): MutationPromise<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;

interface SaveSessionConceptEventRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SaveSessionConceptEventVariables): MutationRef<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;
}
export const saveSessionConceptEventRef: SaveSessionConceptEventRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
saveSessionConceptEvent(dc: DataConnect, vars: SaveSessionConceptEventVariables): MutationPromise<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;

interface SaveSessionConceptEventRef {
  ...
  (dc: DataConnect, vars: SaveSessionConceptEventVariables): MutationRef<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;
}
export const saveSessionConceptEventRef: SaveSessionConceptEventRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the saveSessionConceptEventRef:
```typescript
const name = saveSessionConceptEventRef.operationName;
console.log(name);
```

### Variables
The `SaveSessionConceptEvent` mutation requires an argument of type `SaveSessionConceptEventVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface SaveSessionConceptEventVariables {
  sessionId: UUIDString;
  conceptKey: string;
  granuleId: string;
  earnedAt: TimestampString;
  attemptNumber: number;
}
```
### Return Type
Recall that executing the `SaveSessionConceptEvent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SaveSessionConceptEventData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface SaveSessionConceptEventData {
  sessionConceptEvent_insert: SessionConceptEvent_Key;
}
```
### Using `SaveSessionConceptEvent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, saveSessionConceptEvent, SaveSessionConceptEventVariables } from '@dataconnect/generated';

// The `SaveSessionConceptEvent` mutation requires an argument of type `SaveSessionConceptEventVariables`:
const saveSessionConceptEventVars: SaveSessionConceptEventVariables = {
  sessionId: ..., 
  conceptKey: ..., 
  granuleId: ..., 
  earnedAt: ..., 
  attemptNumber: ..., 
};

// Call the `saveSessionConceptEvent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await saveSessionConceptEvent(saveSessionConceptEventVars);
// Variables can be defined inline as well.
const { data } = await saveSessionConceptEvent({ sessionId: ..., conceptKey: ..., granuleId: ..., earnedAt: ..., attemptNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await saveSessionConceptEvent(dataConnect, saveSessionConceptEventVars);

console.log(data.sessionConceptEvent_insert);

// Or, you can use the `Promise` API.
saveSessionConceptEvent(saveSessionConceptEventVars).then((response) => {
  const data = response.data;
  console.log(data.sessionConceptEvent_insert);
});
```

### Using `SaveSessionConceptEvent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, saveSessionConceptEventRef, SaveSessionConceptEventVariables } from '@dataconnect/generated';

// The `SaveSessionConceptEvent` mutation requires an argument of type `SaveSessionConceptEventVariables`:
const saveSessionConceptEventVars: SaveSessionConceptEventVariables = {
  sessionId: ..., 
  conceptKey: ..., 
  granuleId: ..., 
  earnedAt: ..., 
  attemptNumber: ..., 
};

// Call the `saveSessionConceptEventRef()` function to get a reference to the mutation.
const ref = saveSessionConceptEventRef(saveSessionConceptEventVars);
// Variables can be defined inline as well.
const ref = saveSessionConceptEventRef({ sessionId: ..., conceptKey: ..., granuleId: ..., earnedAt: ..., attemptNumber: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = saveSessionConceptEventRef(dataConnect, saveSessionConceptEventVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.sessionConceptEvent_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.sessionConceptEvent_insert);
});
```

## UpsertConceptMastery
You can execute the `UpsertConceptMastery` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
upsertConceptMastery(vars: UpsertConceptMasteryVariables): MutationPromise<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;

interface UpsertConceptMasteryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpsertConceptMasteryVariables): MutationRef<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;
}
export const upsertConceptMasteryRef: UpsertConceptMasteryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
upsertConceptMastery(dc: DataConnect, vars: UpsertConceptMasteryVariables): MutationPromise<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;

interface UpsertConceptMasteryRef {
  ...
  (dc: DataConnect, vars: UpsertConceptMasteryVariables): MutationRef<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;
}
export const upsertConceptMasteryRef: UpsertConceptMasteryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the upsertConceptMasteryRef:
```typescript
const name = upsertConceptMasteryRef.operationName;
console.log(name);
```

### Variables
The `UpsertConceptMastery` mutation requires an argument of type `UpsertConceptMasteryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpsertConceptMasteryVariables {
  id: UUIDString;
  studentId: UUIDString;
  conceptKey: string;
  proven: boolean;
  attempts: number;
  lastSeen: TimestampString;
}
```
### Return Type
Recall that executing the `UpsertConceptMastery` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpsertConceptMasteryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpsertConceptMasteryData {
  conceptMastery_upsert: ConceptMastery_Key;
}
```
### Using `UpsertConceptMastery`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, upsertConceptMastery, UpsertConceptMasteryVariables } from '@dataconnect/generated';

// The `UpsertConceptMastery` mutation requires an argument of type `UpsertConceptMasteryVariables`:
const upsertConceptMasteryVars: UpsertConceptMasteryVariables = {
  id: ..., 
  studentId: ..., 
  conceptKey: ..., 
  proven: ..., 
  attempts: ..., 
  lastSeen: ..., 
};

// Call the `upsertConceptMastery()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await upsertConceptMastery(upsertConceptMasteryVars);
// Variables can be defined inline as well.
const { data } = await upsertConceptMastery({ id: ..., studentId: ..., conceptKey: ..., proven: ..., attempts: ..., lastSeen: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await upsertConceptMastery(dataConnect, upsertConceptMasteryVars);

console.log(data.conceptMastery_upsert);

// Or, you can use the `Promise` API.
upsertConceptMastery(upsertConceptMasteryVars).then((response) => {
  const data = response.data;
  console.log(data.conceptMastery_upsert);
});
```

### Using `UpsertConceptMastery`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, upsertConceptMasteryRef, UpsertConceptMasteryVariables } from '@dataconnect/generated';

// The `UpsertConceptMastery` mutation requires an argument of type `UpsertConceptMasteryVariables`:
const upsertConceptMasteryVars: UpsertConceptMasteryVariables = {
  id: ..., 
  studentId: ..., 
  conceptKey: ..., 
  proven: ..., 
  attempts: ..., 
  lastSeen: ..., 
};

// Call the `upsertConceptMasteryRef()` function to get a reference to the mutation.
const ref = upsertConceptMasteryRef(upsertConceptMasteryVars);
// Variables can be defined inline as well.
const ref = upsertConceptMasteryRef({ id: ..., studentId: ..., conceptKey: ..., proven: ..., attempts: ..., lastSeen: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = upsertConceptMasteryRef(dataConnect, upsertConceptMasteryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.conceptMastery_upsert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.conceptMastery_upsert);
});
```

## ClearInProgressSession
You can execute the `ClearInProgressSession` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
clearInProgressSession(vars: ClearInProgressSessionVariables): MutationPromise<ClearInProgressSessionData, ClearInProgressSessionVariables>;

interface ClearInProgressSessionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ClearInProgressSessionVariables): MutationRef<ClearInProgressSessionData, ClearInProgressSessionVariables>;
}
export const clearInProgressSessionRef: ClearInProgressSessionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
clearInProgressSession(dc: DataConnect, vars: ClearInProgressSessionVariables): MutationPromise<ClearInProgressSessionData, ClearInProgressSessionVariables>;

interface ClearInProgressSessionRef {
  ...
  (dc: DataConnect, vars: ClearInProgressSessionVariables): MutationRef<ClearInProgressSessionData, ClearInProgressSessionVariables>;
}
export const clearInProgressSessionRef: ClearInProgressSessionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the clearInProgressSessionRef:
```typescript
const name = clearInProgressSessionRef.operationName;
console.log(name);
```

### Variables
The `ClearInProgressSession` mutation requires an argument of type `ClearInProgressSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ClearInProgressSessionVariables {
  sessionId: UUIDString;
}
```
### Return Type
Recall that executing the `ClearInProgressSession` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ClearInProgressSessionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ClearInProgressSessionData {
  learningSession_update?: LearningSession_Key | null;
}
```
### Using `ClearInProgressSession`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, clearInProgressSession, ClearInProgressSessionVariables } from '@dataconnect/generated';

// The `ClearInProgressSession` mutation requires an argument of type `ClearInProgressSessionVariables`:
const clearInProgressSessionVars: ClearInProgressSessionVariables = {
  sessionId: ..., 
};

// Call the `clearInProgressSession()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await clearInProgressSession(clearInProgressSessionVars);
// Variables can be defined inline as well.
const { data } = await clearInProgressSession({ sessionId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await clearInProgressSession(dataConnect, clearInProgressSessionVars);

console.log(data.learningSession_update);

// Or, you can use the `Promise` API.
clearInProgressSession(clearInProgressSessionVars).then((response) => {
  const data = response.data;
  console.log(data.learningSession_update);
});
```

### Using `ClearInProgressSession`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, clearInProgressSessionRef, ClearInProgressSessionVariables } from '@dataconnect/generated';

// The `ClearInProgressSession` mutation requires an argument of type `ClearInProgressSessionVariables`:
const clearInProgressSessionVars: ClearInProgressSessionVariables = {
  sessionId: ..., 
};

// Call the `clearInProgressSessionRef()` function to get a reference to the mutation.
const ref = clearInProgressSessionRef(clearInProgressSessionVars);
// Variables can be defined inline as well.
const ref = clearInProgressSessionRef({ sessionId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = clearInProgressSessionRef(dataConnect, clearInProgressSessionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.learningSession_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.learningSession_update);
});
```

## CreateCourse
You can execute the `CreateCourse` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createCourse(vars: CreateCourseVariables): MutationPromise<CreateCourseData, CreateCourseVariables>;

interface CreateCourseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateCourseVariables): MutationRef<CreateCourseData, CreateCourseVariables>;
}
export const createCourseRef: CreateCourseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createCourse(dc: DataConnect, vars: CreateCourseVariables): MutationPromise<CreateCourseData, CreateCourseVariables>;

interface CreateCourseRef {
  ...
  (dc: DataConnect, vars: CreateCourseVariables): MutationRef<CreateCourseData, CreateCourseVariables>;
}
export const createCourseRef: CreateCourseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createCourseRef:
```typescript
const name = createCourseRef.operationName;
console.log(name);
```

### Variables
The `CreateCourse` mutation requires an argument of type `CreateCourseVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `CreateCourse` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateCourseData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateCourseData {
  course_insert: Course_Key;
}
```
### Using `CreateCourse`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createCourse, CreateCourseVariables } from '@dataconnect/generated';

// The `CreateCourse` mutation requires an argument of type `CreateCourseVariables`:
const createCourseVars: CreateCourseVariables = {
  id: ..., 
  title: ..., 
  subject: ..., 
  level: ..., 
  yearGroup: ..., // optional
  curriculum: ..., // optional
  institutionId: ..., // optional
  color: ..., 
  icon: ..., 
  teacher: ..., 
  createdByUid: ..., 
};

// Call the `createCourse()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createCourse(createCourseVars);
// Variables can be defined inline as well.
const { data } = await createCourse({ id: ..., title: ..., subject: ..., level: ..., yearGroup: ..., curriculum: ..., institutionId: ..., color: ..., icon: ..., teacher: ..., createdByUid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createCourse(dataConnect, createCourseVars);

console.log(data.course_insert);

// Or, you can use the `Promise` API.
createCourse(createCourseVars).then((response) => {
  const data = response.data;
  console.log(data.course_insert);
});
```

### Using `CreateCourse`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createCourseRef, CreateCourseVariables } from '@dataconnect/generated';

// The `CreateCourse` mutation requires an argument of type `CreateCourseVariables`:
const createCourseVars: CreateCourseVariables = {
  id: ..., 
  title: ..., 
  subject: ..., 
  level: ..., 
  yearGroup: ..., // optional
  curriculum: ..., // optional
  institutionId: ..., // optional
  color: ..., 
  icon: ..., 
  teacher: ..., 
  createdByUid: ..., 
};

// Call the `createCourseRef()` function to get a reference to the mutation.
const ref = createCourseRef(createCourseVars);
// Variables can be defined inline as well.
const ref = createCourseRef({ id: ..., title: ..., subject: ..., level: ..., yearGroup: ..., curriculum: ..., institutionId: ..., color: ..., icon: ..., teacher: ..., createdByUid: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createCourseRef(dataConnect, createCourseVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.course_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.course_insert);
});
```

## AddCourseLesson
You can execute the `AddCourseLesson` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addCourseLesson(vars: AddCourseLessonVariables): MutationPromise<AddCourseLessonData, AddCourseLessonVariables>;

interface AddCourseLessonRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddCourseLessonVariables): MutationRef<AddCourseLessonData, AddCourseLessonVariables>;
}
export const addCourseLessonRef: AddCourseLessonRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addCourseLesson(dc: DataConnect, vars: AddCourseLessonVariables): MutationPromise<AddCourseLessonData, AddCourseLessonVariables>;

interface AddCourseLessonRef {
  ...
  (dc: DataConnect, vars: AddCourseLessonVariables): MutationRef<AddCourseLessonData, AddCourseLessonVariables>;
}
export const addCourseLessonRef: AddCourseLessonRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addCourseLessonRef:
```typescript
const name = addCourseLessonRef.operationName;
console.log(name);
```

### Variables
The `AddCourseLesson` mutation requires an argument of type `AddCourseLessonVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddCourseLessonVariables {
  courseId: UUIDString;
  lessonId: UUIDString;
  order: number;
  displayName?: string | null;
}
```
### Return Type
Recall that executing the `AddCourseLesson` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddCourseLessonData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddCourseLessonData {
  courseLesson_insert: CourseLesson_Key;
}
```
### Using `AddCourseLesson`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addCourseLesson, AddCourseLessonVariables } from '@dataconnect/generated';

// The `AddCourseLesson` mutation requires an argument of type `AddCourseLessonVariables`:
const addCourseLessonVars: AddCourseLessonVariables = {
  courseId: ..., 
  lessonId: ..., 
  order: ..., 
  displayName: ..., // optional
};

// Call the `addCourseLesson()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addCourseLesson(addCourseLessonVars);
// Variables can be defined inline as well.
const { data } = await addCourseLesson({ courseId: ..., lessonId: ..., order: ..., displayName: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addCourseLesson(dataConnect, addCourseLessonVars);

console.log(data.courseLesson_insert);

// Or, you can use the `Promise` API.
addCourseLesson(addCourseLessonVars).then((response) => {
  const data = response.data;
  console.log(data.courseLesson_insert);
});
```

### Using `AddCourseLesson`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addCourseLessonRef, AddCourseLessonVariables } from '@dataconnect/generated';

// The `AddCourseLesson` mutation requires an argument of type `AddCourseLessonVariables`:
const addCourseLessonVars: AddCourseLessonVariables = {
  courseId: ..., 
  lessonId: ..., 
  order: ..., 
  displayName: ..., // optional
};

// Call the `addCourseLessonRef()` function to get a reference to the mutation.
const ref = addCourseLessonRef(addCourseLessonVars);
// Variables can be defined inline as well.
const ref = addCourseLessonRef({ courseId: ..., lessonId: ..., order: ..., displayName: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addCourseLessonRef(dataConnect, addCourseLessonVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.courseLesson_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.courseLesson_insert);
});
```

## Enroll
You can execute the `Enroll` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
enroll(vars: EnrollVariables): MutationPromise<EnrollData, EnrollVariables>;

interface EnrollRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: EnrollVariables): MutationRef<EnrollData, EnrollVariables>;
}
export const enrollRef: EnrollRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
enroll(dc: DataConnect, vars: EnrollVariables): MutationPromise<EnrollData, EnrollVariables>;

interface EnrollRef {
  ...
  (dc: DataConnect, vars: EnrollVariables): MutationRef<EnrollData, EnrollVariables>;
}
export const enrollRef: EnrollRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the enrollRef:
```typescript
const name = enrollRef.operationName;
console.log(name);
```

### Variables
The `Enroll` mutation requires an argument of type `EnrollVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface EnrollVariables {
  uid: string;
  courseId: UUIDString;
}
```
### Return Type
Recall that executing the `Enroll` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `EnrollData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface EnrollData {
  enrollment_insert: Enrollment_Key;
}
```
### Using `Enroll`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, enroll, EnrollVariables } from '@dataconnect/generated';

// The `Enroll` mutation requires an argument of type `EnrollVariables`:
const enrollVars: EnrollVariables = {
  uid: ..., 
  courseId: ..., 
};

// Call the `enroll()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await enroll(enrollVars);
// Variables can be defined inline as well.
const { data } = await enroll({ uid: ..., courseId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await enroll(dataConnect, enrollVars);

console.log(data.enrollment_insert);

// Or, you can use the `Promise` API.
enroll(enrollVars).then((response) => {
  const data = response.data;
  console.log(data.enrollment_insert);
});
```

### Using `Enroll`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, enrollRef, EnrollVariables } from '@dataconnect/generated';

// The `Enroll` mutation requires an argument of type `EnrollVariables`:
const enrollVars: EnrollVariables = {
  uid: ..., 
  courseId: ..., 
};

// Call the `enrollRef()` function to get a reference to the mutation.
const ref = enrollRef(enrollVars);
// Variables can be defined inline as well.
const ref = enrollRef({ uid: ..., courseId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = enrollRef(dataConnect, enrollVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.enrollment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.enrollment_insert);
});
```

## UpdateEnrollmentProgress
You can execute the `UpdateEnrollmentProgress` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateEnrollmentProgress(vars: UpdateEnrollmentProgressVariables): MutationPromise<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;

interface UpdateEnrollmentProgressRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateEnrollmentProgressVariables): MutationRef<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;
}
export const updateEnrollmentProgressRef: UpdateEnrollmentProgressRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateEnrollmentProgress(dc: DataConnect, vars: UpdateEnrollmentProgressVariables): MutationPromise<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;

interface UpdateEnrollmentProgressRef {
  ...
  (dc: DataConnect, vars: UpdateEnrollmentProgressVariables): MutationRef<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;
}
export const updateEnrollmentProgressRef: UpdateEnrollmentProgressRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateEnrollmentProgressRef:
```typescript
const name = updateEnrollmentProgressRef.operationName;
console.log(name);
```

### Variables
The `UpdateEnrollmentProgress` mutation requires an argument of type `UpdateEnrollmentProgressVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateEnrollmentProgressVariables {
  enrollmentId: UUIDString;
  pctComplete: number;
  currentLessonOrder: number;
}
```
### Return Type
Recall that executing the `UpdateEnrollmentProgress` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateEnrollmentProgressData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateEnrollmentProgressData {
  enrollment_update?: Enrollment_Key | null;
}
```
### Using `UpdateEnrollmentProgress`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateEnrollmentProgress, UpdateEnrollmentProgressVariables } from '@dataconnect/generated';

// The `UpdateEnrollmentProgress` mutation requires an argument of type `UpdateEnrollmentProgressVariables`:
const updateEnrollmentProgressVars: UpdateEnrollmentProgressVariables = {
  enrollmentId: ..., 
  pctComplete: ..., 
  currentLessonOrder: ..., 
};

// Call the `updateEnrollmentProgress()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateEnrollmentProgress(updateEnrollmentProgressVars);
// Variables can be defined inline as well.
const { data } = await updateEnrollmentProgress({ enrollmentId: ..., pctComplete: ..., currentLessonOrder: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateEnrollmentProgress(dataConnect, updateEnrollmentProgressVars);

console.log(data.enrollment_update);

// Or, you can use the `Promise` API.
updateEnrollmentProgress(updateEnrollmentProgressVars).then((response) => {
  const data = response.data;
  console.log(data.enrollment_update);
});
```

### Using `UpdateEnrollmentProgress`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateEnrollmentProgressRef, UpdateEnrollmentProgressVariables } from '@dataconnect/generated';

// The `UpdateEnrollmentProgress` mutation requires an argument of type `UpdateEnrollmentProgressVariables`:
const updateEnrollmentProgressVars: UpdateEnrollmentProgressVariables = {
  enrollmentId: ..., 
  pctComplete: ..., 
  currentLessonOrder: ..., 
};

// Call the `updateEnrollmentProgressRef()` function to get a reference to the mutation.
const ref = updateEnrollmentProgressRef(updateEnrollmentProgressVars);
// Variables can be defined inline as well.
const ref = updateEnrollmentProgressRef({ enrollmentId: ..., pctComplete: ..., currentLessonOrder: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateEnrollmentProgressRef(dataConnect, updateEnrollmentProgressVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.enrollment_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.enrollment_update);
});
```

## UpdateLessonProgress
You can execute the `UpdateLessonProgress` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateLessonProgress(vars: UpdateLessonProgressVariables): MutationPromise<UpdateLessonProgressData, UpdateLessonProgressVariables>;

interface UpdateLessonProgressRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateLessonProgressVariables): MutationRef<UpdateLessonProgressData, UpdateLessonProgressVariables>;
}
export const updateLessonProgressRef: UpdateLessonProgressRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateLessonProgress(dc: DataConnect, vars: UpdateLessonProgressVariables): MutationPromise<UpdateLessonProgressData, UpdateLessonProgressVariables>;

interface UpdateLessonProgressRef {
  ...
  (dc: DataConnect, vars: UpdateLessonProgressVariables): MutationRef<UpdateLessonProgressData, UpdateLessonProgressVariables>;
}
export const updateLessonProgressRef: UpdateLessonProgressRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateLessonProgressRef:
```typescript
const name = updateLessonProgressRef.operationName;
console.log(name);
```

### Variables
The `UpdateLessonProgress` mutation requires an argument of type `UpdateLessonProgressVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateLessonProgressVariables {
  id: UUIDString;
  enrollmentId: UUIDString;
  lessonId: UUIDString;
  status: string;
  pct: number;
}
```
### Return Type
Recall that executing the `UpdateLessonProgress` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateLessonProgressData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateLessonProgressData {
  lessonProgress_upsert: LessonProgress_Key;
}
```
### Using `UpdateLessonProgress`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateLessonProgress, UpdateLessonProgressVariables } from '@dataconnect/generated';

// The `UpdateLessonProgress` mutation requires an argument of type `UpdateLessonProgressVariables`:
const updateLessonProgressVars: UpdateLessonProgressVariables = {
  id: ..., 
  enrollmentId: ..., 
  lessonId: ..., 
  status: ..., 
  pct: ..., 
};

// Call the `updateLessonProgress()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateLessonProgress(updateLessonProgressVars);
// Variables can be defined inline as well.
const { data } = await updateLessonProgress({ id: ..., enrollmentId: ..., lessonId: ..., status: ..., pct: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateLessonProgress(dataConnect, updateLessonProgressVars);

console.log(data.lessonProgress_upsert);

// Or, you can use the `Promise` API.
updateLessonProgress(updateLessonProgressVars).then((response) => {
  const data = response.data;
  console.log(data.lessonProgress_upsert);
});
```

### Using `UpdateLessonProgress`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateLessonProgressRef, UpdateLessonProgressVariables } from '@dataconnect/generated';

// The `UpdateLessonProgress` mutation requires an argument of type `UpdateLessonProgressVariables`:
const updateLessonProgressVars: UpdateLessonProgressVariables = {
  id: ..., 
  enrollmentId: ..., 
  lessonId: ..., 
  status: ..., 
  pct: ..., 
};

// Call the `updateLessonProgressRef()` function to get a reference to the mutation.
const ref = updateLessonProgressRef(updateLessonProgressVars);
// Variables can be defined inline as well.
const ref = updateLessonProgressRef({ id: ..., enrollmentId: ..., lessonId: ..., status: ..., pct: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateLessonProgressRef(dataConnect, updateLessonProgressVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.lessonProgress_upsert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.lessonProgress_upsert);
});
```

## CreateLiveSession
You can execute the `CreateLiveSession` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createLiveSession(vars: CreateLiveSessionVariables): MutationPromise<CreateLiveSessionData, CreateLiveSessionVariables>;

interface CreateLiveSessionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateLiveSessionVariables): MutationRef<CreateLiveSessionData, CreateLiveSessionVariables>;
}
export const createLiveSessionRef: CreateLiveSessionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createLiveSession(dc: DataConnect, vars: CreateLiveSessionVariables): MutationPromise<CreateLiveSessionData, CreateLiveSessionVariables>;

interface CreateLiveSessionRef {
  ...
  (dc: DataConnect, vars: CreateLiveSessionVariables): MutationRef<CreateLiveSessionData, CreateLiveSessionVariables>;
}
export const createLiveSessionRef: CreateLiveSessionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createLiveSessionRef:
```typescript
const name = createLiveSessionRef.operationName;
console.log(name);
```

### Variables
The `CreateLiveSession` mutation requires an argument of type `CreateLiveSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateLiveSessionVariables {
  teacherUid: string;
  lessonId: UUIDString;
  sessionCode: string;
  cardCount: number;
}
```
### Return Type
Recall that executing the `CreateLiveSession` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateLiveSessionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateLiveSessionData {
  liveSession_insert: LiveSession_Key;
}
```
### Using `CreateLiveSession`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createLiveSession, CreateLiveSessionVariables } from '@dataconnect/generated';

// The `CreateLiveSession` mutation requires an argument of type `CreateLiveSessionVariables`:
const createLiveSessionVars: CreateLiveSessionVariables = {
  teacherUid: ..., 
  lessonId: ..., 
  sessionCode: ..., 
  cardCount: ..., 
};

// Call the `createLiveSession()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createLiveSession(createLiveSessionVars);
// Variables can be defined inline as well.
const { data } = await createLiveSession({ teacherUid: ..., lessonId: ..., sessionCode: ..., cardCount: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createLiveSession(dataConnect, createLiveSessionVars);

console.log(data.liveSession_insert);

// Or, you can use the `Promise` API.
createLiveSession(createLiveSessionVars).then((response) => {
  const data = response.data;
  console.log(data.liveSession_insert);
});
```

### Using `CreateLiveSession`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createLiveSessionRef, CreateLiveSessionVariables } from '@dataconnect/generated';

// The `CreateLiveSession` mutation requires an argument of type `CreateLiveSessionVariables`:
const createLiveSessionVars: CreateLiveSessionVariables = {
  teacherUid: ..., 
  lessonId: ..., 
  sessionCode: ..., 
  cardCount: ..., 
};

// Call the `createLiveSessionRef()` function to get a reference to the mutation.
const ref = createLiveSessionRef(createLiveSessionVars);
// Variables can be defined inline as well.
const ref = createLiveSessionRef({ teacherUid: ..., lessonId: ..., sessionCode: ..., cardCount: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createLiveSessionRef(dataConnect, createLiveSessionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.liveSession_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.liveSession_insert);
});
```

## AddLiveSessionStudent
You can execute the `AddLiveSessionStudent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addLiveSessionStudent(vars: AddLiveSessionStudentVariables): MutationPromise<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;

interface AddLiveSessionStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddLiveSessionStudentVariables): MutationRef<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;
}
export const addLiveSessionStudentRef: AddLiveSessionStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addLiveSessionStudent(dc: DataConnect, vars: AddLiveSessionStudentVariables): MutationPromise<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;

interface AddLiveSessionStudentRef {
  ...
  (dc: DataConnect, vars: AddLiveSessionStudentVariables): MutationRef<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;
}
export const addLiveSessionStudentRef: AddLiveSessionStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addLiveSessionStudentRef:
```typescript
const name = addLiveSessionStudentRef.operationName;
console.log(name);
```

### Variables
The `AddLiveSessionStudent` mutation requires an argument of type `AddLiveSessionStudentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddLiveSessionStudentVariables {
  sessionId: UUIDString;
  studentUid?: string | null;
  studentName: string;
}
```
### Return Type
Recall that executing the `AddLiveSessionStudent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddLiveSessionStudentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddLiveSessionStudentData {
  liveSessionStudent_insert: LiveSessionStudent_Key;
}
```
### Using `AddLiveSessionStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addLiveSessionStudent, AddLiveSessionStudentVariables } from '@dataconnect/generated';

// The `AddLiveSessionStudent` mutation requires an argument of type `AddLiveSessionStudentVariables`:
const addLiveSessionStudentVars: AddLiveSessionStudentVariables = {
  sessionId: ..., 
  studentUid: ..., // optional
  studentName: ..., 
};

// Call the `addLiveSessionStudent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addLiveSessionStudent(addLiveSessionStudentVars);
// Variables can be defined inline as well.
const { data } = await addLiveSessionStudent({ sessionId: ..., studentUid: ..., studentName: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addLiveSessionStudent(dataConnect, addLiveSessionStudentVars);

console.log(data.liveSessionStudent_insert);

// Or, you can use the `Promise` API.
addLiveSessionStudent(addLiveSessionStudentVars).then((response) => {
  const data = response.data;
  console.log(data.liveSessionStudent_insert);
});
```

### Using `AddLiveSessionStudent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addLiveSessionStudentRef, AddLiveSessionStudentVariables } from '@dataconnect/generated';

// The `AddLiveSessionStudent` mutation requires an argument of type `AddLiveSessionStudentVariables`:
const addLiveSessionStudentVars: AddLiveSessionStudentVariables = {
  sessionId: ..., 
  studentUid: ..., // optional
  studentName: ..., 
};

// Call the `addLiveSessionStudentRef()` function to get a reference to the mutation.
const ref = addLiveSessionStudentRef(addLiveSessionStudentVars);
// Variables can be defined inline as well.
const ref = addLiveSessionStudentRef({ sessionId: ..., studentUid: ..., studentName: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addLiveSessionStudentRef(dataConnect, addLiveSessionStudentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.liveSessionStudent_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.liveSessionStudent_insert);
});
```

## RecordLiveResponse
You can execute the `RecordLiveResponse` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
recordLiveResponse(vars: RecordLiveResponseVariables): MutationPromise<RecordLiveResponseData, RecordLiveResponseVariables>;

interface RecordLiveResponseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordLiveResponseVariables): MutationRef<RecordLiveResponseData, RecordLiveResponseVariables>;
}
export const recordLiveResponseRef: RecordLiveResponseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
recordLiveResponse(dc: DataConnect, vars: RecordLiveResponseVariables): MutationPromise<RecordLiveResponseData, RecordLiveResponseVariables>;

interface RecordLiveResponseRef {
  ...
  (dc: DataConnect, vars: RecordLiveResponseVariables): MutationRef<RecordLiveResponseData, RecordLiveResponseVariables>;
}
export const recordLiveResponseRef: RecordLiveResponseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the recordLiveResponseRef:
```typescript
const name = recordLiveResponseRef.operationName;
console.log(name);
```

### Variables
The `RecordLiveResponse` mutation requires an argument of type `RecordLiveResponseVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `RecordLiveResponse` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RecordLiveResponseData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RecordLiveResponseData {
  liveSessionResponse_insert: LiveSessionResponse_Key;
}
```
### Using `RecordLiveResponse`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, recordLiveResponse, RecordLiveResponseVariables } from '@dataconnect/generated';

// The `RecordLiveResponse` mutation requires an argument of type `RecordLiveResponseVariables`:
const recordLiveResponseVars: RecordLiveResponseVariables = {
  sessionId: ..., 
  studentId: ..., 
  cardIndex: ..., 
  granuleId: ..., // optional
  conceptKeys: ..., // optional
  responseType: ..., // optional
  rating: ..., // optional
  responseTimeMs: ..., // optional
};

// Call the `recordLiveResponse()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await recordLiveResponse(recordLiveResponseVars);
// Variables can be defined inline as well.
const { data } = await recordLiveResponse({ sessionId: ..., studentId: ..., cardIndex: ..., granuleId: ..., conceptKeys: ..., responseType: ..., rating: ..., responseTimeMs: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await recordLiveResponse(dataConnect, recordLiveResponseVars);

console.log(data.liveSessionResponse_insert);

// Or, you can use the `Promise` API.
recordLiveResponse(recordLiveResponseVars).then((response) => {
  const data = response.data;
  console.log(data.liveSessionResponse_insert);
});
```

### Using `RecordLiveResponse`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, recordLiveResponseRef, RecordLiveResponseVariables } from '@dataconnect/generated';

// The `RecordLiveResponse` mutation requires an argument of type `RecordLiveResponseVariables`:
const recordLiveResponseVars: RecordLiveResponseVariables = {
  sessionId: ..., 
  studentId: ..., 
  cardIndex: ..., 
  granuleId: ..., // optional
  conceptKeys: ..., // optional
  responseType: ..., // optional
  rating: ..., // optional
  responseTimeMs: ..., // optional
};

// Call the `recordLiveResponseRef()` function to get a reference to the mutation.
const ref = recordLiveResponseRef(recordLiveResponseVars);
// Variables can be defined inline as well.
const ref = recordLiveResponseRef({ sessionId: ..., studentId: ..., cardIndex: ..., granuleId: ..., conceptKeys: ..., responseType: ..., rating: ..., responseTimeMs: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = recordLiveResponseRef(dataConnect, recordLiveResponseVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.liveSessionResponse_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.liveSessionResponse_insert);
});
```

## EndLiveSession
You can execute the `EndLiveSession` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
endLiveSession(vars: EndLiveSessionVariables): MutationPromise<EndLiveSessionData, EndLiveSessionVariables>;

interface EndLiveSessionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: EndLiveSessionVariables): MutationRef<EndLiveSessionData, EndLiveSessionVariables>;
}
export const endLiveSessionRef: EndLiveSessionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
endLiveSession(dc: DataConnect, vars: EndLiveSessionVariables): MutationPromise<EndLiveSessionData, EndLiveSessionVariables>;

interface EndLiveSessionRef {
  ...
  (dc: DataConnect, vars: EndLiveSessionVariables): MutationRef<EndLiveSessionData, EndLiveSessionVariables>;
}
export const endLiveSessionRef: EndLiveSessionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the endLiveSessionRef:
```typescript
const name = endLiveSessionRef.operationName;
console.log(name);
```

### Variables
The `EndLiveSession` mutation requires an argument of type `EndLiveSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface EndLiveSessionVariables {
  sessionId: UUIDString;
  endedAt: TimestampString;
}
```
### Return Type
Recall that executing the `EndLiveSession` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `EndLiveSessionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface EndLiveSessionData {
  liveSession_update?: LiveSession_Key | null;
}
```
### Using `EndLiveSession`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, endLiveSession, EndLiveSessionVariables } from '@dataconnect/generated';

// The `EndLiveSession` mutation requires an argument of type `EndLiveSessionVariables`:
const endLiveSessionVars: EndLiveSessionVariables = {
  sessionId: ..., 
  endedAt: ..., 
};

// Call the `endLiveSession()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await endLiveSession(endLiveSessionVars);
// Variables can be defined inline as well.
const { data } = await endLiveSession({ sessionId: ..., endedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await endLiveSession(dataConnect, endLiveSessionVars);

console.log(data.liveSession_update);

// Or, you can use the `Promise` API.
endLiveSession(endLiveSessionVars).then((response) => {
  const data = response.data;
  console.log(data.liveSession_update);
});
```

### Using `EndLiveSession`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, endLiveSessionRef, EndLiveSessionVariables } from '@dataconnect/generated';

// The `EndLiveSession` mutation requires an argument of type `EndLiveSessionVariables`:
const endLiveSessionVars: EndLiveSessionVariables = {
  sessionId: ..., 
  endedAt: ..., 
};

// Call the `endLiveSessionRef()` function to get a reference to the mutation.
const ref = endLiveSessionRef(endLiveSessionVars);
// Variables can be defined inline as well.
const ref = endLiveSessionRef({ sessionId: ..., endedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = endLiveSessionRef(dataConnect, endLiveSessionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.liveSession_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.liveSession_update);
});
```

