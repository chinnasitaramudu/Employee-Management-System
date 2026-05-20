# Full Stack Employee Management System

This project is a beginner-friendly full stack Employee Management System built from scratch with:

- Frontend: React + Vite
- Backend: Spring Boot
- Database: MySQL
- API style: REST with JSON

## 1. Project Folder Structure

```text
c:\Employeemanagement
|-- backend
|   |-- pom.xml
|   `-- src
|       `-- main
|           |-- java
|           |   `-- com/example/employeesystem
|           |       |-- EmployeeManagementApplication.java
|           |       |-- config
|           |       |   `-- CorsConfig.java
|           |       |-- controller
|           |       |   `-- EmployeeController.java
|           |       |-- entity
|           |       |   `-- Employee.java
|           |       |-- exception
|           |       |   |-- DuplicateResourceException.java
|           |       |   |-- ErrorResponse.java
|           |       |   |-- GlobalExceptionHandler.java
|           |       |   `-- ResourceNotFoundException.java
|           |       |-- repository
|           |       |   `-- EmployeeRepository.java
|           |       `-- service
|           |           |-- EmployeeService.java
|           |           `-- impl
|           |               `-- EmployeeServiceImpl.java
|           `-- resources
|               `-- application.properties
|-- database
|   `-- employee_management.sql
|-- frontend
|   |-- index.html
|   |-- package.json
|   |-- vite.config.js
|   `-- src
|       |-- App.jsx
|       |-- index.css
|       |-- main.jsx
|       |-- components
|       |   `-- EmployeeForm.jsx
|       |-- pages
|       |   |-- AddEmployeePage.jsx
|       |   |-- EditEmployeePage.jsx
|       |   `-- EmployeeListPage.jsx
|       `-- services
|           `-- employeeService.js
`-- README.md
```

## 2. Backend Explanation

### Step 1: Create the Spring Boot project

The backend is inside the `backend` folder. It uses Maven and the standard Spring Boot layered architecture:

- `entity`: Maps Java classes to database tables.
- `repository`: Talks directly to the database using JPA.
- `service`: Contains business logic.
- `controller`: Exposes REST APIs to the frontend.
- `exception`: Handles errors in a clean way.
- `config`: Stores backend configuration such as CORS.

If you want to recreate the backend from Spring Initializr yourself, these are the usual choices:

- Project: Maven
- Language: Java
- Spring Boot: 3.x
- Group: `com.example`
- Artifact: `employee-management-backend`
- Dependencies:
  - Spring Web
  - Spring Data JPA
  - Validation
  - MySQL Driver

### Step 2: Understand the Employee entity

The `Employee` class represents one row in the `employees` table. It includes:

- `id`: Primary key, auto-generated
- `firstName`
- `lastName`
- `email`
- `department`
- `salary`

Validation annotations like `@NotBlank`, `@Email`, and `@PositiveOrZero` ensure invalid data is rejected before it reaches the database.

### Step 3: Repository layer

`EmployeeRepository` extends `JpaRepository<Employee, Long>`.

That gives you many ready-made methods such as:

- `save()`
- `findAll()`
- `findById()`
- `delete()`

It also adds custom checks for duplicate emails.

### Step 4: Service layer

`EmployeeService` defines what operations are available.

`EmployeeServiceImpl` implements the actual logic:

- Create employee
- Get all employees
- Get employee by ID
- Update employee
- Delete employee

This is where duplicate email checks and not-found checks happen.

### Step 5: Controller layer

`EmployeeController` maps HTTP requests to Java methods:

- `POST /api/employees` -> create
- `GET /api/employees` -> get all
- `GET /api/employees/{id}` -> get one
- `PUT /api/employees/{id}` -> update
- `DELETE /api/employees/{id}` -> delete

`@Valid` is used on request bodies so Spring automatically triggers validation.

### Step 6: Exception handling

`GlobalExceptionHandler` makes backend errors easier to understand.

