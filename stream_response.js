const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/file') {
    const fileName = parsedUrl.query.fileName;

    if (!fileName) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Missing fileName');
    }

    const filePath = path.join(__dirname, fileName);

    const stream = fs.createReadStream(filePath, 'utf8');

    stream.on('error', () => {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('File not found');
    });

    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    stream.pipe(res);

    return;
  }

  res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Bad Request');
});

server.listen(port);