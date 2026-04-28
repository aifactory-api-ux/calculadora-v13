# SPEC.md

## 1. TECHNOLOGY STACK

- **Backend**
  - Java 17 (OpenJDK 17)
  - Spring Boot 3.2.0
  - Spring Web
  - Spring Security (JWT)
  - Spring Data JPA
  - PostgreSQL 15
  - Redis (Jedis or Lettuce client)
  - Maven 3.9.x

- **Frontend**
  - React 18.2.0
  - Vite 4.x (for build tooling)
  - TypeScript 5.2.x
  - HTML5, CSS3

- **Infrastructure**
  - Docker 24.x
  - Docker Compose 2.x
  - AWS ECS Fargate
  - AWS CloudFront
  - AWS Application Load Balancer (ALB)
  - AWS API Gateway
  - GitHub Actions (CI/CD)

---

## 2. DATA CONTRACTS

### Backend (Java, Spring Boot — DTOs)

```java
// src/main/java/com/calculadora/dto/CalculationRequest.java
public class CalculationRequest {
    private String operation; // "sum" or "subtract"
    private double operand1;
    private double operand2;
    // getters and setters
}

// src/main/java/com/calculadora/dto/CalculationResponse.java
public class CalculationResponse {
    private double result;
    private String operation;
    private double operand1;
    private double operand2;
    private String calculationId;
    private String timestamp; // ISO 8601
    // getters and setters
}

// src/main/java/com/calculadora/dto/AuthRequest.java
public class AuthRequest {
    private String username;
    private String password;
    // getters and setters
}

// src/main/java/com/calculadora/dto/AuthResponse.java
public class AuthResponse {
    private String token;
    private String expiresAt; // ISO 8601
    // getters and setters
}
```

### Frontend (TypeScript interfaces)

```typescript
// src/types/calculation.ts
export interface CalculationRequest {
  operation: "sum" | "subtract";
  operand1: number;
  operand2: number;
}

export interface CalculationResponse {
  result: number;
  operation: "sum" | "subtract";
  operand1: number;
  operand2: number;
  calculationId: string;
  timestamp: string; // ISO 8601
}

// src/types/auth.ts
export interface AuthRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  expiresAt: string; // ISO 8601
}
```

---

## 3. API ENDPOINTS

### Auth Service

#### POST /api/auth/login

- **Request Body:** `AuthRequest`
- **Response:** `AuthResponse`

```json
// Request
{
  "username": "user1",
  "password": "password123"
}

// Response
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresAt": "2024-06-30T12:34:56Z"
}
```

---

### Calculator Service

#### POST /api/calculate

- **Headers:** `Authorization: Bearer <JWT>`
- **Request Body:** `CalculationRequest`
- **Response:** `CalculationResponse`

```json
// Request
{
  "operation": "sum",
  "operand1": 5,
  "operand2": 3
}

// Response
{
  "result": 8,
  "operation": "sum",
  "operand1": 5,
  "operand2": 3,
  "calculationId": "c9e1f7b2-2f4a-4a1e-9e7c-1b2e3f4a5b6c",
  "timestamp": "2024-06-30T12:34:56Z"
}
```

---

## 4. FILE STRUCTURE

### PORT TABLE

| Service             | Listening Port | Path                        |
|---------------------|---------------|-----------------------------|
| auth-service        | 8001          | backend/auth-service/       |
| calculator-service  | 8002          | backend/calculator-service/ |

### SHARED MODULES

| Shared path           | Imported by services                  |
|-----------------------|--------------------------------------|
| backend/shared/       | auth-service, calculator-service     |

---

### File Tree

```
.
├── docker-compose.yml                # Orchestrates all services and dependencies
├── .env.example                     # Template for environment variables
├── .gitignore                       # Git ignore rules
├── README.md                        # Project documentation
├── run.sh                           # Root startup script for local development
├── backend/
│   ├── shared/                      # Shared Java modules (DTOs, utils)
│   │   ├── src/
│   │   │   └── main/java/com/calculadora/dto/ # Shared DTOs
│   │   │       ├── CalculationRequest.java
│   │   │       ├── CalculationResponse.java
│   │   │       ├── AuthRequest.java
│   │   │       └── AuthResponse.java
│   │   └── pom.xml                  # Maven module descriptor
│   ├── auth-service/
│   │   ├── Dockerfile               # Docker build for auth-service (EXPOSE 8001)
│   │   ├── src/
│   │   │   └── main/java/com/calculadora/auth/
│   │   │       ├── AuthApplication.java
│   │   │       ├── controller/
│   │   │       │   └── AuthController.java
│   │   │       ├── service/
│   │   │       │   └── AuthService.java
│   │   │       └── config/
│   │   │           └── SecurityConfig.java
│   │   └── pom.xml
│   ├── calculator-service/
│   │   ├── Dockerfile               # Docker build for calculator-service (EXPOSE 8002)
│   │   ├── src/
│   │   │   └── main/java/com/calculadora/calculator/
│   │   │       ├── CalculatorApplication.java
│   │   │       ├── controller/
│   │   │       │   └── CalculatorController.java
│   │   │       ├── service/
│   │   │       │   └── CalculatorService.java
│   │   │       ├── repository/
│   │   │       │   └── CalculationRepository.java
│   │   │       └── config/
│   │   │           └── RedisConfig.java
│   │   └── pom.xml
│   └── pom.xml                      # Parent Maven descriptor
├── frontend/
│   ├── Dockerfile                   # Docker build for frontend (static site)
│   ├── public/
│   │   └── index.html               # HTML entry point
│   ├── src/
│   │   ├── main.tsx                 # React entry point
│   │   ├── App.tsx                  # Root React component
│   │   ├── components/
│   │   │   ├── Calculator.tsx       # Calculator UI component
│   │   │   ├── ResultDisplay.tsx    # Displays calculation result
│   │   │   └── LoginForm.tsx        # User login form
│   │   ├── hooks/
│   │   │   ├── useAuth.ts           # Auth state and actions
│   │   │   └── useCalculator.ts     # Calculator state and actions
│   │   ├── types/
│   │   │   ├── calculation.ts       # CalculationRequest, CalculationResponse
│   │   │   └── auth.ts              # AuthRequest, AuthResponse
│   │   └── styles/
│   │       └── main.css             # Global styles
│   ├── vite.config.ts               # Vite configuration
│   └── tsconfig.json                # TypeScript configuration
└── .github/
    └── workflows/
        └── ci-cd.yml                # GitHub Actions pipeline
```

