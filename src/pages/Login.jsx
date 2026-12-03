import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { AlertCircle, Eye, EyeOff, Lock, Mail } from "lucide-react";

import AuthLayout from "../components/layout/AuthLayout";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { DEMO_ACCOUNT, useAuthStore } from "../store/authStore";

// Zod describes the validation rules for the login form.
// React Hook Form will use these rules through the zodResolver.
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  rememberMe: z.boolean().optional(),
});

function Login() {
  // useNavigate lets us move to the dashboard after a successful login.
  const navigate = useNavigate();

  // Select only the store values this page needs.
  // A selector keeps the component from re-rendering for unrelated changes.
  const login = useAuthStore((state) => state.login);
  const authError = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  // Clear an old login error whenever the page opens.
  useEffect(() => {
    clearError();
  }, [clearError]);

  // useState stores whether the password is visible.
  const [showPassword, setShowPassword] = useState(false);

  // useForm connects the form inputs, validation, and submit handler.
  const {
    register, // Registers an input with React Hook Form.
    handleSubmit, // Validates the form before calling onSubmit.
    formState: { errors, isSubmitting }, // Validation errors and loading state.
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onTouched", // Show errors after a field is touched and left.
    defaultValues: {
      // Remember the email if the user checked "Remember me" before.
      email: localStorage.getItem("rememberedEmail") || "",
      password: "",
      rememberMe: Boolean(localStorage.getItem("rememberedEmail")),
    },
  });

  // This function runs only after the form passes validation.
  async function onSubmit(values) {
    // The auth store checks the demo account and updates the signed-in user.
    const result = await login(values.email, values.password);

    if (!result.success) {
      // The store error is shown below the inputs.
      return;
    }

    // Save or remove the remembered email based on the checkbox.
    if (values.rememberMe) {
      localStorage.setItem("rememberedEmail", values.email);
    } else {
      localStorage.removeItem("rememberedEmail");
    }

    toast.success("Login successful! (mock)");

    // replace keeps the login page out of the back-button history.
    navigate("/dashboard", { replace: true });
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue your conversations."
      footer={
        <p>
          Don&apos;t have an account?{" "}
          {/* Link changes the URL without reloading the whole page. */}
          <Link
            to="/register"
            className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            Create one
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Email input */}
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          error={errors.email?.message}
          {...register("email")}
        />

        {/* Password input with a show/hide button */}
        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          icon={Lock}
          error={errors.password?.message}
          endAdornment={
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="text-gray-400 transition hover:text-gray-600 dark:hover:text-gray-200"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
          {...register("password")}
        />

        {/* Mock login error message */}
        {authError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{authError}</span>
          </div>
        )}

        {/* Remember me and forgot password */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
              {...register("rememberMe")}
            />
            Remember me
          </label>

          <button
            type="button"
            onClick={() =>
              toast("Password reset is not available in the frontend demo.")
            }
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            Forgot password?
          </button>
        </div>

        {/* Submit button shows a loading state while onSubmit is running. */}
        <Button
          type="submit"
          fullWidth
          loading={isSubmitting}
          loadingText="Signing in..."
        >
          Sign in
        </Button>
      </form>

      {/* Demo account details make the mock login easy to test. */}
      <div className="mt-6 rounded-xl border border-dashed border-indigo-200 bg-indigo-50 p-4 text-sm dark:border-indigo-500/30 dark:bg-indigo-500/10">
        <p className="font-semibold text-indigo-700 dark:text-indigo-300">
          Demo account
        </p>
        <p className="mt-1 text-indigo-600 dark:text-indigo-200">
          Email: {DEMO_ACCOUNT.email}
        </p>
        <p className="text-indigo-600 dark:text-indigo-200">
          Password: {DEMO_ACCOUNT.password}
        </p>
      </div>
    </AuthLayout>
  );
}

export default Login;
