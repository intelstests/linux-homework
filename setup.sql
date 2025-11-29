CREATE DATABASE IF NOT EXISTS db001;
USE db001;
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE,
  password VARCHAR(255)
);
INSERT INTO users (username, password) VALUES ('admin', '$2b$10$examplehashpassword');
