const http = require('http');

http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Workshop': 'FSD-Workshop-I'
  });
  res.end('Hello World');
}).listen(3000, () => console.log('Server running at http://localhost:3000'));