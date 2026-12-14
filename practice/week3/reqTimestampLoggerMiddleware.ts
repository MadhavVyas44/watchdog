import express, {
  type Express,
  type Request,
  type Response,
  type NextFunction,
} from "express";

const app: Express = express();

const requestTimer = function (
  req: Request,
  res: Response,
  next: NextFunction,
) {
  res.locals.requestTimer = Date.now();
  next();
};

app.use(requestTimer);

app.get("/", (req: Request, res: Response) => {
  let timerText = "Request Made<br>";
  timerText += `<small>Request was made at ${res.locals.requestTimer}</small>`;
  res.send(timerText);
});

app.listen(3000);
