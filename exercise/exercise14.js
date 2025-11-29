const http = require('http');
var mysql = require('mysql2');
const port = 4001;

const server = http.createServer((req, res) => {
  adatb((text) => {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.write(text);
    res.end();
  });
}).listen(port);

function adatb(callback) {
  var con = mysql.createConnection({
    host     : 'localhost',
    user     : 'studb001',
    password : 'abc123',
    database : 'db001'
  });
  con.connect(function(err){
    if (err) throw err;
    con.query("SELECT * FROM employee;", function (err, result, fields) {
      if (err) throw err;
      let text = "";
      for (let i=0;i<result.length;i++) {
        text += result[i].id + " " + result[i].name + " " + result[i].address + " " + result[i].age + "<br>";
      }
      con.end();
      callback(text);
    });
  });
}

console.log("Server running at port " + port);
