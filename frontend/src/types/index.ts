export interface TestSuite {
  id: number;
  name: string;
  description: string;
  status: "ACTIVE" | "ARCHIVED" | "DRAFT";
  createdAt: string;
  updatedAt: string;
  testCases: TestCase[];
}

export interface TestCase {
  id: number;
  title: string;
  description: string;
  steps: string;
  status: "PENDING" | "PASSING" | "FAILING" | "SKIPPED";
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  lastRunAt: string | null;
  createdAt: string;
}

export interface CoverageMetrics {
  totalTests: number;
  passing: number;
  failing: number;
  pending: number;
  totalSuites: number;
  passRate: number;
}

export interface CreateSuitePayload {
  name: string;
  description: string;
  status?: "ACTIVE" | "DRAFT";
}
