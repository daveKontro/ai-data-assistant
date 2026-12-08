![Dynamic JSON Badge](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FdaveKontro%2Fai-data-assistant%2Fmain%2Fpackage.json&query=%24.version&label=version&labelColor=%232b323f&color=%23efede3)
![Dynamic JSON Badge](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FdaveKontro%2Fai-data-assistant%2Fmain%2Fpackage.json&query=%24.engines.node&logo=nodedotjs&label=node&labelColor=%232b323f&color=%23efede3)
![Static Badge](https://img.shields.io/badge/npm->=v10-%23efede3?logo=npm&labelColor=%232b323f)

# AI Data Assistant (ADA)

<div style="margin-top:20px;">
  <img src="./src/assets/logo.svg" width="180" height="180" alt="logo" />
</div>

This project is a guide to plugging an AI into your API, so your users can ask it questions in plain language.  

Users don't need to know your schema or a query language. They ask a question, the AI writes and runs the query, then answers using the data it gets back.  

The example is a small React application that uses the [AI SDK](https://ai-sdk.dev/) (the `ai` npm module) to connect Google's Gemini to the public [AniList](https://anilist.co/graphiql) GraphQL API, a database of anime and manga.  

Use it as a reference, or clone it and swap in your own API.  

## installation
clone the repo and install dependencies  
```
git clone https://github.com/daveKontro/ai-data-assistant.git
cd ai-data-assistant
npm install
```

get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey), then add it to a `.env` file at the project root  
```
GOOGLE_GENERATIVE_AI_API_KEY={your key}
```

⚠️ this demo calls the AI from the browser, so your key is included in the bundle; only run it locally, and see [going to production](#going-to-production) before you deploy ⚠️  

## usage
run the development server (on http://localhost:3333 by default)  
```
npm run dev
```

now ask ADA a question, for example  
- What are the five most popular anime of all time?
- How many episodes does Cowboy Bebop have?
- Who are the main characters in Fullmetal Alchemist?

## how it works 🚀
1. the user asks a question
2. the question is sent to the AI, along with a description of a tool it can use
3. the AI writes a GraphQL query and calls the tool
4. the tool runs the query against the API and returns the data, or an error
5. the AI answers the question, or fixes its query and tries again

the AI never contacts your API directly; it asks for the tool to be called, and your code does the work  

all of this happens in `/src/features/prompt/promptSlice.ts`, using three functions from the `ai` module  

### `tool`
describes something the AI can do, and provides the code that does it  

```ts
const queryTool = tool({
  description: 'Query the following GraphQL API: https://graphql.anilist.co',
  inputSchema: z.object({
    queryText: z.string().describe('GraphQL query text'),
  }),
  execute: async ({ queryText }) => {
    try {
      const query = gql`${queryText}`

      const isReadOnly = query.definitions.every(def => (
        def.kind !== 'OperationDefinition' ||
        def.operation === 'query'
      ))

      if (!isReadOnly) {
        throw new Error('Only queries are allowed')
      } else {
        const { data } = await client.query({
          query,
          fetchPolicy: 'no-cache',
        })

        return { data, error: null }
      }
    } catch (err) {
      console.error('[queryTool]', err, { queryText })

      return {
        data: null,
        error: err instanceof Error
          ? err.message
          : String(err),
      }
    }
  },
})
```

- `description` tells the AI what the tool is for
- `inputSchema` is a [zod](https://zod.dev/) schema that defines, and validates, what the AI must send
- `execute` runs when the AI calls the tool

note that errors are caught and returned to the AI; this gives it a clear message it can use to correct its query  

#### what `isReadOnly` does
⚠️ the AI writes the query, so treat it like any other untrusted input ⚠️  

a user, or even text stored in your data, could trick the AI into writing a mutation that changes or deletes something; this is known as prompt injection  

the instructions tell the AI to never run mutations, but an AI can be talked out of its instructions; `isReadOnly` is code, so it can't be, and anything other than a query is rejected before it reaches your API  

keep this check when you swap in your own API, and remember it only blocks writes; it doesn't control which data can be read (see [going to production](#going-to-production))  

### `generateText`
sends the prompt to the AI, runs any tools it calls, and resolves with the final answer  

```ts
const { text } = await generateText({
  model: google('gemini-2.5-flash'),
  system: instructions,
  prompt: question,
  tools: {
    queryTool,
  },
  stopWhen: stepCountIs(5),
})
```

- `system` holds your instructions: which API to use, how to look up the schema when unsure, to only read data, and to politely decline unrelated questions
- `prompt` holds only the user's question; keeping it separate makes it harder for a user to override your instructions

the full version in the code also uses `onStepFinish` to log tool errors that happen outside of `execute`, such as input that fails validation  

### `stepCountIs`
limits how many steps the AI can take, where each step is one call to the model  

answering a question with data takes at least two steps, one to call the tool and one to write the answer; a limit of five leaves room for schema lookups and retries without letting the AI loop forever  

## use your own API
1. point the client in `/src/utilities/apolloClient.ts` at your GraphQL endpoint
2. update the `description` in `queryTool`
3. update the instructions in `getText` to describe your API, including the example type (`Media`) in the introspection query

AniList is public and well known, so the AI may already know its schema; it probably won't know yours, and a link to your docs is not enough because the AI can't open it  

instead, the instructions tell the AI to look up what it needs using [introspection](https://graphql.org/learn/introspection/), GraphQL's built-in way to query a schema  

if your API has introspection disabled, as some do in production, include the relevant parts of your schema in the instructions  

### not using GraphQL?
the same pattern works with REST, or anything else you can call from a function; just change the tool's `inputSchema` and `execute`  

```ts
const getOrdersTool = tool({
  description: 'Get orders by status',
  inputSchema: z.object({
    status: z.enum(['notStarted', 'processing', 'complete']),
  }),
  execute: async ({ status }) => {
    const res = await fetch(`https://api.example.com/orders?status=${status}`)

    if (!res.ok) return { data: null, error: `Failed with ${res.status}` }

    return { data: await res.json(), error: null }
  },
})
```

## use a different AI
the `ai` module works with many [providers](https://ai-sdk.dev/providers/ai-sdk-providers), so you can change the AI without rewriting your tools  

install the provider's package, add its API key, and replace the `model` passed to `generateText`  

## going to production
this project keeps everything in the browser so the pattern is easy to follow, but a deployed application needs a few changes  

- **move the AI call to a server:** anything in the browser bundle is public, including your API key; run `generateText` and its tools on your server, and have the browser send only the question
- **limit what the tool can do:** the AI writes its own queries, and users can influence them; `isReadOnly` is a good start, but also enforce read-only access and the user's own permissions in your API
- **limit usage:** each question can make several calls to the AI and your API, so add authentication and rate limiting
- **consider your data:** whatever the tool returns is sent to the AI provider, so don't return anything you wouldn't share with them

## built with
this project was created using [create-application-template-rs](https://www.npmjs.com/package/@epic-effx/create-application-template-rs); see its README for details on the build, testing, and linting setup  
