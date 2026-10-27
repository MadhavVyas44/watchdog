import http from "node:http";
import { appendFile } from "node:fs/promises";

const port = process.env.PORT ?? 3000;
function readBody(req, maxByte) {
  return new Promise((res, rej) => {
    let buffer = [];
    let byteCount = 0;

    req.on("data", (chunk) => {
      byteCount += chunk.length;
      if (byteCount > maxByte) {
        let errorMsg = new Error("body too large");
        errorMsg.statusCode = 413;
        rej(errorMsg);

        return;
      }
      buffer.push(chunk);
    });

    req.on("end", () => {
      res(Buffer.concat(buffer));
    });

    req.on("error", (err) => {
      console.error(err.stack);
      rej(err);
    });
  });
}

function health(req, res) {
  res.statusCode = 200;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify({ ok: true }));
  return;
}

async function echo(req, res) {
  try {
    const result = await readBody(req, 1_000_000);
    const parsedRes = JSON.parse(result.toString("utf8"));

    res.setHeader("content-type", "application/json");
    res.statusCode = 200;
    res.end(JSON.stringify({ body: parsedRes, headers: req.headers }));
  } catch (err) {
    if (err.statusCode === 413) {
      res.statusCode = 413;
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify({ error: "Body too Large" }));
      req.destroy();
    } else {
      res.statusCode = 400;
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify({ error: "Invalid JSON" }));
    }
  }
  return;
}

async function inTest(req, res) {
  try {
    const body = await readBody(req, 1_000_000);
    const entry = {
      time: new Date().toISOString(),
      method: req.method,
      path: req.url,
      headers: req.headers,
      body: body.toString(),
    };
    await appendFile("requests.ndjson", JSON.stringify(entry) + "\n");
    res.statusCode = 200;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ recieved: true }));
  } catch (err) {
    if (err.statusCode === 413) {
      res.statusCode = 413;
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify({ error: "Body too Large" }));
      req.destroy();
    } else {
      res.statusCode = 400;
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify({ error: "Invalid JSON" }));
    }
  }
  return;
}

const routes = {
  "GET /health": health,
  "POST /echo": echo,
  "POST /in/test": inTest,
};

http
  .createServer(async (req, res) => {
    const key = `${req.method} ${req.url}`;
    const handler = routes[key];
    if (handler) {
      await handler(req, res);
      return;
    }

    const pathExists = Object.keys(routes).some((k) =>
      k.endsWith(" " + req.url),
    );
    if (pathExists) {
      res.statusCode = 405;
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify({ error: "wrong method" }));
      return;
    }
    res.statusCode = 404;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ error: "unknown path" }));
  })
  .listen(port, () => {
    console.log(`listening on port ${port}`);
  });
