const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === "GET" && parsedUrl.pathname === "/missing-file") {
    const fileName = parsedUrl.query.fileName;

    if (!fileName) {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Missing fileName");
    }

    const filePath = path.join(__dirname, fileName);

    const stream = fs.createReadStream(filePath, "utf8");

    let errorSent = false;

    stream.on("error", () => {
      errorSent = true;
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Internal Server Error");
    });

    stream.on("open", () => {
      if (errorSent) return;

      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      stream.pipe(res);
    });

    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not Found");
});

server.listen(port);