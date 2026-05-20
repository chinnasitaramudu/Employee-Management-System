$env:SPRING_DATASOURCE_URL = 'jdbc:mysql://localhost:3306/employee_management_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC'
$env:SPRING_DATASOURCE_USERNAME = 'root'
$env:SPRING_DATASOURCE_PASSWORD = ''
Set-Location 'C:\Employeemanagement'
java -cp 'backend/target/classes;backend/runtime-lib/*' com.example.employeesystem.EmployeeManagementApplication
