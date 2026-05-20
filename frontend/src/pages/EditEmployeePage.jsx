import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { getEmployeeById, updateEmployee } from '../services/employeeService';

function EditEmployeePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        const response = await getEmployeeById(id);
        setEmployee(response.data);
      } catch (err) {
        setError('Could not load employee details.');
      } finally {
        setLoading(false);
      }
    };

    loadEmployee();
  }, [id]);

  const handleUpdate = async (updatedEmployee) => {
    try {
      await updateEmployee(id, updatedEmployee);
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Could not update employee. Check the form and try again.'
      );
    }
  };

  if (loading) {
    return <p>Loading employee details...</p>;
  }

  return (
    <>
      {error && <p className="banner banner--error">{error}</p>}
      <EmployeeForm
        title="Edit Employee"
        submitLabel="Update Employee"
        initialValues={employee}
        onSubmit={handleUpdate}
      />
    </>
  );
}

export default EditEmployeePage;

