# Generated React README
This README will guide you through the process of using the generated React SDK package for the connector `kasm`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `JavaScript README`, you can find it at [`dataconnect-generated/README.md`](../README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

You can use this generated SDK by importing from the package `@dataconnect/generated/react` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#react).

# Table of Contents
- [**Overview**](#generated-react-readme)
- [**TanStack Query Firebase & TanStack React Query**](#tanstack-query-firebase-tanstack-react-query)
  - [*Package Installation*](#installing-tanstack-query-firebase-and-tanstack-react-query-packages)
  - [*Configuring TanStack Query*](#configuring-tanstack-query)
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

# TanStack Query Firebase & TanStack React Query
This SDK provides [React](https://react.dev/) hooks generated specific to your application, for the operations found in the connector `kasm`. These hooks are generated using [TanStack Query Firebase](https://react-query-firebase.invertase.dev/) by our partners at Invertase, a library built on top of [TanStack React Query v5](https://tanstack.com/query/v5/docs/framework/react/overview).

***You do not need to be familiar with Tanstack Query or Tanstack Query Firebase to use this SDK.*** However, you may find it useful to learn more about them, as they will empower you as a user of this Generated React SDK.

## Installing TanStack Query Firebase and TanStack React Query Packages
In order to use the React generated SDK, you must install the `TanStack React Query` and `TanStack Query Firebase` packages.
```bash
npm i --save @tanstack/react-query @tanstack-query-firebase/react
```
```bash
npm i --save firebase@latest # Note: React has a peer dependency on ^11.3.0
```

You can also follow the installation instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#tanstack-install), or the [TanStack Query Firebase documentation](https://react-query-firebase.invertase.dev/react) and [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/installation).

## Configuring TanStack Query
In order to use the React generated SDK in your application, you must wrap your application's component tree in a `QueryClientProvider` component from TanStack React Query. None of your generated React SDK hooks will work without this provider.

```javascript
import { QueryClientProvider } from '@tanstack/react-query';

// Create a TanStack Query client instance
const queryClient = new QueryClient()

function App() {
  return (
    // Provide the client to your App
    <QueryClientProvider client={queryClient}>
      <MyApplication />
    </QueryClientProvider>
  )
}
```

To learn more about `QueryClientProvider`, see the [TanStack React Query documentation](https://tanstack.com/query/latest/docs/framework/react/quick-start) and the [TanStack Query Firebase documentation](https://invertase.docs.page/tanstack-query-firebase/react#usage).

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `kasm`.

You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#emulator-react-angular).

```javascript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) using the hooks provided from your generated React SDK.

# Queries

The React generated SDK provides Query hook functions that call and return [`useDataConnectQuery`](https://react-query-firebase.invertase.dev/react/data-connect/querying) hooks from TanStack Query Firebase.

Calling these hook functions will return a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and the most recent data returned by the Query, among other things. To learn more about these hooks and how to use them, see the [TanStack Query Firebase documentation](https://react-query-firebase.invertase.dev/react/data-connect/querying).

TanStack React Query caches the results of your Queries, so using the same Query hook function in multiple places in your application allows the entire application to automatically see updates to that Query's data.

Query hooks execute their Queries automatically when called, and periodically refresh, unless you change the `queryOptions` for the Query. To learn how to stop a Query from automatically executing, including how to make a query "lazy", see the [TanStack React Query documentation](https://tanstack.com/query/latest/docs/framework/react/guides/disabling-queries).

To learn more about TanStack React Query's Queries, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/guides/queries).

## Using Query Hooks
Here's a general overview of how to use the generated Query hooks in your code:

- If the Query has no variables, the Query hook function does not require arguments.
- If the Query has any required variables, the Query hook function will require at least one argument: an object that contains all the required variables for the Query.
- If the Query has some required and some optional variables, only required variables are necessary in the variables argument object, and optional variables may be provided as well.
- If all of the Query's variables are optional, the Query hook function does not require any arguments.
- Query hook functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.
- Query hooks functions can be called with or without passing in an `options` argument of type `useDataConnectQueryOptions`. To learn more about the `options` argument, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/guides/query-options).
  - ***Special case:***  If the Query has all optional variables and you would like to provide an `options` argument to the Query hook function without providing any variables, you must pass `undefined` where you would normally pass the Query's variables, and then may provide the `options` argument.

Below are examples of how to use the `kasm` connector's generated Query hook functions to execute each Query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#operations-react-angular).

## GetLesson
You can execute the `GetLesson` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetLesson(dc: DataConnect, vars: GetLessonVariables, options?: useDataConnectQueryOptions<GetLessonData>): UseDataConnectQueryResult<GetLessonData, GetLessonVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetLesson(vars: GetLessonVariables, options?: useDataConnectQueryOptions<GetLessonData>): UseDataConnectQueryResult<GetLessonData, GetLessonVariables>;
```

### Variables
The `GetLesson` Query requires an argument of type `GetLessonVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetLessonVariables {
  lessonId: UUIDString;
}
```
### Return Type
Recall that calling the `GetLesson` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetLesson` Query is of type `GetLessonData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetLesson`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetLessonVariables } from '@dataconnect/generated';
import { useGetLesson } from '@dataconnect/generated/react'

export default function GetLessonComponent() {
  // The `useGetLesson` Query hook requires an argument of type `GetLessonVariables`:
  const getLessonVars: GetLessonVariables = {
    lessonId: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetLesson(getLessonVars);
  // Variables can be defined inline as well.
  const query = useGetLesson({ lessonId: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetLesson(dataConnect, getLessonVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetLesson(getLessonVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetLesson(dataConnect, getLessonVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.lesson);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListLessons
You can execute the `ListLessons` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListLessons(dc: DataConnect, options?: useDataConnectQueryOptions<ListLessonsData>): UseDataConnectQueryResult<ListLessonsData, undefined>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListLessons(options?: useDataConnectQueryOptions<ListLessonsData>): UseDataConnectQueryResult<ListLessonsData, undefined>;
```

### Variables
The `ListLessons` Query has no variables.
### Return Type
Recall that calling the `ListLessons` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListLessons` Query is of type `ListLessonsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListLessons`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';
import { useListLessons } from '@dataconnect/generated/react'

export default function ListLessonsComponent() {
  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListLessons();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListLessons(dataConnect);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListLessons(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListLessons(dataConnect, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.lessons);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetGranulesByConcepts
You can execute the `GetGranulesByConcepts` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetGranulesByConcepts(dc: DataConnect, vars: GetGranulesByConceptsVariables, options?: useDataConnectQueryOptions<GetGranulesByConceptsData>): UseDataConnectQueryResult<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetGranulesByConcepts(vars: GetGranulesByConceptsVariables, options?: useDataConnectQueryOptions<GetGranulesByConceptsData>): UseDataConnectQueryResult<GetGranulesByConceptsData, GetGranulesByConceptsVariables>;
```

### Variables
The `GetGranulesByConcepts` Query requires an argument of type `GetGranulesByConceptsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetGranulesByConceptsVariables {
  conceptKeys: string[];
}
```
### Return Type
Recall that calling the `GetGranulesByConcepts` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetGranulesByConcepts` Query is of type `GetGranulesByConceptsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetGranulesByConcepts`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetGranulesByConceptsVariables } from '@dataconnect/generated';
import { useGetGranulesByConcepts } from '@dataconnect/generated/react'

export default function GetGranulesByConceptsComponent() {
  // The `useGetGranulesByConcepts` Query hook requires an argument of type `GetGranulesByConceptsVariables`:
  const getGranulesByConceptsVars: GetGranulesByConceptsVariables = {
    conceptKeys: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetGranulesByConcepts(getGranulesByConceptsVars);
  // Variables can be defined inline as well.
  const query = useGetGranulesByConcepts({ conceptKeys: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetGranulesByConcepts(dataConnect, getGranulesByConceptsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetGranulesByConcepts(getGranulesByConceptsVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetGranulesByConcepts(dataConnect, getGranulesByConceptsVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.concepts);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetStudentProfile
You can execute the `GetStudentProfile` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetStudentProfile(dc: DataConnect, vars: GetStudentProfileVariables, options?: useDataConnectQueryOptions<GetStudentProfileData>): UseDataConnectQueryResult<GetStudentProfileData, GetStudentProfileVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetStudentProfile(vars: GetStudentProfileVariables, options?: useDataConnectQueryOptions<GetStudentProfileData>): UseDataConnectQueryResult<GetStudentProfileData, GetStudentProfileVariables>;
```

### Variables
The `GetStudentProfile` Query requires an argument of type `GetStudentProfileVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetStudentProfileVariables {
  uid: string;
}
```
### Return Type
Recall that calling the `GetStudentProfile` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetStudentProfile` Query is of type `GetStudentProfileData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetStudentProfile`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetStudentProfileVariables } from '@dataconnect/generated';
import { useGetStudentProfile } from '@dataconnect/generated/react'

export default function GetStudentProfileComponent() {
  // The `useGetStudentProfile` Query hook requires an argument of type `GetStudentProfileVariables`:
  const getStudentProfileVars: GetStudentProfileVariables = {
    uid: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetStudentProfile(getStudentProfileVars);
  // Variables can be defined inline as well.
  const query = useGetStudentProfile({ uid: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetStudentProfile(dataConnect, getStudentProfileVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetStudentProfile(getStudentProfileVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetStudentProfile(dataConnect, getStudentProfileVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.studentProfiles);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetStudentMastery
You can execute the `GetStudentMastery` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetStudentMastery(dc: DataConnect, vars: GetStudentMasteryVariables, options?: useDataConnectQueryOptions<GetStudentMasteryData>): UseDataConnectQueryResult<GetStudentMasteryData, GetStudentMasteryVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetStudentMastery(vars: GetStudentMasteryVariables, options?: useDataConnectQueryOptions<GetStudentMasteryData>): UseDataConnectQueryResult<GetStudentMasteryData, GetStudentMasteryVariables>;
```

### Variables
The `GetStudentMastery` Query requires an argument of type `GetStudentMasteryVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetStudentMasteryVariables {
  uid: string;
}
```
### Return Type
Recall that calling the `GetStudentMastery` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetStudentMastery` Query is of type `GetStudentMasteryData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetStudentMastery`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetStudentMasteryVariables } from '@dataconnect/generated';
import { useGetStudentMastery } from '@dataconnect/generated/react'

export default function GetStudentMasteryComponent() {
  // The `useGetStudentMastery` Query hook requires an argument of type `GetStudentMasteryVariables`:
  const getStudentMasteryVars: GetStudentMasteryVariables = {
    uid: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetStudentMastery(getStudentMasteryVars);
  // Variables can be defined inline as well.
  const query = useGetStudentMastery({ uid: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetStudentMastery(dataConnect, getStudentMasteryVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetStudentMastery(getStudentMasteryVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetStudentMastery(dataConnect, getStudentMasteryVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.studentProfiles);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetSessionsForLesson
You can execute the `GetSessionsForLesson` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetSessionsForLesson(dc: DataConnect, vars: GetSessionsForLessonVariables, options?: useDataConnectQueryOptions<GetSessionsForLessonData>): UseDataConnectQueryResult<GetSessionsForLessonData, GetSessionsForLessonVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetSessionsForLesson(vars: GetSessionsForLessonVariables, options?: useDataConnectQueryOptions<GetSessionsForLessonData>): UseDataConnectQueryResult<GetSessionsForLessonData, GetSessionsForLessonVariables>;
```

### Variables
The `GetSessionsForLesson` Query requires an argument of type `GetSessionsForLessonVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetSessionsForLessonVariables {
  uid: string;
  lessonId: UUIDString;
}
```
### Return Type
Recall that calling the `GetSessionsForLesson` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetSessionsForLesson` Query is of type `GetSessionsForLessonData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetSessionsForLesson`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetSessionsForLessonVariables } from '@dataconnect/generated';
import { useGetSessionsForLesson } from '@dataconnect/generated/react'

export default function GetSessionsForLessonComponent() {
  // The `useGetSessionsForLesson` Query hook requires an argument of type `GetSessionsForLessonVariables`:
  const getSessionsForLessonVars: GetSessionsForLessonVariables = {
    uid: ..., 
    lessonId: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetSessionsForLesson(getSessionsForLessonVars);
  // Variables can be defined inline as well.
  const query = useGetSessionsForLesson({ uid: ..., lessonId: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetSessionsForLesson(dataConnect, getSessionsForLessonVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetSessionsForLesson(getSessionsForLessonVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetSessionsForLesson(dataConnect, getSessionsForLessonVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.studentProfiles);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetSessionHistory
You can execute the `GetSessionHistory` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetSessionHistory(dc: DataConnect, vars: GetSessionHistoryVariables, options?: useDataConnectQueryOptions<GetSessionHistoryData>): UseDataConnectQueryResult<GetSessionHistoryData, GetSessionHistoryVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetSessionHistory(vars: GetSessionHistoryVariables, options?: useDataConnectQueryOptions<GetSessionHistoryData>): UseDataConnectQueryResult<GetSessionHistoryData, GetSessionHistoryVariables>;
```

### Variables
The `GetSessionHistory` Query requires an argument of type `GetSessionHistoryVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetSessionHistoryVariables {
  uid: string;
}
```
### Return Type
Recall that calling the `GetSessionHistory` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetSessionHistory` Query is of type `GetSessionHistoryData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetSessionHistory`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetSessionHistoryVariables } from '@dataconnect/generated';
import { useGetSessionHistory } from '@dataconnect/generated/react'

export default function GetSessionHistoryComponent() {
  // The `useGetSessionHistory` Query hook requires an argument of type `GetSessionHistoryVariables`:
  const getSessionHistoryVars: GetSessionHistoryVariables = {
    uid: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetSessionHistory(getSessionHistoryVars);
  // Variables can be defined inline as well.
  const query = useGetSessionHistory({ uid: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetSessionHistory(dataConnect, getSessionHistoryVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetSessionHistory(getSessionHistoryVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetSessionHistory(dataConnect, getSessionHistoryVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.studentProfiles);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetInProgressSession
You can execute the `GetInProgressSession` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetInProgressSession(dc: DataConnect, vars: GetInProgressSessionVariables, options?: useDataConnectQueryOptions<GetInProgressSessionData>): UseDataConnectQueryResult<GetInProgressSessionData, GetInProgressSessionVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetInProgressSession(vars: GetInProgressSessionVariables, options?: useDataConnectQueryOptions<GetInProgressSessionData>): UseDataConnectQueryResult<GetInProgressSessionData, GetInProgressSessionVariables>;
```

### Variables
The `GetInProgressSession` Query requires an argument of type `GetInProgressSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetInProgressSessionVariables {
  uid: string;
}
```
### Return Type
Recall that calling the `GetInProgressSession` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetInProgressSession` Query is of type `GetInProgressSessionData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetInProgressSession`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetInProgressSessionVariables } from '@dataconnect/generated';
import { useGetInProgressSession } from '@dataconnect/generated/react'

export default function GetInProgressSessionComponent() {
  // The `useGetInProgressSession` Query hook requires an argument of type `GetInProgressSessionVariables`:
  const getInProgressSessionVars: GetInProgressSessionVariables = {
    uid: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetInProgressSession(getInProgressSessionVars);
  // Variables can be defined inline as well.
  const query = useGetInProgressSession({ uid: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetInProgressSession(dataConnect, getInProgressSessionVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetInProgressSession(getInProgressSessionVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetInProgressSession(dataConnect, getInProgressSessionVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.studentProfiles);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListCourses
You can execute the `ListCourses` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListCourses(dc: DataConnect, options?: useDataConnectQueryOptions<ListCoursesData>): UseDataConnectQueryResult<ListCoursesData, undefined>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListCourses(options?: useDataConnectQueryOptions<ListCoursesData>): UseDataConnectQueryResult<ListCoursesData, undefined>;
```

### Variables
The `ListCourses` Query has no variables.
### Return Type
Recall that calling the `ListCourses` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListCourses` Query is of type `ListCoursesData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListCourses`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';
import { useListCourses } from '@dataconnect/generated/react'

export default function ListCoursesComponent() {
  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListCourses();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListCourses(dataConnect);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListCourses(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListCourses(dataConnect, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.courses);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListCoursesBySubject
You can execute the `ListCoursesBySubject` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListCoursesBySubject(dc: DataConnect, vars: ListCoursesBySubjectVariables, options?: useDataConnectQueryOptions<ListCoursesBySubjectData>): UseDataConnectQueryResult<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListCoursesBySubject(vars: ListCoursesBySubjectVariables, options?: useDataConnectQueryOptions<ListCoursesBySubjectData>): UseDataConnectQueryResult<ListCoursesBySubjectData, ListCoursesBySubjectVariables>;
```

### Variables
The `ListCoursesBySubject` Query requires an argument of type `ListCoursesBySubjectVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListCoursesBySubjectVariables {
  subject: string;
}
```
### Return Type
Recall that calling the `ListCoursesBySubject` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListCoursesBySubject` Query is of type `ListCoursesBySubjectData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListCoursesBySubject`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListCoursesBySubjectVariables } from '@dataconnect/generated';
import { useListCoursesBySubject } from '@dataconnect/generated/react'

export default function ListCoursesBySubjectComponent() {
  // The `useListCoursesBySubject` Query hook requires an argument of type `ListCoursesBySubjectVariables`:
  const listCoursesBySubjectVars: ListCoursesBySubjectVariables = {
    subject: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListCoursesBySubject(listCoursesBySubjectVars);
  // Variables can be defined inline as well.
  const query = useListCoursesBySubject({ subject: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListCoursesBySubject(dataConnect, listCoursesBySubjectVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListCoursesBySubject(listCoursesBySubjectVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListCoursesBySubject(dataConnect, listCoursesBySubjectVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.courses);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetEnrollments
You can execute the `GetEnrollments` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetEnrollments(dc: DataConnect, vars: GetEnrollmentsVariables, options?: useDataConnectQueryOptions<GetEnrollmentsData>): UseDataConnectQueryResult<GetEnrollmentsData, GetEnrollmentsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetEnrollments(vars: GetEnrollmentsVariables, options?: useDataConnectQueryOptions<GetEnrollmentsData>): UseDataConnectQueryResult<GetEnrollmentsData, GetEnrollmentsVariables>;
```

### Variables
The `GetEnrollments` Query requires an argument of type `GetEnrollmentsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetEnrollmentsVariables {
  uid: string;
}
```
### Return Type
Recall that calling the `GetEnrollments` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetEnrollments` Query is of type `GetEnrollmentsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetEnrollments`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetEnrollmentsVariables } from '@dataconnect/generated';
import { useGetEnrollments } from '@dataconnect/generated/react'

export default function GetEnrollmentsComponent() {
  // The `useGetEnrollments` Query hook requires an argument of type `GetEnrollmentsVariables`:
  const getEnrollmentsVars: GetEnrollmentsVariables = {
    uid: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetEnrollments(getEnrollmentsVars);
  // Variables can be defined inline as well.
  const query = useGetEnrollments({ uid: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetEnrollments(dataConnect, getEnrollmentsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetEnrollments(getEnrollmentsVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetEnrollments(dataConnect, getEnrollmentsVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.enrollments);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetLiveSessionResults
You can execute the `GetLiveSessionResults` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetLiveSessionResults(dc: DataConnect, vars: GetLiveSessionResultsVariables, options?: useDataConnectQueryOptions<GetLiveSessionResultsData>): UseDataConnectQueryResult<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetLiveSessionResults(vars: GetLiveSessionResultsVariables, options?: useDataConnectQueryOptions<GetLiveSessionResultsData>): UseDataConnectQueryResult<GetLiveSessionResultsData, GetLiveSessionResultsVariables>;
```

### Variables
The `GetLiveSessionResults` Query requires an argument of type `GetLiveSessionResultsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetLiveSessionResultsVariables {
  sessionId: UUIDString;
}
```
### Return Type
Recall that calling the `GetLiveSessionResults` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetLiveSessionResults` Query is of type `GetLiveSessionResultsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetLiveSessionResults`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetLiveSessionResultsVariables } from '@dataconnect/generated';
import { useGetLiveSessionResults } from '@dataconnect/generated/react'

export default function GetLiveSessionResultsComponent() {
  // The `useGetLiveSessionResults` Query hook requires an argument of type `GetLiveSessionResultsVariables`:
  const getLiveSessionResultsVars: GetLiveSessionResultsVariables = {
    sessionId: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetLiveSessionResults(getLiveSessionResultsVars);
  // Variables can be defined inline as well.
  const query = useGetLiveSessionResults({ sessionId: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetLiveSessionResults(dataConnect, getLiveSessionResultsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetLiveSessionResults(getLiveSessionResultsVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetLiveSessionResults(dataConnect, getLiveSessionResultsVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.liveSession);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetClassLessonHistory
You can execute the `GetClassLessonHistory` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetClassLessonHistory(dc: DataConnect, vars: GetClassLessonHistoryVariables, options?: useDataConnectQueryOptions<GetClassLessonHistoryData>): UseDataConnectQueryResult<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetClassLessonHistory(vars: GetClassLessonHistoryVariables, options?: useDataConnectQueryOptions<GetClassLessonHistoryData>): UseDataConnectQueryResult<GetClassLessonHistoryData, GetClassLessonHistoryVariables>;
```

### Variables
The `GetClassLessonHistory` Query requires an argument of type `GetClassLessonHistoryVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetClassLessonHistoryVariables {
  teacherUid: string;
  lessonId: UUIDString;
}
```
### Return Type
Recall that calling the `GetClassLessonHistory` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetClassLessonHistory` Query is of type `GetClassLessonHistoryData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetClassLessonHistory`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetClassLessonHistoryVariables } from '@dataconnect/generated';
import { useGetClassLessonHistory } from '@dataconnect/generated/react'

export default function GetClassLessonHistoryComponent() {
  // The `useGetClassLessonHistory` Query hook requires an argument of type `GetClassLessonHistoryVariables`:
  const getClassLessonHistoryVars: GetClassLessonHistoryVariables = {
    teacherUid: ..., 
    lessonId: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetClassLessonHistory(getClassLessonHistoryVars);
  // Variables can be defined inline as well.
  const query = useGetClassLessonHistory({ teacherUid: ..., lessonId: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetClassLessonHistory(dataConnect, getClassLessonHistoryVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetClassLessonHistory(getClassLessonHistoryVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetClassLessonHistory(dataConnect, getClassLessonHistoryVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.liveSessions);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

# Mutations

The React generated SDK provides Mutations hook functions that call and return [`useDataConnectMutation`](https://react-query-firebase.invertase.dev/react/data-connect/mutations) hooks from TanStack Query Firebase.

Calling these hook functions will return a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, and the most recent data returned by the Mutation, among other things. To learn more about these hooks and how to use them, see the [TanStack Query Firebase documentation](https://react-query-firebase.invertase.dev/react/data-connect/mutations).

Mutation hooks do not execute their Mutations automatically when called. Rather, after calling the Mutation hook function and getting a `UseMutationResult` object, you must call the `UseMutationResult.mutate()` function to execute the Mutation.

To learn more about TanStack React Query's Mutations, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/guides/mutations).

## Using Mutation Hooks
Here's a general overview of how to use the generated Mutation hooks in your code:

- Mutation hook functions are not called with the arguments to the Mutation. Instead, arguments are passed to `UseMutationResult.mutate()`.
- If the Mutation has no variables, the `mutate()` function does not require arguments.
- If the Mutation has any required variables, the `mutate()` function will require at least one argument: an object that contains all the required variables for the Mutation.
- If the Mutation has some required and some optional variables, only required variables are necessary in the variables argument object, and optional variables may be provided as well.
- If all of the Mutation's variables are optional, the Mutation hook function does not require any arguments.
- Mutation hook functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.
- Mutation hooks also accept an `options` argument of type `useDataConnectMutationOptions`. To learn more about the `options` argument, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/guides/mutations#mutation-side-effects).
  - `UseMutationResult.mutate()` also accepts an `options` argument of type `useDataConnectMutationOptions`.
  - ***Special case:*** If the Mutation has no arguments (or all optional arguments and you wish to provide none), and you want to pass `options` to `UseMutationResult.mutate()`, you must pass `undefined` where you would normally pass the Mutation's arguments, and then may provide the options argument.

Below are examples of how to use the `kasm` connector's generated Mutation hook functions to execute each Mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#operations-react-angular).

## CreateLesson
You can execute the `CreateLesson` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useCreateLesson(options?: useDataConnectMutationOptions<CreateLessonData, FirebaseError, CreateLessonVariables>): UseDataConnectMutationResult<CreateLessonData, CreateLessonVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useCreateLesson(dc: DataConnect, options?: useDataConnectMutationOptions<CreateLessonData, FirebaseError, CreateLessonVariables>): UseDataConnectMutationResult<CreateLessonData, CreateLessonVariables>;
```

### Variables
The `CreateLesson` Mutation requires an argument of type `CreateLessonVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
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
Recall that calling the `CreateLesson` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `CreateLesson` Mutation is of type `CreateLessonData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateLessonData {
  lesson_insert: Lesson_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `CreateLesson`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, CreateLessonVariables } from '@dataconnect/generated';
import { useCreateLesson } from '@dataconnect/generated/react'

export default function CreateLessonComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useCreateLesson();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useCreateLesson(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateLesson(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateLesson(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useCreateLesson` Mutation requires an argument of type `CreateLessonVariables`:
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
  mutation.mutate(createLessonVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., title: ..., subject: ..., tags: ..., totalPoints: ..., groundingThreshold: ..., lessonType: ..., status: ..., createdByUid: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(createLessonVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.lesson_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## CreateNode
You can execute the `CreateNode` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useCreateNode(options?: useDataConnectMutationOptions<CreateNodeData, FirebaseError, CreateNodeVariables>): UseDataConnectMutationResult<CreateNodeData, CreateNodeVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useCreateNode(dc: DataConnect, options?: useDataConnectMutationOptions<CreateNodeData, FirebaseError, CreateNodeVariables>): UseDataConnectMutationResult<CreateNodeData, CreateNodeVariables>;
```

### Variables
The `CreateNode` Mutation requires an argument of type `CreateNodeVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface CreateNodeVariables {
  id: UUIDString;
  lessonId: UUIDString;
  title: string;
  order: number;
}
```
### Return Type
Recall that calling the `CreateNode` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `CreateNode` Mutation is of type `CreateNodeData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateNodeData {
  node_insert: Node_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `CreateNode`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, CreateNodeVariables } from '@dataconnect/generated';
import { useCreateNode } from '@dataconnect/generated/react'

export default function CreateNodeComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useCreateNode();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useCreateNode(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateNode(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateNode(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useCreateNode` Mutation requires an argument of type `CreateNodeVariables`:
  const createNodeVars: CreateNodeVariables = {
    id: ..., 
    lessonId: ..., 
    title: ..., 
    order: ..., 
  };
  mutation.mutate(createNodeVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., lessonId: ..., title: ..., order: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(createNodeVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.node_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## CreateGranule
You can execute the `CreateGranule` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useCreateGranule(options?: useDataConnectMutationOptions<CreateGranuleData, FirebaseError, CreateGranuleVariables>): UseDataConnectMutationResult<CreateGranuleData, CreateGranuleVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useCreateGranule(dc: DataConnect, options?: useDataConnectMutationOptions<CreateGranuleData, FirebaseError, CreateGranuleVariables>): UseDataConnectMutationResult<CreateGranuleData, CreateGranuleVariables>;
```

### Variables
The `CreateGranule` Mutation requires an argument of type `CreateGranuleVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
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
Recall that calling the `CreateGranule` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `CreateGranule` Mutation is of type `CreateGranuleData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateGranuleData {
  granule_insert: Granule_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `CreateGranule`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, CreateGranuleVariables } from '@dataconnect/generated';
import { useCreateGranule } from '@dataconnect/generated/react'

export default function CreateGranuleComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useCreateGranule();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useCreateGranule(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateGranule(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateGranule(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useCreateGranule` Mutation requires an argument of type `CreateGranuleVariables`:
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
  mutation.mutate(createGranuleVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., nodeId: ..., lessonId: ..., order: ..., points: ..., teach: ..., verifyQuestion: ..., verifyAccept: ..., verifyPassThreshold: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(createGranuleVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.granule_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## CreateConcept
You can execute the `CreateConcept` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useCreateConcept(options?: useDataConnectMutationOptions<CreateConceptData, FirebaseError, CreateConceptVariables>): UseDataConnectMutationResult<CreateConceptData, CreateConceptVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useCreateConcept(dc: DataConnect, options?: useDataConnectMutationOptions<CreateConceptData, FirebaseError, CreateConceptVariables>): UseDataConnectMutationResult<CreateConceptData, CreateConceptVariables>;
```

### Variables
The `CreateConcept` Mutation requires an argument of type `CreateConceptVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface CreateConceptVariables {
  granuleId: UUIDString;
  conceptKey: string;
  detail: string;
}
```
### Return Type
Recall that calling the `CreateConcept` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `CreateConcept` Mutation is of type `CreateConceptData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateConceptData {
  concept_insert: Concept_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `CreateConcept`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, CreateConceptVariables } from '@dataconnect/generated';
import { useCreateConcept } from '@dataconnect/generated/react'

export default function CreateConceptComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useCreateConcept();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useCreateConcept(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateConcept(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateConcept(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useCreateConcept` Mutation requires an argument of type `CreateConceptVariables`:
  const createConceptVars: CreateConceptVariables = {
    granuleId: ..., 
    conceptKey: ..., 
    detail: ..., 
  };
  mutation.mutate(createConceptVars);
  // Variables can be defined inline as well.
  mutation.mutate({ granuleId: ..., conceptKey: ..., detail: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(createConceptVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.concept_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## CreateGlossaryEntry
You can execute the `CreateGlossaryEntry` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useCreateGlossaryEntry(options?: useDataConnectMutationOptions<CreateGlossaryEntryData, FirebaseError, CreateGlossaryEntryVariables>): UseDataConnectMutationResult<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useCreateGlossaryEntry(dc: DataConnect, options?: useDataConnectMutationOptions<CreateGlossaryEntryData, FirebaseError, CreateGlossaryEntryVariables>): UseDataConnectMutationResult<CreateGlossaryEntryData, CreateGlossaryEntryVariables>;
```

### Variables
The `CreateGlossaryEntry` Mutation requires an argument of type `CreateGlossaryEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface CreateGlossaryEntryVariables {
  lessonId: UUIDString;
  term: string;
  aliases?: string[] | null;
  definition: string;
}
```
### Return Type
Recall that calling the `CreateGlossaryEntry` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `CreateGlossaryEntry` Mutation is of type `CreateGlossaryEntryData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateGlossaryEntryData {
  glossaryEntry_insert: GlossaryEntry_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `CreateGlossaryEntry`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, CreateGlossaryEntryVariables } from '@dataconnect/generated';
import { useCreateGlossaryEntry } from '@dataconnect/generated/react'

export default function CreateGlossaryEntryComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useCreateGlossaryEntry();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useCreateGlossaryEntry(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateGlossaryEntry(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateGlossaryEntry(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useCreateGlossaryEntry` Mutation requires an argument of type `CreateGlossaryEntryVariables`:
  const createGlossaryEntryVars: CreateGlossaryEntryVariables = {
    lessonId: ..., 
    term: ..., 
    aliases: ..., // optional
    definition: ..., 
  };
  mutation.mutate(createGlossaryEntryVars);
  // Variables can be defined inline as well.
  mutation.mutate({ lessonId: ..., term: ..., aliases: ..., definition: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(createGlossaryEntryVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.glossaryEntry_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## CreateTeachingComponent
You can execute the `CreateTeachingComponent` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useCreateTeachingComponent(options?: useDataConnectMutationOptions<CreateTeachingComponentData, FirebaseError, CreateTeachingComponentVariables>): UseDataConnectMutationResult<CreateTeachingComponentData, CreateTeachingComponentVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useCreateTeachingComponent(dc: DataConnect, options?: useDataConnectMutationOptions<CreateTeachingComponentData, FirebaseError, CreateTeachingComponentVariables>): UseDataConnectMutationResult<CreateTeachingComponentData, CreateTeachingComponentVariables>;
```

### Variables
The `CreateTeachingComponent` Mutation requires an argument of type `CreateTeachingComponentVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface CreateTeachingComponentVariables {
  granuleId: UUIDString;
  type: string;
  description?: string | null;
  props: string;
}
```
### Return Type
Recall that calling the `CreateTeachingComponent` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `CreateTeachingComponent` Mutation is of type `CreateTeachingComponentData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateTeachingComponentData {
  teachingComponent_insert: TeachingComponent_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `CreateTeachingComponent`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, CreateTeachingComponentVariables } from '@dataconnect/generated';
import { useCreateTeachingComponent } from '@dataconnect/generated/react'

export default function CreateTeachingComponentComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useCreateTeachingComponent();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useCreateTeachingComponent(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateTeachingComponent(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateTeachingComponent(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useCreateTeachingComponent` Mutation requires an argument of type `CreateTeachingComponentVariables`:
  const createTeachingComponentVars: CreateTeachingComponentVariables = {
    granuleId: ..., 
    type: ..., 
    description: ..., // optional
    props: ..., 
  };
  mutation.mutate(createTeachingComponentVars);
  // Variables can be defined inline as well.
  mutation.mutate({ granuleId: ..., type: ..., description: ..., props: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(createTeachingComponentVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.teachingComponent_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## CreateDeckVariant
You can execute the `CreateDeckVariant` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useCreateDeckVariant(options?: useDataConnectMutationOptions<CreateDeckVariantData, FirebaseError, CreateDeckVariantVariables>): UseDataConnectMutationResult<CreateDeckVariantData, CreateDeckVariantVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useCreateDeckVariant(dc: DataConnect, options?: useDataConnectMutationOptions<CreateDeckVariantData, FirebaseError, CreateDeckVariantVariables>): UseDataConnectMutationResult<CreateDeckVariantData, CreateDeckVariantVariables>;
```

### Variables
The `CreateDeckVariant` Mutation requires an argument of type `CreateDeckVariantVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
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
Recall that calling the `CreateDeckVariant` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `CreateDeckVariant` Mutation is of type `CreateDeckVariantData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateDeckVariantData {
  deckVariant_insert: DeckVariant_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `CreateDeckVariant`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, CreateDeckVariantVariables } from '@dataconnect/generated';
import { useCreateDeckVariant } from '@dataconnect/generated/react'

export default function CreateDeckVariantComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useCreateDeckVariant();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useCreateDeckVariant(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateDeckVariant(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateDeckVariant(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useCreateDeckVariant` Mutation requires an argument of type `CreateDeckVariantVariables`:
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
  mutation.mutate(createDeckVariantVars);
  // Variables can be defined inline as well.
  mutation.mutate({ granuleId: ..., type: ..., conceptKeys: ..., question: ..., answer: ..., sentence: ..., hint: ..., options: ..., pairs: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(createDeckVariantVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.deckVariant_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertStudentProfile
You can execute the `UpsertStudentProfile` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertStudentProfile(options?: useDataConnectMutationOptions<UpsertStudentProfileData, FirebaseError, UpsertStudentProfileVariables>): UseDataConnectMutationResult<UpsertStudentProfileData, UpsertStudentProfileVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertStudentProfile(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertStudentProfileData, FirebaseError, UpsertStudentProfileVariables>): UseDataConnectMutationResult<UpsertStudentProfileData, UpsertStudentProfileVariables>;
```

### Variables
The `UpsertStudentProfile` Mutation requires an argument of type `UpsertStudentProfileVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertStudentProfileVariables {
  id: UUIDString;
  uid: string;
  sessionCount: number;
  chunkingPreference?: number | null;
  analogyPreferences?: string[] | null;
}
```
### Return Type
Recall that calling the `UpsertStudentProfile` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertStudentProfile` Mutation is of type `UpsertStudentProfileData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertStudentProfileData {
  studentProfile_upsert: StudentProfile_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertStudentProfile`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertStudentProfileVariables } from '@dataconnect/generated';
import { useUpsertStudentProfile } from '@dataconnect/generated/react'

export default function UpsertStudentProfileComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertStudentProfile();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertStudentProfile(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertStudentProfile(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertStudentProfile(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertStudentProfile` Mutation requires an argument of type `UpsertStudentProfileVariables`:
  const upsertStudentProfileVars: UpsertStudentProfileVariables = {
    id: ..., 
    uid: ..., 
    sessionCount: ..., 
    chunkingPreference: ..., // optional
    analogyPreferences: ..., // optional
  };
  mutation.mutate(upsertStudentProfileVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., uid: ..., sessionCount: ..., chunkingPreference: ..., analogyPreferences: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertStudentProfileVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.studentProfile_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## SaveLearningSession
You can execute the `SaveLearningSession` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useSaveLearningSession(options?: useDataConnectMutationOptions<SaveLearningSessionData, FirebaseError, SaveLearningSessionVariables>): UseDataConnectMutationResult<SaveLearningSessionData, SaveLearningSessionVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useSaveLearningSession(dc: DataConnect, options?: useDataConnectMutationOptions<SaveLearningSessionData, FirebaseError, SaveLearningSessionVariables>): UseDataConnectMutationResult<SaveLearningSessionData, SaveLearningSessionVariables>;
```

### Variables
The `SaveLearningSession` Mutation requires an argument of type `SaveLearningSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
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
Recall that calling the `SaveLearningSession` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `SaveLearningSession` Mutation is of type `SaveLearningSessionData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface SaveLearningSessionData {
  learningSession_upsert: LearningSession_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `SaveLearningSession`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, SaveLearningSessionVariables } from '@dataconnect/generated';
import { useSaveLearningSession } from '@dataconnect/generated/react'

export default function SaveLearningSessionComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useSaveLearningSession();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useSaveLearningSession(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useSaveLearningSession(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useSaveLearningSession(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useSaveLearningSession` Mutation requires an argument of type `SaveLearningSessionVariables`:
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
  mutation.mutate(saveLearningSessionVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., studentId: ..., lessonId: ..., startedAt: ..., endedAt: ..., totalAttempts: ..., totalResponseTimeMs: ..., averageResponseTimeMs: ..., lastNodeIndex: ..., lastGranuleIndex: ..., lastState: ..., isInProgress: ..., languageSignalCounts: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(saveLearningSessionVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.learningSession_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## SaveSessionConceptEvent
You can execute the `SaveSessionConceptEvent` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useSaveSessionConceptEvent(options?: useDataConnectMutationOptions<SaveSessionConceptEventData, FirebaseError, SaveSessionConceptEventVariables>): UseDataConnectMutationResult<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useSaveSessionConceptEvent(dc: DataConnect, options?: useDataConnectMutationOptions<SaveSessionConceptEventData, FirebaseError, SaveSessionConceptEventVariables>): UseDataConnectMutationResult<SaveSessionConceptEventData, SaveSessionConceptEventVariables>;
```

### Variables
The `SaveSessionConceptEvent` Mutation requires an argument of type `SaveSessionConceptEventVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface SaveSessionConceptEventVariables {
  sessionId: UUIDString;
  conceptKey: string;
  granuleId: string;
  earnedAt: TimestampString;
  attemptNumber: number;
}
```
### Return Type
Recall that calling the `SaveSessionConceptEvent` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `SaveSessionConceptEvent` Mutation is of type `SaveSessionConceptEventData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface SaveSessionConceptEventData {
  sessionConceptEvent_insert: SessionConceptEvent_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `SaveSessionConceptEvent`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, SaveSessionConceptEventVariables } from '@dataconnect/generated';
import { useSaveSessionConceptEvent } from '@dataconnect/generated/react'

export default function SaveSessionConceptEventComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useSaveSessionConceptEvent();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useSaveSessionConceptEvent(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useSaveSessionConceptEvent(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useSaveSessionConceptEvent(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useSaveSessionConceptEvent` Mutation requires an argument of type `SaveSessionConceptEventVariables`:
  const saveSessionConceptEventVars: SaveSessionConceptEventVariables = {
    sessionId: ..., 
    conceptKey: ..., 
    granuleId: ..., 
    earnedAt: ..., 
    attemptNumber: ..., 
  };
  mutation.mutate(saveSessionConceptEventVars);
  // Variables can be defined inline as well.
  mutation.mutate({ sessionId: ..., conceptKey: ..., granuleId: ..., earnedAt: ..., attemptNumber: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(saveSessionConceptEventVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sessionConceptEvent_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertConceptMastery
You can execute the `UpsertConceptMastery` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertConceptMastery(options?: useDataConnectMutationOptions<UpsertConceptMasteryData, FirebaseError, UpsertConceptMasteryVariables>): UseDataConnectMutationResult<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertConceptMastery(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertConceptMasteryData, FirebaseError, UpsertConceptMasteryVariables>): UseDataConnectMutationResult<UpsertConceptMasteryData, UpsertConceptMasteryVariables>;
```

### Variables
The `UpsertConceptMastery` Mutation requires an argument of type `UpsertConceptMasteryVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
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
Recall that calling the `UpsertConceptMastery` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertConceptMastery` Mutation is of type `UpsertConceptMasteryData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertConceptMasteryData {
  conceptMastery_upsert: ConceptMastery_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertConceptMastery`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertConceptMasteryVariables } from '@dataconnect/generated';
import { useUpsertConceptMastery } from '@dataconnect/generated/react'

export default function UpsertConceptMasteryComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertConceptMastery();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertConceptMastery(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertConceptMastery(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertConceptMastery(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertConceptMastery` Mutation requires an argument of type `UpsertConceptMasteryVariables`:
  const upsertConceptMasteryVars: UpsertConceptMasteryVariables = {
    id: ..., 
    studentId: ..., 
    conceptKey: ..., 
    proven: ..., 
    attempts: ..., 
    lastSeen: ..., 
  };
  mutation.mutate(upsertConceptMasteryVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., studentId: ..., conceptKey: ..., proven: ..., attempts: ..., lastSeen: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertConceptMasteryVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.conceptMastery_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ClearInProgressSession
You can execute the `ClearInProgressSession` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useClearInProgressSession(options?: useDataConnectMutationOptions<ClearInProgressSessionData, FirebaseError, ClearInProgressSessionVariables>): UseDataConnectMutationResult<ClearInProgressSessionData, ClearInProgressSessionVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useClearInProgressSession(dc: DataConnect, options?: useDataConnectMutationOptions<ClearInProgressSessionData, FirebaseError, ClearInProgressSessionVariables>): UseDataConnectMutationResult<ClearInProgressSessionData, ClearInProgressSessionVariables>;
```

### Variables
The `ClearInProgressSession` Mutation requires an argument of type `ClearInProgressSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ClearInProgressSessionVariables {
  sessionId: UUIDString;
}
```
### Return Type
Recall that calling the `ClearInProgressSession` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `ClearInProgressSession` Mutation is of type `ClearInProgressSessionData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ClearInProgressSessionData {
  learningSession_update?: LearningSession_Key | null;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `ClearInProgressSession`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ClearInProgressSessionVariables } from '@dataconnect/generated';
import { useClearInProgressSession } from '@dataconnect/generated/react'

export default function ClearInProgressSessionComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useClearInProgressSession();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useClearInProgressSession(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useClearInProgressSession(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useClearInProgressSession(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useClearInProgressSession` Mutation requires an argument of type `ClearInProgressSessionVariables`:
  const clearInProgressSessionVars: ClearInProgressSessionVariables = {
    sessionId: ..., 
  };
  mutation.mutate(clearInProgressSessionVars);
  // Variables can be defined inline as well.
  mutation.mutate({ sessionId: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(clearInProgressSessionVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.learningSession_update);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## CreateCourse
You can execute the `CreateCourse` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useCreateCourse(options?: useDataConnectMutationOptions<CreateCourseData, FirebaseError, CreateCourseVariables>): UseDataConnectMutationResult<CreateCourseData, CreateCourseVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useCreateCourse(dc: DataConnect, options?: useDataConnectMutationOptions<CreateCourseData, FirebaseError, CreateCourseVariables>): UseDataConnectMutationResult<CreateCourseData, CreateCourseVariables>;
```

### Variables
The `CreateCourse` Mutation requires an argument of type `CreateCourseVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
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
Recall that calling the `CreateCourse` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `CreateCourse` Mutation is of type `CreateCourseData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateCourseData {
  course_insert: Course_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `CreateCourse`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, CreateCourseVariables } from '@dataconnect/generated';
import { useCreateCourse } from '@dataconnect/generated/react'

export default function CreateCourseComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useCreateCourse();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useCreateCourse(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateCourse(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateCourse(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useCreateCourse` Mutation requires an argument of type `CreateCourseVariables`:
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
  mutation.mutate(createCourseVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., title: ..., subject: ..., level: ..., yearGroup: ..., curriculum: ..., institutionId: ..., color: ..., icon: ..., teacher: ..., createdByUid: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(createCourseVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.course_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## AddCourseLesson
You can execute the `AddCourseLesson` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useAddCourseLesson(options?: useDataConnectMutationOptions<AddCourseLessonData, FirebaseError, AddCourseLessonVariables>): UseDataConnectMutationResult<AddCourseLessonData, AddCourseLessonVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useAddCourseLesson(dc: DataConnect, options?: useDataConnectMutationOptions<AddCourseLessonData, FirebaseError, AddCourseLessonVariables>): UseDataConnectMutationResult<AddCourseLessonData, AddCourseLessonVariables>;
```

### Variables
The `AddCourseLesson` Mutation requires an argument of type `AddCourseLessonVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface AddCourseLessonVariables {
  courseId: UUIDString;
  lessonId: UUIDString;
  order: number;
  displayName?: string | null;
}
```
### Return Type
Recall that calling the `AddCourseLesson` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `AddCourseLesson` Mutation is of type `AddCourseLessonData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface AddCourseLessonData {
  courseLesson_insert: CourseLesson_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `AddCourseLesson`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, AddCourseLessonVariables } from '@dataconnect/generated';
import { useAddCourseLesson } from '@dataconnect/generated/react'

export default function AddCourseLessonComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useAddCourseLesson();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useAddCourseLesson(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useAddCourseLesson(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useAddCourseLesson(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useAddCourseLesson` Mutation requires an argument of type `AddCourseLessonVariables`:
  const addCourseLessonVars: AddCourseLessonVariables = {
    courseId: ..., 
    lessonId: ..., 
    order: ..., 
    displayName: ..., // optional
  };
  mutation.mutate(addCourseLessonVars);
  // Variables can be defined inline as well.
  mutation.mutate({ courseId: ..., lessonId: ..., order: ..., displayName: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(addCourseLessonVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.courseLesson_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## Enroll
You can execute the `Enroll` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useEnroll(options?: useDataConnectMutationOptions<EnrollData, FirebaseError, EnrollVariables>): UseDataConnectMutationResult<EnrollData, EnrollVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useEnroll(dc: DataConnect, options?: useDataConnectMutationOptions<EnrollData, FirebaseError, EnrollVariables>): UseDataConnectMutationResult<EnrollData, EnrollVariables>;
```

### Variables
The `Enroll` Mutation requires an argument of type `EnrollVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface EnrollVariables {
  uid: string;
  courseId: UUIDString;
}
```
### Return Type
Recall that calling the `Enroll` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `Enroll` Mutation is of type `EnrollData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface EnrollData {
  enrollment_insert: Enrollment_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `Enroll`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, EnrollVariables } from '@dataconnect/generated';
import { useEnroll } from '@dataconnect/generated/react'

export default function EnrollComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useEnroll();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useEnroll(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useEnroll(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useEnroll(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useEnroll` Mutation requires an argument of type `EnrollVariables`:
  const enrollVars: EnrollVariables = {
    uid: ..., 
    courseId: ..., 
  };
  mutation.mutate(enrollVars);
  // Variables can be defined inline as well.
  mutation.mutate({ uid: ..., courseId: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(enrollVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.enrollment_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpdateEnrollmentProgress
You can execute the `UpdateEnrollmentProgress` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpdateEnrollmentProgress(options?: useDataConnectMutationOptions<UpdateEnrollmentProgressData, FirebaseError, UpdateEnrollmentProgressVariables>): UseDataConnectMutationResult<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpdateEnrollmentProgress(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateEnrollmentProgressData, FirebaseError, UpdateEnrollmentProgressVariables>): UseDataConnectMutationResult<UpdateEnrollmentProgressData, UpdateEnrollmentProgressVariables>;
```

### Variables
The `UpdateEnrollmentProgress` Mutation requires an argument of type `UpdateEnrollmentProgressVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpdateEnrollmentProgressVariables {
  enrollmentId: UUIDString;
  pctComplete: number;
  currentLessonOrder: number;
}
```
### Return Type
Recall that calling the `UpdateEnrollmentProgress` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpdateEnrollmentProgress` Mutation is of type `UpdateEnrollmentProgressData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpdateEnrollmentProgressData {
  enrollment_update?: Enrollment_Key | null;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpdateEnrollmentProgress`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpdateEnrollmentProgressVariables } from '@dataconnect/generated';
import { useUpdateEnrollmentProgress } from '@dataconnect/generated/react'

export default function UpdateEnrollmentProgressComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpdateEnrollmentProgress();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpdateEnrollmentProgress(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpdateEnrollmentProgress(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpdateEnrollmentProgress(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpdateEnrollmentProgress` Mutation requires an argument of type `UpdateEnrollmentProgressVariables`:
  const updateEnrollmentProgressVars: UpdateEnrollmentProgressVariables = {
    enrollmentId: ..., 
    pctComplete: ..., 
    currentLessonOrder: ..., 
  };
  mutation.mutate(updateEnrollmentProgressVars);
  // Variables can be defined inline as well.
  mutation.mutate({ enrollmentId: ..., pctComplete: ..., currentLessonOrder: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(updateEnrollmentProgressVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.enrollment_update);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpdateLessonProgress
You can execute the `UpdateLessonProgress` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpdateLessonProgress(options?: useDataConnectMutationOptions<UpdateLessonProgressData, FirebaseError, UpdateLessonProgressVariables>): UseDataConnectMutationResult<UpdateLessonProgressData, UpdateLessonProgressVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpdateLessonProgress(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateLessonProgressData, FirebaseError, UpdateLessonProgressVariables>): UseDataConnectMutationResult<UpdateLessonProgressData, UpdateLessonProgressVariables>;
```

### Variables
The `UpdateLessonProgress` Mutation requires an argument of type `UpdateLessonProgressVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpdateLessonProgressVariables {
  id: UUIDString;
  enrollmentId: UUIDString;
  lessonId: UUIDString;
  status: string;
  pct: number;
}
```
### Return Type
Recall that calling the `UpdateLessonProgress` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpdateLessonProgress` Mutation is of type `UpdateLessonProgressData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpdateLessonProgressData {
  lessonProgress_upsert: LessonProgress_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpdateLessonProgress`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpdateLessonProgressVariables } from '@dataconnect/generated';
import { useUpdateLessonProgress } from '@dataconnect/generated/react'

export default function UpdateLessonProgressComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpdateLessonProgress();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpdateLessonProgress(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpdateLessonProgress(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpdateLessonProgress(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpdateLessonProgress` Mutation requires an argument of type `UpdateLessonProgressVariables`:
  const updateLessonProgressVars: UpdateLessonProgressVariables = {
    id: ..., 
    enrollmentId: ..., 
    lessonId: ..., 
    status: ..., 
    pct: ..., 
  };
  mutation.mutate(updateLessonProgressVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., enrollmentId: ..., lessonId: ..., status: ..., pct: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(updateLessonProgressVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.lessonProgress_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## CreateLiveSession
You can execute the `CreateLiveSession` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useCreateLiveSession(options?: useDataConnectMutationOptions<CreateLiveSessionData, FirebaseError, CreateLiveSessionVariables>): UseDataConnectMutationResult<CreateLiveSessionData, CreateLiveSessionVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useCreateLiveSession(dc: DataConnect, options?: useDataConnectMutationOptions<CreateLiveSessionData, FirebaseError, CreateLiveSessionVariables>): UseDataConnectMutationResult<CreateLiveSessionData, CreateLiveSessionVariables>;
```

### Variables
The `CreateLiveSession` Mutation requires an argument of type `CreateLiveSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface CreateLiveSessionVariables {
  teacherUid: string;
  lessonId: UUIDString;
  sessionCode: string;
  cardCount: number;
}
```
### Return Type
Recall that calling the `CreateLiveSession` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `CreateLiveSession` Mutation is of type `CreateLiveSessionData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateLiveSessionData {
  liveSession_insert: LiveSession_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `CreateLiveSession`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, CreateLiveSessionVariables } from '@dataconnect/generated';
import { useCreateLiveSession } from '@dataconnect/generated/react'

export default function CreateLiveSessionComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useCreateLiveSession();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useCreateLiveSession(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateLiveSession(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useCreateLiveSession(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useCreateLiveSession` Mutation requires an argument of type `CreateLiveSessionVariables`:
  const createLiveSessionVars: CreateLiveSessionVariables = {
    teacherUid: ..., 
    lessonId: ..., 
    sessionCode: ..., 
    cardCount: ..., 
  };
  mutation.mutate(createLiveSessionVars);
  // Variables can be defined inline as well.
  mutation.mutate({ teacherUid: ..., lessonId: ..., sessionCode: ..., cardCount: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(createLiveSessionVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.liveSession_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## AddLiveSessionStudent
You can execute the `AddLiveSessionStudent` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useAddLiveSessionStudent(options?: useDataConnectMutationOptions<AddLiveSessionStudentData, FirebaseError, AddLiveSessionStudentVariables>): UseDataConnectMutationResult<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useAddLiveSessionStudent(dc: DataConnect, options?: useDataConnectMutationOptions<AddLiveSessionStudentData, FirebaseError, AddLiveSessionStudentVariables>): UseDataConnectMutationResult<AddLiveSessionStudentData, AddLiveSessionStudentVariables>;
```

### Variables
The `AddLiveSessionStudent` Mutation requires an argument of type `AddLiveSessionStudentVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface AddLiveSessionStudentVariables {
  sessionId: UUIDString;
  studentUid?: string | null;
  studentName: string;
}
```
### Return Type
Recall that calling the `AddLiveSessionStudent` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `AddLiveSessionStudent` Mutation is of type `AddLiveSessionStudentData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface AddLiveSessionStudentData {
  liveSessionStudent_insert: LiveSessionStudent_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `AddLiveSessionStudent`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, AddLiveSessionStudentVariables } from '@dataconnect/generated';
import { useAddLiveSessionStudent } from '@dataconnect/generated/react'

export default function AddLiveSessionStudentComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useAddLiveSessionStudent();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useAddLiveSessionStudent(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useAddLiveSessionStudent(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useAddLiveSessionStudent(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useAddLiveSessionStudent` Mutation requires an argument of type `AddLiveSessionStudentVariables`:
  const addLiveSessionStudentVars: AddLiveSessionStudentVariables = {
    sessionId: ..., 
    studentUid: ..., // optional
    studentName: ..., 
  };
  mutation.mutate(addLiveSessionStudentVars);
  // Variables can be defined inline as well.
  mutation.mutate({ sessionId: ..., studentUid: ..., studentName: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(addLiveSessionStudentVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.liveSessionStudent_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## RecordLiveResponse
You can execute the `RecordLiveResponse` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useRecordLiveResponse(options?: useDataConnectMutationOptions<RecordLiveResponseData, FirebaseError, RecordLiveResponseVariables>): UseDataConnectMutationResult<RecordLiveResponseData, RecordLiveResponseVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useRecordLiveResponse(dc: DataConnect, options?: useDataConnectMutationOptions<RecordLiveResponseData, FirebaseError, RecordLiveResponseVariables>): UseDataConnectMutationResult<RecordLiveResponseData, RecordLiveResponseVariables>;
```

### Variables
The `RecordLiveResponse` Mutation requires an argument of type `RecordLiveResponseVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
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
Recall that calling the `RecordLiveResponse` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `RecordLiveResponse` Mutation is of type `RecordLiveResponseData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface RecordLiveResponseData {
  liveSessionResponse_insert: LiveSessionResponse_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `RecordLiveResponse`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, RecordLiveResponseVariables } from '@dataconnect/generated';
import { useRecordLiveResponse } from '@dataconnect/generated/react'

export default function RecordLiveResponseComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useRecordLiveResponse();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useRecordLiveResponse(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useRecordLiveResponse(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useRecordLiveResponse(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useRecordLiveResponse` Mutation requires an argument of type `RecordLiveResponseVariables`:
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
  mutation.mutate(recordLiveResponseVars);
  // Variables can be defined inline as well.
  mutation.mutate({ sessionId: ..., studentId: ..., cardIndex: ..., granuleId: ..., conceptKeys: ..., responseType: ..., rating: ..., responseTimeMs: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(recordLiveResponseVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.liveSessionResponse_insert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## EndLiveSession
You can execute the `EndLiveSession` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useEndLiveSession(options?: useDataConnectMutationOptions<EndLiveSessionData, FirebaseError, EndLiveSessionVariables>): UseDataConnectMutationResult<EndLiveSessionData, EndLiveSessionVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useEndLiveSession(dc: DataConnect, options?: useDataConnectMutationOptions<EndLiveSessionData, FirebaseError, EndLiveSessionVariables>): UseDataConnectMutationResult<EndLiveSessionData, EndLiveSessionVariables>;
```

### Variables
The `EndLiveSession` Mutation requires an argument of type `EndLiveSessionVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface EndLiveSessionVariables {
  sessionId: UUIDString;
  endedAt: TimestampString;
}
```
### Return Type
Recall that calling the `EndLiveSession` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `EndLiveSession` Mutation is of type `EndLiveSessionData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface EndLiveSessionData {
  liveSession_update?: LiveSession_Key | null;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `EndLiveSession`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, EndLiveSessionVariables } from '@dataconnect/generated';
import { useEndLiveSession } from '@dataconnect/generated/react'

export default function EndLiveSessionComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useEndLiveSession();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useEndLiveSession(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useEndLiveSession(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useEndLiveSession(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useEndLiveSession` Mutation requires an argument of type `EndLiveSessionVariables`:
  const endLiveSessionVars: EndLiveSessionVariables = {
    sessionId: ..., 
    endedAt: ..., 
  };
  mutation.mutate(endLiveSessionVars);
  // Variables can be defined inline as well.
  mutation.mutate({ sessionId: ..., endedAt: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(endLiveSessionVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.liveSession_update);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

