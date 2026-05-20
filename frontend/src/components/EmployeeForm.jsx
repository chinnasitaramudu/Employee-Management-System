import { useEffect, useState } from 'react';

const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
  salary: ''
};

function EmployeeForm({ initialValues, onSubmit, submitLabel, title }) {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setFormData({
        firstName: initialValues.firstName || '',
        lastName: initialValues.lastName || '',
        email: initialValues.email || '',
        department: initialValues.department || '',
        salary: initialValues.salary ?? ''
      });
    }
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.firstName.trim()) nextErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) nextErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) nextErrors.email = 'Email is required';
    if (!formData.department.trim()) nextErrors.department = 'Department is required';
    if (formData.salary === '') nextErrors.salary = 'Salary is required';
    if (Number(formData.salary) < 0) nextErrors.salary = 'Salary must be positive or zero';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    await onSubmit({
      ...formData,
      salary: Number(formData.salary)
    });
  };

  return (
    <section className="card form-card">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Employee Form</p>
        <h2>{title}</h2>
      </div>

      <form className="employee-form" onSubmit={handleSubmit}>
        <label>
          First Name
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter first name"
          />
          {errors.firstName && <span className="error-text">{errors.firstName}</span>}
        </label>

        <label>
          Last Name
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter last name"
          />
          {errors.lastName && <span className="error-text">{errors.lastName}</span>}
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </label>

        <label>
          Department
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="Enter department"
          />
          {errors.department && <span className="error-text">{errors.department}</span>}
        </label>

        <label>
          Salary
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="Enter salary"
            min="0"
            step="0.01"
          />
          {errors.salary && <span className="error-text">{errors.salary}</span>}
        </label>

        <button type="submit" className="primary-button">
          {submitLabel}
        </button>
      </form>
    </section>
  );
}

export default EmployeeForm;

