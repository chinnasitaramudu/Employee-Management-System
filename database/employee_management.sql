CREATE DATABASE IF NOT EXISTS employee_management_db;
USE employee_management_db;

CREATE TABLE IF NOT EXISTS employees (
    id BIGINT NOT NULL AUTO_INCREMENT,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    department VARCHAR(100) NOT NULL,
    salary DOUBLE NOT NULL,
    PRIMARY KEY (id)
);

INSERT INTO employees (first_name, last_name, email, department, salary)
VALUES
('Ava', 'Sharma', 'ava.sharma@example.com', 'Engineering', 65000),
('Rohan', 'Patel', 'rohan.patel@example.com', 'Human Resources', 48000);

