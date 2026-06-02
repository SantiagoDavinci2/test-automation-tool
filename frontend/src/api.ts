import axios from "axios";
import type { TestSuite, CoverageMetrics, CreateSuitePayload } from "../types";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" },
});

// ── Test Suites ──────────────────────────────────────────────
export const getSuites = (): Promise<TestSuite[]> =>
  api.get<TestSuite[]>("/test-suites").then((r) => r.data);

export const getSuiteById = (id: number): Promise<TestSuite> =>
  api.get<TestSuite>(`/test-suites/${id}`).then((r) => r.data);

export const createSuite = (payload: CreateSuitePayload): Promise<TestSuite> =>
  api.post<TestSuite>("/test-suites", payload).then((r) => r.data);

export const updateSuite = (
  id: number,
  payload: Partial<CreateSuitePayload>
): Promise<TestSuite> =>
  api.put<TestSuite>(`/test-suites/${id}`, payload).then((r) => r.data);

export const deleteSuite = (id: number): Promise<void> =>
  api.delete(`/test-suites/${id}`).then(() => undefined);

// ── Metrics ──────────────────────────────────────────────────
export const getCoverageMetrics = (): Promise<CoverageMetrics> =>
  api.get<CoverageMetrics>("/metrics/coverage").then((r) => r.data);
