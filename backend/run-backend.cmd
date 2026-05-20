@echo off
set "SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/employee_management_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC"
set "SPRING_DATASOURCE_USERNAME=root"
set "SPRING_DATASOURCE_PASSWORD="
cd /d C:\Employeemanagement
java -cp "backend/target/classes;backend/runtime-lib/*" com.example.employeesystem.EmployeeManagementApplication
