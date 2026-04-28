# Coverage Report — frontend
Fecha: 2026-04-28  |  Stack: TypeScript/React/Vite  |  Directorio: frontend/

## Resumen
| Métrica | Valor |
|---------|-------|
| Estado | 🟡 PARCIAL |
| Tests ejecutados | 27 |
| Tests pasados | 23 |
| Tests fallidos | 4 |

## Tests fallidos / errores
- `Calculator.displays initial value` — Found multiple elements with text "0" (display span and button)
- `Calculator.handles clear button` — Found multiple elements with text "0" after clear
- `LoginForm.render login form with all elements` — Found multiple elements with text "Login" (h2 and button)
- `LoginForm.calls onLogin with form data on submit` — Form has no implicit role "form"

## Output completo
```
 RUN  v1.6.1 /workspace/.../frontend

 ✓ tests/useAuth.test.ts  (5 tests) 54ms
 ❯ tests/LoginForm.test.tsx  (6 tests | 2 failed) 391ms
   ❯ tests/LoginForm.test.tsx > LoginForm > renders login form with all elements
     → Found multiple elements with the text: Login
   ❯ tests/LoginForm.test.tsx > LoginForm > calls onLogin with form data on submit
     → Unable to find an accessible element with the role "form"
 ✓ tests/useCalculator.test.ts  (4 tests) 39ms
 ❯ tests/Calculator.test.tsx  (4 tests | 2 failed) 157ms
   ❯ tests/Calculator.test.tsx > Calculator > displays initial value
     → Found multiple elements with the text: 0
   ❯ tests/Calculator.test.tsx > Calculator > handles clear button
     → Found multiple elements with the text: 0
 ✓ tests/calculate.test.ts  (6 tests) 7ms
 ✓ tests/ResultDisplay.test.tsx  (2 tests) 50ms

 Test Files  2 failed | 4 passed (6)
      Tests  4 failed | 23 passed (27)
   Duration  11.30s
```