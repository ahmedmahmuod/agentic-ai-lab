# CopilotKit Angular + Node Demo

A local playground for CopilotKit with an Angular frontend and a Node.js agent server. The agent simulates AI responses and streams them with AG-UI over Server-Sent Events. No API key or paid service is required.

## Run the project

Start the server in one terminal:

```powershell
cd server
npm run dev
```

Start the Angular app in a second terminal:

```powershell
cd client
npm start
```

Open `http://localhost:4200` and use the CopilotKit popup. The server listens on `http://localhost:3001`.

## How it is connected

- `client/src/app/app.config.ts` registers `provideCopilotKit`, the default `HttpAgent`, and static starter suggestions.
- `client/src/app/app.html` renders CopilotKit's `<copilot-popup />` component.
- `client/src/styles.scss` imports CopilotKit's prebuilt styles.
- `server/index.ts` accepts AG-UI requests at `/api/agent` and streams `RUN_STARTED`, `TEXT_MESSAGE_*`, and `RUN_FINISHED` events.

The server currently returns a simulated response. It does not call an LLM, perform RAG, or execute tools. To connect a real model, replace the mock response logic in `/api/agent` while keeping the AG-UI event flow.

## Check the server

```powershell
curl.exe http://localhost:3001/health
```

## Build Angular

```powershell
cd client
npm run build
```

CopilotKit adds considerable size to the initial bundle. Review the build output when evaluating a production deployment.
