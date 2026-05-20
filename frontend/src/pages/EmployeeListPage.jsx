import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteEmployee, deleteEmployeeByName, getEmployees } from '../services/employeeService';

function EmployeeListPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteFirstName, setDeleteFirstName] = useState('');
  const [deleteLastName, setDeleteLastName] = useState('');

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const response = await getEmployees();
      setEmployees(response.data);
      setError('');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Could not load employees. Make sure the backend is running.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this employee?');
    if (!confirmed) {
      return;
    }

    try {
      await deleteEmployee(id);
      await loadEmployees();
    } catch (err) {
      const serverMessage = err.response?.data?.message;
      setError(serverMessage || 'Delete failed. Please try again.');
    }
  };

  const handleDeleteByName = async (event) => {
    event.preventDefault();

    if (!deleteFirstName.trim() || !deleteLastName.trim()) {
      setError('Please enter both first and last name.');
      return;
    }

    const confirmed = window.confirm(
      `Delete employee named ${deleteFirstName} ${deleteLastName}?`
    );
    if (!confirmed) {
      return;
    }

    try {
      await deleteEmployeeByName(deleteFirstName.trim(), deleteLastName.trim());
      setDeleteFirstName('');
      setDeleteLastName('');
      await loadEmployees();
      setError('');
    } catch (err) {
      const serverMessage = err.response?.data?.message;
      setError(serverMessage || 'Delete by name failed. Please try deleting by ID from the table.');
    }
  };

  return (
    <section className="card">
      <div className="section-heading section-heading--row">
        <div>
          <p className="section-heading__eyebrow">Employee Directory</p>
          <h2>All Employees</h2>
        </div>
        <Link to="/add" className="primary-button">
          Add New
        </Link>
      </div>

      <section className="card small-card">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Delete by Name</p>
          <h3>Remove employee by full name</h3>
        </div>
        <form className="delete-name-form" onSubmit={handleDeleteByName}>
          <label>
            First Name
            <input
              type="text"
              value={deleteFirstName}
              onChange={(event) => setDeleteFirstName(event.target.value)}
              placeholder="Enter first name"
            />
          </label>
          <label>
            Last Name
            <input
              type="text"
              value={deleteLastName}
              onChange={(event) => setDeleteLastName(event.target.value)}
              placeholder="Enter last name"
            />
          </label>
          <button type="submit" className="danger-button">
            Delete by Name
          </button>
        </form>
      </section>

      {error && <p className="banner banner--error">{error}</p>}
      {loading ? <p>Loading employees...</p> : null}

      {!loading && employees.length === 0 ? (
        <p className="empty-state">No employees found. Add your first employee to get started.</p>
      ) : null}

      {!loading && employees.length > 0 ? (
        <div className="table-wrapper">
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.firstName} {employee.lastName}</td>
                  <td>{employee.email}</td>
                  <td>{employee.department}</td>
                  <td>${employee.salary?.toLocaleString()}</td>
                  <td className="actions-cell">
                    <Link to={`/edit/${employee.id}`} className="secondary-button">
                      Edit
                    </Link>
                    <button
                      type="button"
                      className="danger-button"
                      onClick={() => handleDelete(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}

export default EmployeeListPage;
