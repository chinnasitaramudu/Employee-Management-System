import { NavLink, Route, Routes } from 'react-router-dom';
import EmployeeListPage from './pages/EmployeeListPage';
import AddEmployeePage from './pages/AddEmployeePage';
import EditEmployeePage from './pages/EditEmployeePage';

function App() {
  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero__content">
          <p className="eyebrow">Full Stack Practice Project</p>
          <h1>Employee Management System</h1>
          <p className="hero__text">
            Manage employee records with a Spring Boot REST API and a React frontend.
          </p>
          <nav className="nav-links">
            <NavLink to="/" end className="nav-button">
              Employees
            </NavLink>
            <NavLink to="/add" className="nav-button">
              Add Employee
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<EmployeeListPage />} />
          <Route path="/add" element={<AddEmployeePage />} />
          <Route path="/edit/:id" element={<EditEmployeePage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