Examples:

- If an employee ID does not exist -> returns `404 Not Found`
- If email already exists -> returns `409 Conflict`
- If validation fails -> returns `400 Bad Request`

This is much cleaner than returning raw stack traces.

### Step 7: CORS

The React frontend runs on `http://localhost:5173`.

`CorsConfig` allows requests from that origin so the browser does not block frontend-to-backend communication.

## 3. Database Setup

### MySQL table creation query

Run the SQL in `database/employee_management.sql`.

It will:

- Create the database `employee_management_db`
- Create the `employees` table
- Insert sample employee records

### application.properties

The backend configuration file is:

`backend/src/main/resources/application.properties`

Important values:

- `spring.datasource.url`
- `spring.datasource.username`
- `spring.datasource.password`
- `spring.jpa.hibernate.ddl-auto=update`

Before running the backend, update this line:

```properties
spring.datasource.password=your_mysql_password
```

## 4. Frontend Explanation

### Step 1: Vite structure

The frontend lives inside `frontend`.

Main files:

- `main.jsx`: Entry point
- `App.jsx`: Layout and routing
- `pages/`: Route-level pages
- `components/`: Reusable UI parts
- `services/employeeService.js`: Axios API calls

If you want to recreate the frontend from the command line yourself, the standard Vite setup command is:

```bash
npm create vite@latest frontend -- --template react
```

Then install the required packages:

```bash
cd frontend
npm install
npm install axios react-router-dom
```

### Step 2: Routing

The app uses React Router with these routes:

- `/` -> Employee list page
- `/add` -> Add employee form
- `/edit/:id` -> Edit employee form

### Step 3: Axios service

`employeeService.js` centralizes all API calls:

- `getEmployees()`
- `getEmployeeById(id)`
- `createEmployee(employee)`
- `updateEmployee(id, employee)`
- `deleteEmployee(id)`

This is better than writing Axios code inside every component.

### Step 4: Hooks

The frontend uses React Hooks:

- `useState`: Stores form data, employees, loading state, error messages
- `useEffect`: Loads data when pages open

### Step 5: Pages

`EmployeeListPage.jsx`

- Fetches all employees
- Displays data in a table
- Lets user delete or edit an employee

`AddEmployeePage.jsx`

- Shows the reusable employee form
- Sends `POST` request

`EditEmployeePage.jsx`

- Fetches one employee by ID
- Pre-fills the form
- Sends `PUT` request

### Step 6: Reusable form

`EmployeeForm.jsx` is shared by both Add and Edit pages.

Benefits:

- Avoids duplicate JSX
- Keeps validation logic in one place
- Makes maintenance easier

### Step 7: Styling

`index.css` contains simple clean styling:

- Hero section
- Card layout
- Responsive form
- Table styles
- Buttons and error states

## 5. Full Source Code File by File

Read these files in this order if you are learning:

### Backend

1. `backend/pom.xml`
2. `backend/src/main/java/com/example/employeesystem/EmployeeManagementApplication.java`
3. `backend/src/main/java/com/example/employeesystem/entity/Employee.java`
4. `backend/src/main/java/com/example/employeesystem/repository/EmployeeRepository.java`
5. `backend/src/main/java/com/example/employeesystem/service/EmployeeService.java`
6. `backend/src/main/java/com/example/employeesystem/service/impl/EmployeeServiceImpl.java`
7. `backend/src/main/java/com/example/employeesystem/controller/EmployeeController.java`
8. `backend/src/main/java/com/example/employeesystem/config/CorsConfig.java`
9. `backend/src/main/java/com/example/employeesystem/exception/ResourceNotFoundException.java`
10. `backend/src/main/java/com/example/employeesystem/exception/DuplicateResourceException.java`
11. `backend/src/main/java/com/example/employeesystem/exception/ErrorResponse.java`
12. `backend/src/main/java/com/example/employeesystem/exception/GlobalExceptionHandler.java`
13. `backend/src/main/resources/application.properties`

