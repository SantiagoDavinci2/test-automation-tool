package com.testautomation.service;

import com.testautomation.repository.TestCaseRepository;
import com.testautomation.repository.TestSuiteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class MetricsService {

    private final TestCaseRepository testCaseRepository;
    private final TestSuiteRepository testSuiteRepository;

    public Map<String, Object> getCoverageMetrics() {
        long total = testCaseRepository.count();
        long passing = testCaseRepository.countPassing();
        long failing = testCaseRepository.countFailing();
        long suites = testSuiteRepository.count();

        double passRate = total > 0 ? (double) passing / total * 100 : 0;

        Map<String, Object> metrics = new HashMap<>();
        metrics.put("totalTests", total);
        metrics.put("passing", passing);
        metrics.put("failing", failing);
        metrics.put("pending", total - passing - failing);
        metrics.put("totalSuites", suites);
        metrics.put("passRate", Math.round(passRate * 10.0) / 10.0);

        return metrics;
    }
}
