const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const { Transform } = require('stream');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/upper') {
    const fileName = parsedUrl.query.fileName;

    if (!fileName) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Missing fileName');
    }

    const filePath = path.join(__dirname, fileName);

    const readStream = fs.createReadStream(filePath, 'utf8');

    const upperTransform = new Transform({
      transform(chunk, encoding, callback) {
        callback(null, chunk.toString().toUpperCase());
      }
    });

    readStream.on('error', () => {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('File not found');
    });

    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

    readStream.pipe(upperTransform).pipe(res);

    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
});

server.listen(port);