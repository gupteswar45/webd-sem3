const http = require('http');

const PORT = Number(process.env.PORT) || 3001;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Powered-By': 'Node.js HTTP Server',
    'X-Experiment': 'Experiment-3',
  });
  res.end(`Hello World! Requested URL: ${req.url}\n`);
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Experiment 3 HTTP server running at http://localhost:${PORT}`);
  });
}

module.exports = server;
