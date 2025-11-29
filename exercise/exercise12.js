const http = require('http');
var mysql = require('mysql2');
const port = 4001;

const server = http.createServer((req, res) => {
  datab((text) => {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.write(text);
    res.end();
  });
}).listen(port);

function datab(callback) {
  var con = mysql.createConnection({
    host     : 'localhost',
    user     : 'studb001',
    password : 'abc123',
    database : 'db001'
  });
  con.connect((err) => {
    let text = (!err) ? "Database is connected ..." : "Error connecting database ...";
    con.end();
    callback(text);
  });
}

console.log("Server running at port " + port);
