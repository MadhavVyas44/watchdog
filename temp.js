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