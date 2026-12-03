import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { AlertCircle, Eye, EyeOff, Lock, Mail, UserRound } from "lucide-react";

import AuthLayout from "../components/layout/AuthLayout";
import Button from "../components/common/Button";
import Input from "../components/common/Input";

// Zod validation rules for the registration form.
const registerSchema = z
  .object({
    fullName: z
      .string()
      .min(2, "Full name must be at least 2 characters.")
      .max(50, "Full name is too long."),
    username: z
      .string()
      .min(3, "Username must be at least 3 characters.")
      .max(20, "Username is too long.")
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers, and underscores."
      ),
    email: z
      .string()
      .min(1, "Email is required.")
      .email("Enter a valid email address."),
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
    terms: z.boolean().refine((value) => value === true, {
      message: "You must accept the terms and conditions.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"], // Show this error under the confirm password field.
  });

function Register() {
  // useNavigate lets us move to the login page after registration.
  const navigate = useNavigate();

  // Separate states let each password field show or hide independently.
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Stores a mock registration error, such as an email that already exists.
  const [authError, setAuthError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  // Runs after the form passes Zod validation.
  async function onSubmit(values) {
    setAuthError("");

    // Simulate a short network request.
    await new Promise((resolve) => setTimeout(resolve, 900));

    // Mock checks to show how server-side errors will appear later.
    if (values.email === "demo@chat.com") {
      setAuthError("An account with this email already exists.");
      return;
    }

    if (values.username.toLowerCase() === "demo") {
      setAuthError("That username is already taken.");
      return;
    }

    // Clear the form after a successful mock registration.
    reset();
    toast.success("Account created! (mock) You can now sign in.");

    // Send the user to the login page.
    navigate("/login");
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join the conversation in a few seconds."
      footer={
        <p>
          Already have an account?{" "}
          {/* Link changes the URL without reloading the whole page. */}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Full name and username share a row on larger screens. */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Full name"
            type="text"
            placeholder="Ayesha Khan"
            icon={UserRound}
            error={errors.fullName?.message}
            {...register("fullName")}
          />

          <Input
            label="Username"
            type="text"
            placeholder="ayesha_k"
            error={errors.username?.message}
            {...register("username")}
          />
        </div>

        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          error={errors.email?.message}
          {...register("email")}
        />

        {/* Password fields share a row on larger screens. */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="At least 6 characters"
            icon={Lock}
            error={errors.password?.message}
            helperText="Use at least 6 characters."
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

          <Input
            label="Confirm password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Repeat your password"
            icon={Lock}
            error={errors.confirmPassword?.message}
            endAdornment={
              <button
                type="button"
                onClick={() => setShowConfirmPassword((value) => !value)}
                className="text-gray-400 transition hover:text-gray-600 dark:hover:text-gray-200"
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            }
            {...register("confirmPassword")}
          />
        </div>

        {/* Mock registration error message */}
        {authError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{authError}</span>
          </div>
        )}

        {/* Terms and conditions checkbox */}
        <div>
          <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
            <input
              id="terms"
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-indigo-600"
              {...register("terms")}
            />

            <div>
              <label htmlFor="terms">I agree to the terms and conditions.</label>

              {/* This button is outside the label so it does not toggle the checkbox. */}
              <button
                type="button"
                onClick={() =>
                  toast("Terms and conditions page is coming soon.")
                }
                className="ml-1 font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
              >
                Read terms
              </button>
            </div>
          </div>

          {/* Terms validation error */}
          {errors.terms && (
            <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
              {errors.terms.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          fullWidth
          loading={isSubmitting}
          loadingText="Creating account..."
        >
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
}

export default Register;
