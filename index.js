const express = require('express');
const mysql = require('mysql2');
const app = express();
const db = require('./db_config');

app.use(express.json());

const conn = mysql.createConnection(db);
conn.connect(err => { if(err) console.log(err); else console.log('DB connected'); });

app.post('/login',(req,res)=>{
  const {username,password}=req.body;
  conn.query('SELECT * FROM users WHERE username=?',[username],(err,results)=>{
    if(err) return res.status(500).send('Error');
    if(results.length===0) return res.status(401).send('User not found');
    res.send('Login logic here');
  });
});
app.listen(3000,()=>console.log('Server running'));