### Frontend

1. `frontend/package.json`
2. `frontend/index.html`
3. `frontend/vite.config.js`
4. `frontend/src/main.jsx`
5. `frontend/src/App.jsx`
6. `frontend/src/services/employeeService.js`
7. `frontend/src/components/EmployeeForm.jsx`
8. `frontend/src/pages/EmployeeListPage.jsx`
9. `frontend/src/pages/AddEmployeePage.jsx`
10. `frontend/src/pages/EditEmployeePage.jsx`
11. `frontend/src/index.css`

### Database

1. `database/employee_management.sql`

## 6. How to Run the Project

### Start MySQL

Make sure your MySQL server is running.

### Create the database

Run:

```sql
SOURCE c:/Employeemanagement/database/employee_management.sql;
```

Or copy the SQL into MySQL Workbench and execute it.

### Configure backend credentials

Open:

`backend/src/main/resources/application.properties`

Update:

```properties
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

### Run the backend

Because Maven is not installed in this workspace, install Maven first or open the backend in an IDE like IntelliJ IDEA or Spring Tools Suite.

Then run:

```bash
cd backend
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### Create the frontend app dependencies

Open a terminal in `frontend` and run:

```bash
npm install
```

If PowerShell blocks `npm`, use:

```bash
npm.cmd install
```

### Run the frontend

```bash
cd frontend
npm run dev
```

If PowerShell blocks `npm`, use:

```bash
npm.cmd run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 7. API Testing Examples

### Create employee

```http
POST /api/employees
Content-Type: application/json

{
  "firstName": "Neha",
  "lastName": "Reddy",
  "email": "neha.reddy@example.com",
  "department": "Finance",
  "salary": 72000
}
```

### Get all employees

```http
GET /api/employees
```

### Get employee by ID

```http
GET /api/employees/1
```

### Update employee

```http
PUT /api/employees/1
Content-Type: application/json

{
  "firstName": "Neha",
  "lastName": "Reddy",
  "email": "neha.reddy@example.com",
  "department": "Operations",
  "salary": 76000
}
```

### Delete employee

```http
DELETE /api/employees/1
```

## 8. Common Errors and Fixes

### 1. `Communications link failure`

Cause:

- MySQL server is not running
- Wrong port
- Wrong username or password

Fix:

- Start MySQL
- Recheck `application.properties`
- Confirm database name is `employee_management_db`

### 2. `Access denied for user`

Cause:

- Wrong MySQL username or password

Fix:

- Update:

```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 3. `Duplicate entry for key 'email'`

Cause:

- Two employees are using the same email address

Fix:

- Use a unique email for each employee

### 4. CORS error in browser

Cause:

- Frontend URL is not allowed by backend

Fix:

- Check `CorsConfig.java`
- Confirm the frontend is running on `http://localhost:5173`

### 5. `404 Not Found` for edit or get by id

Cause:

- Employee ID does not exist

Fix:

- Use an existing ID from the employee list

### 6. `npm is disabled` in PowerShell

Cause:

- PowerShell execution policy blocks `npm.ps1`

Fix:

- Use `npm.cmd install`
- Use `npm.cmd run dev`

### 7. `mvn is not recognized`

Cause:

- Maven is not installed or not added to PATH

Fix:

- Install Maven
- Add Maven `bin` folder to PATH
- Restart terminal

## 9. What You Learn From This Project

By studying and running this project, you practice:

- Entity mapping with JPA
- REST API design in Spring Boot
- Service and repository layers
- Validation and exception handling
- React Hooks
- React Router
- Axios API calls
- Frontend and backend integration
- MySQL setup

## 10. Suggested Learning Order

1. Read the `Employee` entity first.
2. Read the repository and service files next.
3. Read the controller and exception handler.
4. Start the backend and test APIs with Postman.
5. Read the React pages and the reusable form.
6. Run the frontend and test CRUD operations from the browser.
