import express from "express";
import { endpointRouter } from "./endpoints/routes.ts";
const app = express();

app.use((req, res, next) => {
  console.log("1.app:", req.method, req.url);
  next();
});
app.use("/api/endpoints", endpointRouter);
export default app;
