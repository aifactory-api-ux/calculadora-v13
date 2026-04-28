# DEVELOPMENT PLAN: calculadora-v13

## 1. ARCHITECTURE OVERVIEW

**Project Type:**  
Frontend-only static web application (React 18 + Vite + TypeScript), no backend, no database, no authentication.

**Components:**
- **Calculator UI:** Responsive calculator interface with numeric buttons (0-9), operators (+, -), equals (=), and clear (C).
- **Display:** Shows current input, operands, operator, and result.
- **Logic:** Handles input, state transitions, and precise arithmetic for sum and subtract (including decimals).
- **Styling:** Minimal, high-contrast, responsive CSS for desktop and mobile.
- **Testing:** Unit tests for calculation logic and UI behavior.
- **Deployment:** Dockerized static site, deployable to any static hosting (e.g., Netlify, GitHub Pages).

**Folder Structure:**
```
frontend/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── components/
│   │   ├── Calculator.tsx
│   │   └── ResultDisplay.tsx
│   ├── styles/
│   │   └── main.css
├── public/
│   └── index.html
├── Dockerfile
├── vite.config.ts
├── tsconfig.json
└── tests/
    ├── Calculator.test.tsx
    └── ResultDisplay.test.tsx
```
**Root-level:**
- docker-compose.yml
- .env.example
- .gitignore
- .dockerignore
- run.sh
- README.md
- docs/architecture.md

## 2. ACCEPTANCE CRITERIA

1. **Calculator performs sum and subtract operations with 100% precision for integers and decimals (e.g., 0.1 + 0.2 = 0.3).**
2. **UI is responsive and usable on desktop and mobile, with clear display and accessible buttons.**
3. **Clear (C) button resets the calculator state and display to '0' at any time.**
4. **App loads in under 2 seconds on a 3G connection and works in all major browsers (Chrome, Firefox, Safari, Edge).**
5. **All calculation logic is covered by unit tests, including edge cases for floating point arithmetic.**
6. **App is deployable as a static site via Docker and accessible at the printed URL after running `./run.sh`.**

---

## TEAM SCOPE (MANDATORY — PARSED BY THE PIPELINE)
Every executable item MUST include exactly one line at the end of the item block (after Validation):
**Role:** <role_id> (<category>)

---

## 3. EXECUTABLE ITEMS

---

### ITEM 1: Foundation — shared types, interfaces, config, and utilities
**Goal:** Create all shared TypeScript types, calculation utility functions, and configuration constants for the calculator logic and UI.  
**Files to create:**
- frontend/src/types/calculator.ts (create) — TypeScript interfaces/types for calculator state and operations.
- frontend/src/utils/calculate.ts (create) — Utility functions for precise sum and subtract operations (handles floating point edge cases).
- frontend/src/config/constants.ts (create) — Shared constants (e.g., button labels, display defaults).
**Tests required:**
- frontend/tests/calculate.test.ts — Unit tests for calculation utility functions (sum, subtract, decimals).
**Dependencies:** None  
**Validation:**  
- Run `npm run test` in `frontend/` and verify all calculation utility tests pass (including 0.1 + 0.2 = 0.3).
**Role:** role-tl (technical_lead)

---

### ITEM 2: Calculator UI & Logic — React components and state management
**Goal:** Implement the calculator UI, state management, and user interaction logic using React 18 and TypeScript.  
**Files to create:**
- frontend/src/App.tsx (create) — Root component, manages calculator state and layout.
- frontend/src/components/Calculator.tsx (create) — Calculator UI: numeric buttons, operators (+, -), equals (=), clear (C), and input handling.
- frontend/src/components/ResultDisplay.tsx (create) — Display component for current input/result.
- frontend/src/styles/main.css (create) — Responsive, accessible CSS for calculator layout and buttons.
**Tests required:**
- frontend/tests/Calculator.test.tsx — UI tests: button presses, display updates, clear/reset, sum/subtract flows.
- frontend/tests/ResultDisplay.test.tsx — Display rendering tests.
**Dependencies:** Item 1  
**Validation:**  
- Run `npm run test` in `frontend/` and verify all UI and logic tests pass.
- Manual: Start app, verify correct behavior for all calculator flows (including edge cases).
**Role:** role-fe (frontend_developer)

---

### ITEM 3: Frontend Entry Point & Static Site Build
**Goal:** Set up the React/Vite entry point, HTML template, and build configuration for static deployment.  
**Files to create:**
- frontend/src/main.tsx (create) — React entry point, renders `<App />`.
- frontend/public/index.html (create) — HTML5 entry point for the app.
- frontend/vite.config.ts (create) — Vite configuration for build and dev.
- frontend/tsconfig.json (create) — TypeScript configuration (strict mode).
- frontend/Dockerfile (create) — Multi-stage Dockerfile: build static site, serve with nginx or Vite preview, non-root user.
**Tests required:**  
- Build and run the Docker image, verify the app is served and accessible.
**Dependencies:** Item 1, Item 2  
**Validation:**  
- Run `docker build -t calculadora-frontend ./frontend` and `docker run -p 3000:80 calculadora-frontend`, then access at `http://localhost:3000` and verify the calculator works.
**Role:** role-fe (frontend_developer)

---

### ITEM 4: Infrastructure & Deployment
**Goal:** Provide complete local orchestration and deployment scripts for the static frontend app.  
**Files to create:**
- docker-compose.yml (create) — Defines frontend service with healthcheck, exposes port 3000.
- .env.example (create) — Documents all environment variables (if any, e.g., VITE_API_URL placeholder).
- .gitignore (create) — Excludes node_modules, dist, .env, etc.
- .dockerignore (create) — Excludes node_modules, .git, dist, logs.
- run.sh (create) — Validates Docker, builds, starts, waits for healthy, prints access URL.
- README.md (create) — Setup, run, test, and deployment instructions.
- docs/architecture.md (create) — System/component diagram and descriptions.
**Dependencies:** Item 3  
**Validation:**  
- Run `./run.sh` from project root; after completion, app is accessible at printed URL, calculator works, and all tests pass.
**Role:** role-devops (devops_support)

---

**END OF PLAN**