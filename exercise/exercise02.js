const http = require('http');
const port = 4001;
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type':'text/plain; charset=utf-8'});
  res.end('Hello World!\n');
}).listen(port);
console.log("Server running at port " + port);
