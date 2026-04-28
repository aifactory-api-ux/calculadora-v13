import { useState, useEffect } from "react";
import Calculator from "./components/Calculator";
import ResultDisplay from "./components/ResultDisplay";
import LoginForm from "./components/LoginForm";
import { useAuth } from "./hooks/useAuth";
import { useCalculator } from "./hooks/useCalculator";
import "./styles/main.css";
import { CalculationRequest, CalculationResponse } from "./types/calculation";

export default function App() {
  const { user, loading: authLoading, error: authError, login, logout } = useAuth();
  const { result, loading: calcLoading, error: calcError, calculate } = useCalculator();
  const [displayResult, setDisplayResult] = useState<CalculationResponse | null>(null);

  useEffect(() => {
    if (result) {
      setDisplayResult(result);
    }
  }, [result]);

  const handleCalculate = async (data: CalculationRequest) => {
    await calculate(data);
  };

  if (!user) {
    return (
      <div className="app">
        <LoginForm onLogin={login} loading={authLoading} error={authError} />
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Calculator</h1>
        <div className="user-info">
          <span>Welcome, {user.username}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>
      <main className="app-main">
        <ResultDisplay result={displayResult} />
        <Calculator onCalculate={handleCalculate} loading={calcLoading} />
        {calcError && <div className="error-message">{calcError}</div>}
      </main>
    </div>
  );
}
