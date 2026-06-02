package com.testautomation.controller;

import com.testautomation.model.TestSuite;
import com.testautomation.service.TestSuiteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/test-suites")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class TestSuiteController {

    private final TestSuiteService testSuiteService;

    @GetMapping
    public ResponseEntity<List<TestSuite>> findAll() {
        return ResponseEntity.ok(testSuiteService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TestSuite> findById(@PathVariable Long id) {
        return ResponseEntity.ok(testSuiteService.findById(id));
    }

    @PostMapping
    public ResponseEntity<TestSuite> create(@Valid @RequestBody TestSuite testSuite) {
        return ResponseEntity.status(HttpStatus.CREATED).body(testSuiteService.create(testSuite));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TestSuite> update(@PathVariable Long id,
                                             @Valid @RequestBody TestSuite testSuite) {
        return ResponseEntity.ok(testSuiteService.update(id, testSuite));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        testSuiteService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<TestSuite>> findByStatus(@PathVariable TestSuite.SuiteStatus status) {
        return ResponseEntity.ok(testSuiteService.findByStatus(status));
    }
}
