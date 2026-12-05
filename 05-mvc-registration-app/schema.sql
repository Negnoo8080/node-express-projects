-- Database for the MVC registration app
CREATE DATABASE mvc_demo;

USE mvc_demo;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(100),
  gender VARCHAR(20),
  job_title VARCHAR(100)
);
