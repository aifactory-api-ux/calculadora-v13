# Architecture

## Overview

Calculator App is a React-based frontend application that provides a responsive calculator interface with authentication and calculation functionality.

## Components

- **Calculator**: Main calculator UI with numeric buttons, operators, and control buttons
- **ResultDisplay**: Displays calculation results
- **LoginForm**: User authentication form
- **App**: Root component managing state and layout

## State Management

- **useAuth Hook**: Manages authentication state (user, token, expiresAt, loading, error, login, logout)
- **useCalculator Hook**: Manages calculation state (result, loading, error, calculate)

## Types

- **CalculationRequest**: operation ("sum" | "subtract"), operand1, operand2
- **CalculationResponse**: result, operation, operand1, operand2, calculationId, timestamp
- **AuthRequest**: username, password
- **AuthResponse**: token, expiresAt

## Configuration

- Vite for build tooling
- React 18 for UI
- TypeScript for type safety
- Nginx for serving static build

## API Integration

- Auth Service: POST /api/auth/login
- Calculator Service: POST /api/calculate (requires JWT Bearer token)
