package com.example.employeesystem.service;

import com.example.employeesystem.entity.Employee;
import java.util.List;

public interface EmployeeService {
    Employee createEmployee(Employee employee);
    List<Employee> getAllEmployees();
    Employee getEmployeeById(Long id);
    Employee updateEmployee(Long id, Employee employee);
    void deleteEmployee(Long id);
    void deleteEmployeeByName(String firstName, String lastName);
}

