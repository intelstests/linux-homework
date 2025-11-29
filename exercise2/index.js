const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const mysql = require('mysql2/promise');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = 4001;
const CONTEXT = '/app001'; // route prefix

// -- DB settings (change if needed) --
const dbConfig = {
  host: 'localhost',
  user: 'studb001',
  password: 'abc123',
  database: 'db001'
};

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middlewares
app.use(bodyParser.urlencoded({ extended: false }));
const sessionStore = new MySQLStore(dbConfig);
app.use(session({
  key: 'session_cookie_name',
  secret: 'replace_with_real_secret',
  store: sessionStore,
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// Passport local strategy
passport.use(new LocalStrategy(async (username, password, done) => {
  try {
    const conn = await mysql.createConnection(dbConfig);
    const [rows] = await conn.execute('SELECT * FROM users WHERE username = ?', [username]);
    await conn.end();
    if (rows.length === 0) return done(null, false, { message: 'Incorrect username.' });
    const user = rows[0];
    // hash compare
    const hash = crypto.createHash('sha256').update(password).digest('hex');
    if (hash === user.hash) return done(null, { id: user.id, username: user.username, isAdmin: user.isAdmin });
    return done(null, false, { message: 'Incorrect password.' });
  } catch (err) {
    return done(err);
  }
}));

passport.serializeUser((user, done) => { done(null, user.id); });
passport.deserializeUser(async (id, done) => {
  try {
    const conn = await mysql.createConnection(dbConfig);
    const [rows] = await conn.execute('SELECT id, username, isAdmin FROM users WHERE id = ?', [id]);
    await conn.end();
    if (rows.length === 0) return done(null, false);
    done(null, rows[0]);
  } catch (err) {
    done(err);
  }
});

// Routes
app.get(CONTEXT+'/', (req, res) => {
  res.render('index', { user: req.user });
});

app.get(CONTEXT+'/register', (req, res) => {
  res.render('register', { message: null });
});

app.post(CONTEXT+'/register', async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  if (!username || !password) return res.render('register', { message: 'Username and password required' });
  const hash = crypto.createHash('sha256').update(password).digest('hex');
  try {
    const conn = await mysql.createConnection(dbConfig);
    await conn.execute('INSERT INTO users (username, hash, isAdmin) VALUES (?, ?, 0)', [username, hash]);
    await conn.end();
    res.redirect(CONTEXT+'/login');
  } catch (err) {
    res.render('register', { message: 'Error registering: ' + err.message });
  }
});

app.get(CONTEXT+'/login', (req, res) => {
  res.render('login', { message: null });
});

app.post(CONTEXT+'/login', passport.authenticate('local', {
  successRedirect: CONTEXT+'/',
  failureRedirect: CONTEXT+'/login'
}));

app.get(CONTEXT+'/logout', (req, res) => {
  req.logout(() => {});
  res.redirect(CONTEXT+'/');
});

// Start
app.listen(PORT, () => {
  console.log('App listening on port ' + PORT);
  console.log('Context path: ' + CONTEXT);
});
