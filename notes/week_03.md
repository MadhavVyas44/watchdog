**Day-1**

- Node's typescript docs say that node removes the type annotations and runs the code in js. this means that node does not check if the type you've specified is correct or not. Whereas tsc checks the type and runs nothing. So, it is important to run both so that the type checks also pass and the file runs smoothly without any bugs.

**Day-3**

# Week 3 · Day 3 — Express basics

## The big picture: one request's journey

```
POST /api/endpoints  {"name":"shop"}
        │
        ▼
┌───────────────────────────────┐
│ app  (the front door)         │  app.use(logger)            → "1. app: POST /api/endpoints"
│                               │  app.use("/api/endpoints", endpointsRouter)
└───────────────┬───────────────┘        │ prefix matches → hand over to the router
                ▼
┌───────────────────────────────┐
│ endpointsRouter (department)  │  req.url is now just "/"
│   express.json()              │  reads the body, JSON.parse → req.body = { name: "shop" }
│   router.post("/", handler)   │  handler reads req.body, replies with res.json(...)
└───────────────────────────────┘

GET /health → app.get("/health") answers directly. It never enters the router,
              so express.json() never runs for it.
```

Every layer is a function `(req, res, next) => { ... }`. It either **replies**
(`res.json(...)`) or **passes the request on** (`next()`). Doing neither = the request hangs.

## What Express replaced from my Week 2 server

| My Week 2 code (plain `node:http`)                                     | Express                                                                      |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `http.createServer(...)` + `.listen(port)`                             | `const app = express();` + `app.listen(port)` (still `node:http` underneath) |
| Routes table + `${req.method} ${req.url}` lookup                       | `app.get("/health", ...)`, `router.post("/", ...)`                           |
| `if (req.url.startsWith("/api/endpoints"))`                            | `app.use("/api/endpoints", router)` (prefix is dropped inside the router)    |
| `readBody(req)` + `JSON.parse(...)`                                    | `express.json()` → result on `req.body`                                      |
| `res.statusCode = 201; res.setHeader(...); res.end(JSON.stringify(x))` | `res.status(201).json(x)`                                                    |
| My 404 fallback                                                        | Express's built-in "Cannot GET /path" page                                   |

## What Express did NOT replace

- **405 Method Not Allowed** isn't automatic. A wrong method just gets the 404 page.
- **Raw bytes.** `express.json()` throws the original bytes away. In Week 5 the webhook
  route needs them for the signature check, so it gets `express.raw()` instead, and
  `express.json()` stays on the `/api` router only.

## The pieces, smallest form

```ts
// src/app.ts — builds the app, doesn't start it
import express from "express";
import { endpointsRouter } from "./endpoints/routes.ts";

export const app = express();

app.use((req, res, next) => {
  // middleware: runs for every request
  console.log(req.method, req.url);
  next(); // pass it on
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.use("/api/endpoints", endpointsRouter);
```

```ts
// src/endpoints/routes.ts — one area of the app
import express from "express";

export const endpointsRouter = express.Router();
endpointsRouter.use(express.json()); // only this router parses JSON

endpointsRouter.get("/", (req, res) => {
  // GET /api/endpoints
  res.json([]);
});
```

```ts
// src/server.ts — starts it
import { app } from "./app.ts";

const port = process.env.PORT ?? 3000;
app.listen(port, () => console.log(`listening on ${port}`));
```

Why split `app.ts` and `server.ts`? Tests can import `app` without starting a server.

## Gotchas I hit today

- **`require is not defined in ES module scope`**: tutorials use `require`. My project uses
  ES modules, so `require("express")` → `import express from "express"`, and
  `module.exports = app` → `export`.
- **Changes did nothing**: a running server keeps the code it started with. Start with
  `npm run dev` (`--watch`), which restarts on every save.
- **Dependencies**: `express` → `dependencies` (needed at runtime).
  `@types/express`, `typescript` → `devDependencies` (`-D`, needed only while developing).
- **Node vs tsc**: Node strips the types and runs; `tsc` checks the types and runs nothing.
  Run both (`npm run dev`, `npm run typecheck`).
- **`req.body` is `undefined`** until `express.json()` has run for that request.
- **Forgot `next()`** in a middleware → the request hangs forever.

## Check yourself (answer out loud)

1. In which order do `app.use` lines run?
2. Inside the router, what is `req.url` for `GET /api/endpoints/abc`?
3. What does `express.json()` do, and why isn't it on the whole app?
4. What happens if a middleware neither replies nor calls `next()`?
5. Which package goes in `devDependencies`, and why?
