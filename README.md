# NodeJS on Linux Homework - Prepared Solution
**Usernames/passwords used in this package (example)**  
- Linux user: `student001`  
- DB user: `studb001`  
- DB name: `db001`  
- Default password: `abc123` (change on first login)  
- Internal port: `4001`  
- Route (reverse proxy): `app001`

## What is included
- `exercise/` — small exercise scripts:
  - `exercise01.js` — console.log example
  - `exercise02.js` — basic HTTP server
  - `exercise11.js` — connect to MySQL and console log connection status
  - `exercise12.js` — show DB status in browser
  - `exercise13.js` — print employee table to console
  - `exercise14.js` — print employee table in browser
- `exercise2/` — authentication example using Express + EJS + Passport (index.js + views)
- `package.json` — lists dependencies for the auth app
- `start.sh` — helpful script to start sample servers
- `README_RUN.md` — quick run instructions

## Important notes
1. **DO NOT** commit `node_modules` here. After you upload/extract to your Linux home, run `npm install` in the folders that need it (root or `exercise2`) to install dependencies.
2. Database: the code assumes a MySQL server on `localhost` and user `studb001` with password `abc123`, database `db001`. Your instructor will provide the actual server IP and credentials — adjust `index.js` and other files if needed.
3. Change the default password immediately when you SSH into the Linux server.

## How to run (quick)
1. Upload/unzip into `/home/student001` on the Linux server.
2. For exercise scripts:
```bash
cd ~/nodejs_linux_homework/exercise
npm init -y
npm install mysql2
node exercise01.js
node exercise02.js
# etc.
```
3. For the auth app:
```bash
cd ~/nodejs_linux_homework/exercise2
npm install
# edit database and credentials if necessary in index.js (see DB config lines)
node index.js
# or use pm2:
# pm2 start index.js --name app001
```

If you want, I can also provide a version with different usernames/ports — tell me which values to swap.

Good luck!