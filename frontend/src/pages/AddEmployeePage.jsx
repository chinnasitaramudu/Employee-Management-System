import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { createEmployee } from '../services/employeeService';

function AddEmployeePage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleCreate = async (employee) => {
    try {
      await createEmployee(employee);
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Could not create employee. Check the form and try again.'
      );
    }
  };

  return (
    <>
      {error && <p className="banner banner--error">{error}</p>}
      <EmployeeForm
        title="Add Employee"
        submitLabel="Save Employee"
        onSubmit={handleCreate}
      />
    </>
  );
}

export default AddEmployeePage;

