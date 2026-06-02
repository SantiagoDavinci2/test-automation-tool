package com.testautomation.repository;

import com.testautomation.model.TestSuite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TestSuiteRepository extends JpaRepository<TestSuite, Long> {

    List<TestSuite> findByStatus(TestSuite.SuiteStatus status);

    @Query("SELECT ts FROM TestSuite ts WHERE ts.name LIKE %:keyword%")
    List<TestSuite> searchByName(String keyword);

    @Query("SELECT COUNT(tc) FROM TestCase tc WHERE tc.testSuite.id = :suiteId")
    Long countTestCases(Long suiteId);
}
