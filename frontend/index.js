const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('nas-test-webops-QA-3 (frontend service)\n');
});

server.listen(3001, () => console.log('frontend listening on 3001'));
