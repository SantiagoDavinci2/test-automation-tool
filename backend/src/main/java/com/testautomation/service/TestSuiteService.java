package com.testautomation.service;

import com.testautomation.model.TestSuite;
import com.testautomation.repository.TestSuiteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class TestSuiteService {

    private final TestSuiteRepository testSuiteRepository;

    public List<TestSuite> findAll() {
        return testSuiteRepository.findAll();
    }

    public TestSuite findById(Long id) {
        return testSuiteRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("TestSuite not found with id: " + id));
    }

    @Transactional
    public TestSuite create(TestSuite testSuite) {
        return testSuiteRepository.save(testSuite);
    }

    @Transactional
    public TestSuite update(Long id, TestSuite updates) {
        TestSuite existing = findById(id);
        existing.setName(updates.getName());
        existing.setDescription(updates.getDescription());
        existing.setStatus(updates.getStatus());
        return testSuiteRepository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        if (!testSuiteRepository.existsById(id)) {
            throw new NoSuchElementException("TestSuite not found with id: " + id);
        }
        testSuiteRepository.deleteById(id);
    }

    public List<TestSuite> findByStatus(TestSuite.SuiteStatus status) {
        return testSuiteRepository.findByStatus(status);
    }
}
