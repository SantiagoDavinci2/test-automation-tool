package com.testautomation.controller;

import com.testautomation.service.MetricsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/metrics")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class MetricsController {

    private final MetricsService metricsService;

    @GetMapping("/coverage")
    public ResponseEntity<Map<String, Object>> getCoverage() {
        return ResponseEntity.ok(metricsService.getCoverageMetrics());
    }
}
