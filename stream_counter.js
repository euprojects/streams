const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/count') {
    let bytes = 0;
    let chunks = 0;

    req.on('data', (chunk) => {
      chunks += 1;
      bytes += chunk.length;
    });

    req.on('end', () => {
      res.writeHead(200, {
        'Content-Type': 'application/json',
      });

      res.end(
        JSON.stringify({
          bytes,
          chunks,
        })
      );
    });

    return;
  }

  res.writeHead(404, {
    'Content-Type': 'application/json',
  });

  res.end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(port);