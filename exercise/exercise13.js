var mysql = require('mysql2');
var con = mysql.createConnection({
   host     : 'localhost',
   user     : 'studb001',
   password : 'abc123',
   database : 'db001'
});
con.connect(function(err) {
  if (err) throw err;
  con.query("SELECT * FROM employee;", function (err, result, fields) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
