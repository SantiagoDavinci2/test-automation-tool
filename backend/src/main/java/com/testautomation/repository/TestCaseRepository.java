package com.testautomation.repository;

import com.testautomation.model.TestCase;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TestCaseRepository extends JpaRepository<TestCase, Long> {

    List<TestCase> findByTestSuiteId(Long suiteId);

    List<TestCase> findByStatus(TestCase.TestStatus status);

    @Query("SELECT COUNT(tc) FROM TestCase tc WHERE tc.status = 'PASSING'")
    Long countPassing();

    @Query("SELECT COUNT(tc) FROM TestCase tc WHERE tc.status = 'FAILING'")
    Long countFailing();
}
