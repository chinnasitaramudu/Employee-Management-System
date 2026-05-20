package com.example.employeesystem.controller;

import com.example.employeesystem.dto.DeleteEmployeeByNameRequest;
import com.example.employeesystem.entity.Employee;
import com.example.employeesystem.service.EmployeeService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Employee createEmployee(@Valid @RequestBody Employee employee) {
        return employeeService.createEmployee(employee);
    }

    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Long id) {
        return employeeService.getEmployeeById(id);
    }

    @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable Long id, @Valid @RequestBody Employee employee) {
        return employeeService.updateEmployee(id, employee);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
    }

    @DeleteMapping("/name/{firstName}/{lastName}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteEmployeeByName(@PathVariable String firstName, @PathVariable String lastName) {
        employeeService.deleteEmployeeByName(firstName, lastName);
    }

    @DeleteMapping("/name")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteEmployeeByNameQuery(@RequestParam String firstName, @RequestParam String lastName) {
        employeeService.deleteEmployeeByName(firstName, lastName);
    }

    @PostMapping("/delete-by-name")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteEmployeeByName(@Valid @RequestBody DeleteEmployeeByNameRequest request) {
        employeeService.deleteEmployeeByName(request.getFirstName(), request.getLastName());
    }
}

