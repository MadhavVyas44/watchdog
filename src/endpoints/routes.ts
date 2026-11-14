import express from "express";
export const endpointRouter = express.Router();
endpointRouter.use((req, res, next) => {
  next();
});
endpointRouter.use(express.json());

endpointRouter.get("/", (req, res) => {
  res.json([]);
});

endpointRouter.post("/", (req, res) => {
  res.json(req.body);
});
