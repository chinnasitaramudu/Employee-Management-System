package com.example.employeesystem.repository;

import com.example.employeesystem.entity.Employee;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    Optional<Employee> findByEmail(String email);
    Optional<Employee> findByFirstNameAndLastName(String firstName, String lastName);
    Optional<Employee> findByFirstNameIgnoreCaseAndLastNameIgnoreCase(String firstName, String lastName);

    @Query("SELECT e FROM Employee e "
            + "WHERE TRIM(UPPER(e.firstName)) = TRIM(UPPER(:firstName)) "
            + "AND TRIM(UPPER(e.lastName)) = TRIM(UPPER(:lastName))")
    List<Employee> findAllByTrimmedFirstNameIgnoreCaseAndTrimmedLastNameIgnoreCase(
            @Param("firstName") String firstName,
            @Param("lastName") String lastName
    );

    List<Employee> findAllByFirstNameIgnoreCaseAndLastNameIgnoreCase(String firstName, String lastName);
    boolean existsByEmail(String email);
    boolean existsByEmailAndIdNot(String email, Long id);
}
