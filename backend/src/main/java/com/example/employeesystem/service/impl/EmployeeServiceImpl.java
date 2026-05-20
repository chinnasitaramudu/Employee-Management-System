package com.example.employeesystem.service.impl;

import com.example.employeesystem.entity.Employee;
import com.example.employeesystem.exception.AmbiguousResourceException;
import com.example.employeesystem.exception.DuplicateResourceException;
import com.example.employeesystem.exception.ResourceNotFoundException;
import com.example.employeesystem.repository.EmployeeRepository;
import com.example.employeesystem.service.EmployeeService;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeServiceImpl(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Override
    public Employee createEmployee(Employee employee) {
        String normalizedEmail = normalize(employee.getEmail());
        if (employeeRepository.existsByEmail(normalizedEmail)) {
            throw new DuplicateResourceException("Employee with email " + normalizedEmail + " already exists");
        }

        employee.setFirstName(normalize(employee.getFirstName()));
        employee.setLastName(normalize(employee.getLastName()));
        employee.setEmail(normalizedEmail);
        employee.setDepartment(normalize(employee.getDepartment()));

        return employeeRepository.save(employee);
    }

    @Override
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    @Override
    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id " + id));
    }

    @Override
    public Employee updateEmployee(Long id, Employee employee) {
        Employee existingEmployee = getEmployeeById(id);

        String normalizedEmail = normalize(employee.getEmail());
        if (employeeRepository.existsByEmailAndIdNot(normalizedEmail, id)) {
            throw new DuplicateResourceException("Another employee already uses email " + normalizedEmail);
        }

        existingEmployee.setFirstName(normalize(employee.getFirstName()));
        existingEmployee.setLastName(normalize(employee.getLastName()));
        existingEmployee.setEmail(normalizedEmail);
        existingEmployee.setDepartment(normalize(employee.getDepartment()));
        existingEmployee.setSalary(employee.getSalary());

        return employeeRepository.save(existingEmployee);
    }

    @Override
    public void deleteEmployee(Long id) {
        Employee employee = getEmployeeById(id);
        employeeRepository.delete(employee);
    }

    @Override
    public void deleteEmployeeByName(String firstName, String lastName) {
        String normalizedFirstName = normalize(firstName);
        String normalizedLastName = normalize(lastName);

        List<Employee> matchingEmployees = employeeRepository
                .findAllByTrimmedFirstNameIgnoreCaseAndTrimmedLastNameIgnoreCase(
                        normalizedFirstName,
                        normalizedLastName
                );

        if (matchingEmployees.isEmpty()) {
            throw new ResourceNotFoundException(
                    "Employee not found with name " + normalizedFirstName + " " + normalizedLastName
            );
        }

        if (matchingEmployees.size() > 1) {
            throw new AmbiguousResourceException(
                    "More than one employee matches " + normalizedFirstName + " " + normalizedLastName
                            + ". Please delete by ID instead."
            );
        }

        employeeRepository.delete(matchingEmployees.get(0));
    }

    private String normalize(String value) {
        return value == null ? null : value.trim();
    }
}
