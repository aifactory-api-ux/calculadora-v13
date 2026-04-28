import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import LoginForm from "../src/components/LoginForm";

describe("LoginForm", () => {
  it("renders login form with all elements", () => {
    const mockLogin = vi.fn();
    render(<LoginForm onLogin={mockLogin} loading={false} error={null} />);

    expect(screen.getByText("Login")).toBeDefined();
    expect(screen.getByLabelText("Username")).toBeDefined();
    expect(screen.getByLabelText("Password")).toBeDefined();
  });

  it("renders username and password inputs", () => {
    const mockLogin = vi.fn();
    render(<LoginForm onLogin={mockLogin} loading={false} error={null} />);

    const usernameInput = screen.getByLabelText("Username") as HTMLInputElement;
    const passwordInput = screen.getByLabelText("Password") as HTMLInputElement;

    expect(usernameInput.type).toBe("text");
    expect(passwordInput.type).toBe("password");
  });

  it("calls onLogin with form data on submit", () => {
    const mockLogin = vi.fn();
    render(<LoginForm onLogin={mockLogin} loading={false} error={null} />);

    const usernameInput = screen.getByLabelText("Username") as HTMLInputElement;
    const passwordInput = screen.getByLabelText("Password") as HTMLInputElement;
    const form = screen.getByRole("form") as HTMLFormElement;

    fireEvent.change(usernameInput, { target: { value: "testuser" } });
    fireEvent.change(passwordInput, { target: { value: "testpass" } });
    fireEvent.submit(form);

    expect(mockLogin).toHaveBeenCalledWith({
      username: "testuser",
      password: "testpass",
    });
  });

  it("displays error message when error prop is provided", () => {
    const mockLogin = vi.fn();
    render(<LoginForm onLogin={mockLogin} loading={false} error="Invalid credentials" />);

    expect(screen.getByText("Invalid credentials")).toBeDefined();
  });

  it("shows loading state on button", () => {
    const mockLogin = vi.fn();
    render(<LoginForm onLogin={mockLogin} loading={true} error={null} />);

    expect(screen.getByText("Logging in...")).toBeDefined();
  });

  it("button is disabled when loading", () => {
    const mockLogin = vi.fn();
    render(<LoginForm onLogin={mockLogin} loading={true} error={null} />);

    const button = screen.getByRole("button") as HTMLButtonElement;
    expect(button.disabled).toBe(true);
  });
});