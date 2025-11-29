## Quick run instructions

1. Upload/unzip to `/home/student001/nodejs_linux_homework` on the Linux server.
2. Change default Linux password on first SSH login.
3. For the exercise scripts:
   - Install mysql2 in the exercise folder:
     ```
     cd ~/nodejs_linux_homework/exercise
     npm init -y
     npm install mysql2
     node exercise01.js
     node exercise02.js
     node exercise11.js
     node exercise12.js
     node exercise13.js
     node exercise14.js
     ```
   - Access HTTP scripts via the provided reverse proxy route, e.g.:
     `http://IP-address/app001/`  (depends on instructor's proxy)
4. For the auth app:
   ```
   cd ~/nodejs_linux_homework/exercise2
   npm install
   # create users table in db001 (run via HeidiSQL or mysql CLI)
   # SQL:
   # CREATE TABLE users (id int NOT NULL AUTO_INCREMENT, username varchar(45), hash varchar(200), isAdmin tinyint, PRIMARY KEY(id));
   node index.js
   # Open: http://IP-address/app001/
   ```
5. To keep the app running after logout, use pm2:
   ```
   npm install -g pm2
   pm2 start index.js --name app001
   pm2 list
   ```
