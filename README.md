# 🧪 Test Automation Tool

A full-stack developer tool that helps teams **generate, manage, and monitor automated tests** across their codebase — powered by AI suggestions and real-time analytics.

Built with: **Java (Spring Boot)** · **TypeScript + React** · **Playwright** · **PostgreSQL**

---

## 📸 Features

- ✅ **Test case management** — create, edit, and organize test suites
- 📊 **Dashboard** — real-time test run statistics and coverage metrics
- 🤖 **AI-assisted suggestions** — hints for improving test coverage (via Claude API)
- 🔁 **CI/CD integration** — GitHub Actions workflow included
- 🎭 **E2E testing** — full Playwright test suite for the frontend

---

## 🏗️ Architecture

```
test-automation-tool/
├── backend/              # Java Spring Boot REST API
│   └── src/main/java/com/testautomation/
│       ├── controller/   # REST endpoints
│       ├── service/      # Business logic
│       ├── model/        # JPA entities
│       └── repository/   # Data access layer
├── frontend/             # TypeScript + React SPA
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── pages/        # Route-level pages
│       └── types/        # TypeScript interfaces
├── playwright-tests/     # E2E test suite
│   └── tests/
└── .github/workflows/    # CI/CD pipelines
```

---

## 🚀 Getting Started

### Prerequisites

- Java 17+
- Node.js 18+
- PostgreSQL 14+

### Backend

```bash
cd backend
./mvnw spring-boot:run
# API runs at http://localhost:8080
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# App runs at http://localhost:5173
```

### Playwright Tests

```bash
cd playwright-tests
npm install
npx playwright install
npx playwright test
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/test-suites` | List all test suites |
| POST | `/api/test-suites` | Create a new test suite |
| GET | `/api/test-suites/{id}` | Get suite details |
| PUT | `/api/test-suites/{id}` | Update a test suite |
| DELETE | `/api/test-suites/{id}` | Delete a test suite |
| POST | `/api/test-runs` | Trigger a test run |
| GET | `/api/test-runs/{id}/results` | Get run results |
| GET | `/api/metrics/coverage` | Get coverage metrics |

---

## 🧠 AI Integration

This tool integrates with the **Claude API** to provide test improvement suggestions. Set your API key in `backend/src/main/resources/application.properties`:

```properties
claude.api.key=your_key_here
```

---

## 🧪 Running Tests

```bash
# Backend unit tests
cd backend && ./mvnw test

# Frontend unit tests
cd frontend && npm test

# E2E tests (requires running app)
cd playwright-tests && npx playwright test

# E2E tests with UI
cd playwright-tests && npx playwright test --ui
```

---

## 🔧 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Backend | Java 17, Spring Boot 3 | REST API |
| Database | PostgreSQL + JPA/Hibernate | Persistence |
| Frontend | TypeScript, React 18, Vite | SPA |
| Styling | Tailwind CSS | UI |
| E2E Testing | Playwright | Browser automation |
| CI/CD | GitHub Actions | Automation |

---

## 👤 Author

**Santiago Ghiano**  
[github.com/SantiagoDavinci2](https://github.com/SantiagoDavinci2)  
santiago.ghiano@davinci.edu.ar
