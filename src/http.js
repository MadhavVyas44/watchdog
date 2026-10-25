import http from "node:http";
import fs from "node:fs";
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

http
  .createServer(async (req, res) => {
    if (req.method === "POST" && req.url === "/echo") {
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
    res.statusCode = 404;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ error: "resource not found" }));
  })
  .listen(port, () => {
    console.log(`listening on port ${port}`);
  });
