-- Database for the login app
CREATE DATABASE users_db;

USE users_db;

CREATE TABLE users (
  email VARCHAR(255) PRIMARY KEY,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  password VARCHAR(255)
);