---

## 5. ENVIRONMENT VARIABLES

| Name                        | Type    | Description                                             | Example Value                        |
|-----------------------------|---------|---------------------------------------------------------|--------------------------------------|
| POSTGRES_HOST               | string  | PostgreSQL hostname                                     | postgres                             |
| POSTGRES_PORT               | int     | PostgreSQL port                                         | 5432                                 |
| POSTGRES_DB                 | string  | PostgreSQL database name                                | calculadora                          |
| POSTGRES_USER               | string  | PostgreSQL username                                     | calculadora_user                     |
| POSTGRES_PASSWORD           | string  | PostgreSQL password                                     | supersecretpassword                  |
| REDIS_HOST                  | string  | Redis hostname                                          | redis                                |
| REDIS_PORT                  | int     | Redis port                                              | 6379                                 |
| JWT_SECRET                  | string  | Secret key for JWT signing                              | myjwtsecretkey                       |
| JWT_EXPIRATION_MINUTES      | int     | JWT token expiration in minutes                         | 60                                   |
| AUTH_SERVICE_PORT           | int     | Port for auth-service                                   | 8001                                 |
| CALCULATOR_SERVICE_PORT     | int     | Port for calculator-service                             | 8002                                 |
| SPRING_PROFILES_ACTIVE      | string  | Spring Boot profile                                     | prod                                 |
| REACT_APP_API_BASE_URL      | string  | Base URL for API requests from frontend                 | https://api.calculadora.com          |

---

## 6. IMPORT CONTRACTS

### Backend (Java)

- Shared DTOs:
  - `import com.calculadora.dto.CalculationRequest;`
  - `import com.calculadora.dto.CalculationResponse;`
  - `import com.calculadora.dto.AuthRequest;`
  - `import com.calculadora.dto.AuthResponse;`

- Auth Service:
  - `import com.calculadora.auth.controller.AuthController;`
  - `import com.calculadora.auth.service.AuthService;`
  - `import com.calculadora.auth.config.SecurityConfig;`

- Calculator Service:
  - `import com.calculadora.calculator.controller.CalculatorController;`
  - `import com.calculadora.calculator.service.CalculatorService;`
  - `import com.calculadora.calculator.repository.CalculationRepository;`
  - `import com.calculadora.calculator.config.RedisConfig;`

### Frontend (TypeScript)

- Calculation types:
  - `import { CalculationRequest, CalculationResponse } from '../types/calculation';`
- Auth types:
  - `import { AuthRequest, AuthResponse } from '../types/auth';`
- Auth hook:
  - `import { useAuth } from '../hooks/useAuth';`
- Calculator hook:
  - `import { useCalculator } from '../hooks/useCalculator';`
- Components:
  - `import Calculator from './components/Calculator';`
  - `import ResultDisplay from './components/ResultDisplay';`
  - `import LoginForm from './components/LoginForm';`

---

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### Shared State Primitives

#### Auth Hook

```typescript
useAuth() → {
  user: { username: string } | null,
  token: string | null,
  expiresAt: string | null,
  loading: boolean,
  error: string | null,
  login: (data: AuthRequest) => Promise<void>,
  logout: () => void
}
```

#### Calculator Hook

```typescript
useCalculator() → {
  result: CalculationResponse | null,
  loading: boolean,
  error: string | null,
  calculate: (data: CalculationRequest) => Promise<void>
}
```

### Reusable Components

#### Calculator

```typescript
Calculator props: {
  onCalculate: (data: CalculationRequest) => void,
  loading: boolean
}
```

#### ResultDisplay

```typescript
ResultDisplay props: {
  result: CalculationResponse | null
}
```

#### LoginForm

```typescript
LoginForm props: {
  onLogin: (data: AuthRequest) => void,
  loading: boolean,
  error: string | null
}
```

---

## 8. FILE EXTENSION CONVENTION

- **Frontend files:** `.tsx` (TypeScript React)
- **Project language:** TypeScript (all frontend files use `.tsx`/`.ts`)
- **Entry point:** `/src/main.tsx` (as referenced in `public/index.html` via `<script type="module" src="/src/main.tsx"></script>`)
- **No `.jsx` or JavaScript-only files permitted in frontend.**
- **Backend:** All Java source files use `.java` extension.

---