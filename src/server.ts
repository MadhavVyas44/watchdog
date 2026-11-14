import http from "node:http";
import process from "node:process";
import fs from "node:fs";

import app from "./app.ts";
const port = process.env.PORT ?? 3000;

app.get("/health", (request, response) => {
  response.status(200).send(JSON.stringify({ ok: true }));
});

app.listen(port, () => {
  console.log(`server started at ${port}`);
});

// const server = http.createServer((request, response) => {

// if (request.method === "GET" && request.url === "/health") {
//   response.statusCode = 200;
//   response.setHeader("content-type", "application/json");
//   response.end(JSON.stringify({ ok: true }));
//   return;
// }

// response.statusCode = 404;
// response.setHeader("content-type", "application/json");
// response.end(JSON.stringify({ error: "resource not found" }));
//CREATING A SIMPLE ELEMENTARY ROUTING SYSTEM
//   response.setHeader("content-type", "text/html");
//   let path = "./src/views/";
//   switch (request.url) {
//     case "/":
//       path += "index.html";
//       break;
//     case "/about":
//       path += "about.html";
//       break;
//     default:
//       path += "404.html";
//       break;
//   }
//   fs.readFile(path, (err, data) => {
//     if (err) {
//       console.log(err);
//       response.end();
//     } else {
//       response.end(data);
//     }
//   });
// });

// const port = process.env.PORT ?? 3000;

// server.listen(port, () => {
//   console.log(`listening on port ${port}`);
// });
