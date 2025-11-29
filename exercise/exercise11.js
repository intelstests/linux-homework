var mysql = require('mysql2');
var con = mysql.createConnection({
   host     : 'localhost',
   user     : 'studb001',
   password : 'abc123',
   database : 'db001'
});
con.connect(function(err) {
  if(!err) {
    console.log("Database is connected ... \n\n");
  } else {
    console.log("Error connecting database ... \n\n");
  }
  con.end();
});
