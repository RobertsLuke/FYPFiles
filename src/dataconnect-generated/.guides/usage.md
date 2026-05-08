# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useCreateLesson, useCreateNode, useCreateGranule, useCreateConcept, useCreateGlossaryEntry, useCreateTeachingComponent, useCreateDeckVariant, useUpsertStudentProfile, useSaveLearningSession, useSaveSessionConceptEvent } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useCreateLesson(createLessonVars);

const { data, isPending, isSuccess, isError, error } = useCreateNode(createNodeVars);

const { data, isPending, isSuccess, isError, error } = useCreateGranule(createGranuleVars);

const { data, isPending, isSuccess, isError, error } = useCreateConcept(createConceptVars);

const { data, isPending, isSuccess, isError, error } = useCreateGlossaryEntry(createGlossaryEntryVars);

const { data, isPending, isSuccess, isError, error } = useCreateTeachingComponent(createTeachingComponentVars);

const { data, isPending, isSuccess, isError, error } = useCreateDeckVariant(createDeckVariantVars);

const { data, isPending, isSuccess, isError, error } = useUpsertStudentProfile(upsertStudentProfileVars);

const { data, isPending, isSuccess, isError, error } = useSaveLearningSession(saveLearningSessionVars);

const { data, isPending, isSuccess, isError, error } = useSaveSessionConceptEvent(saveSessionConceptEventVars);

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createLesson, createNode, createGranule, createConcept, createGlossaryEntry, createTeachingComponent, createDeckVariant, upsertStudentProfile, saveLearningSession, saveSessionConceptEvent } from '@dataconnect/generated';


// Operation CreateLesson:  For variables, look at type CreateLessonVars in ../index.d.ts
const { data } = await CreateLesson(dataConnect, createLessonVars);

// Operation CreateNode:  For variables, look at type CreateNodeVars in ../index.d.ts
const { data } = await CreateNode(dataConnect, createNodeVars);

// Operation CreateGranule:  For variables, look at type CreateGranuleVars in ../index.d.ts
const { data } = await CreateGranule(dataConnect, createGranuleVars);

// Operation CreateConcept:  For variables, look at type CreateConceptVars in ../index.d.ts
const { data } = await CreateConcept(dataConnect, createConceptVars);

// Operation CreateGlossaryEntry:  For variables, look at type CreateGlossaryEntryVars in ../index.d.ts
const { data } = await CreateGlossaryEntry(dataConnect, createGlossaryEntryVars);

// Operation CreateTeachingComponent:  For variables, look at type CreateTeachingComponentVars in ../index.d.ts
const { data } = await CreateTeachingComponent(dataConnect, createTeachingComponentVars);

// Operation CreateDeckVariant:  For variables, look at type CreateDeckVariantVars in ../index.d.ts
const { data } = await CreateDeckVariant(dataConnect, createDeckVariantVars);

// Operation UpsertStudentProfile:  For variables, look at type UpsertStudentProfileVars in ../index.d.ts
const { data } = await UpsertStudentProfile(dataConnect, upsertStudentProfileVars);

// Operation SaveLearningSession:  For variables, look at type SaveLearningSessionVars in ../index.d.ts
const { data } = await SaveLearningSession(dataConnect, saveLearningSessionVars);

// Operation SaveSessionConceptEvent:  For variables, look at type SaveSessionConceptEventVars in ../index.d.ts
const { data } = await SaveSessionConceptEvent(dataConnect, saveSessionConceptEventVars);


```