import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    keepLoggedIn: false,
  });
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setStatusMessage("");
    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    console.log("Valid login form:", form);
    setStatusMessage("Form validated! Ready to connect to the login API.");
  }

  return (
    <AuthCard
      title="Welcome back!"
      subtitle="Log in to continue to CookConnect"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-brand-600 transition-colors hover:text-brand-700"
          >
            Sign Up
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <Alert type="success">{statusMessage}</Alert>

        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          labelRight={
            <a
              href="#forgot-password"
              onClick={(e) => e.preventDefault()}
              className="text-xs font-medium text-brand-600 transition-colors hover:text-brand-700"
            >
              Forgot password?
            </a>
          }
          placeholder="Enter your password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <label className="flex cursor-pointer items-center gap-2 text-sm text-[#464555]">
          <input
            type="checkbox"
            name="keepLoggedIn"
            checked={form.keepLoggedIn}
            onChange={handleChange}
            className="size-4 rounded border-[#c7c4d8] accent-brand-600"
          />
          <span>Keep me logged in</span>
        </label>

        <Button type="submit" className="mt-1 w-full">
          <span>Log In</span>
          <span className="material-icons text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </Button>

        <div className="relative flex items-center justify-center py-1">
          <div className="w-full border-t border-[#c7c4d8]" />
          <span className="absolute bg-white px-3 text-xs text-[#777587]">
            OR
          </span>
        </div>
      </form>
    </AuthCard>
  );
}
