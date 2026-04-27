import { useState } from "react";
import { registerUser, loginUser } from "../../api/auth.js";
import { useNavigate } from "react-router-dom";

function EyeOpenIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeClosedIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function validate(fields) {
  const errors = {};
  if (!fields.username.trim()) {
    errors.username = "Username is required.";
  } else if (fields.username.trim().length < 3) {
    errors.username = "Must be at least 3 characters.";
  } else if (!/^[a-zA-Z0-9_]+$/.test(fields.username)) {
    errors.username = "Only letters, numbers, and underscores.";
  }
  if (!fields.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!fields.password) {
    errors.password = "Password is required.";
  } else if (fields.password.length < 8) {
    errors.password = "Must be at least 8 characters.";
  }
  return errors;
}

function PasswordStrength({ password }) {
  if (!password) return null;

  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  const labels = ["Weak", "Fair", "Good", "Strong"];
  const colors = [
    "bg-red-400",
    "bg-yellow-400",
    "bg-blue-400",
    "bg-green-500",
  ];
  const textColors = [
    "text-red-500",
    "text-yellow-500",
    "text-blue-500",
    "text-green-600",
  ];

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[0, 1, 2, 3].map(i => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              i < strength ? colors[strength - 1] : "bg-gray-200"
            }`}
          />
        ))}
      </div>
      <p className={`text-xs font-medium ${textColors[strength - 1] ?? "text-gray-400"}`}>
        {labels[strength - 1] ?? "Too short"}
      </p>
    </div>
  );
}

export default function Signup() {
  const [fields, setFields] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    // update form fields
    setFields(prev => ({
      ...prev,
      [name]: value,
    }));

    // clear field-specific error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();

    const validation = validate(fields);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    try {
      setLoading(true);

      // 1. Register
      await registerUser({
        username: fields.username,
        email: fields.email,
        password: fields.password,
      });

      // 2. Auto Login
      const loginRes = await loginUser({
        username: fields.username,  
        password: fields.password,
      });

      // 3. Store JWT
      const token = loginRes.data.token;
      localStorage.setItem("token", token);

      // Optional: store user info
      localStorage.setItem("user", JSON.stringify(loginRes.data));

      // 4. Redirect
      navigate("/");

    } catch (err) {
      console.error(err);

      if (err.response?.data) {
        setErrors({ general: err.response.data });
      } else {
        setErrors({ general: "Something went wrong" });
      }

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-md px-8 py-10">

          {/* Header */}
          <div className="mb-8">
            {/* <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center mb-5 shadow-sm shadow-blue-200">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <line x1="19" y1="8" x2="19" y2="14" />
                <line x1="22" y1="11" x2="16" y2="11" />
              </svg>
            </div> */}
            <div className="flex justify-center">
              <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Create an account</h1>
            </div>
            <div className="flex justify-center">
              <p className="text-sm text-gray-500 mt-1.5">Fill in the details below to get started.</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="username" className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                Username
              </label>
              <div className={`flex items-center gap-2.5 border rounded-lg px-3 py-2.5 bg-gray-50 transition-colors ${
                errors.username
                  ? "border-red-400 focus-within:border-red-400"
                  : "border-gray-200 focus-within:border-blue-500"
              }`}>
                <span className="text-gray-400 shrink-0"><UserIcon /></span>
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  placeholder="e.g. john_doe"
                  value={fields.username}
                  onChange={handleChange}
                  className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none"
                />
              </div>
              {errors.username && (
                <p className="text-xs text-red-500">{errors.username}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                Email
              </label>
              <div className={`flex items-center gap-2.5 border rounded-lg px-3 py-2.5 bg-gray-50 transition-colors ${
                errors.email
                  ? "border-red-400 focus-within:border-red-400"
                  : "border-gray-200 focus-within:border-blue-500"
              }`}>
                <span className="text-gray-400 shrink-0"><MailIcon /></span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={fields.email}
                  onChange={handleChange}
                  className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none"
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                Password
              </label>
              <div className={`flex items-center gap-2.5 border rounded-lg px-3 py-2.5 bg-gray-50 transition-colors ${
                errors.password
                  ? "border-red-400 focus-within:border-red-400"
                  : "border-gray-200 focus-within:border-blue-500"
              }`}>
                <span className="text-gray-400 shrink-0"><LockIcon /></span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Min. 8 characters"
                  value={fields.password}
                  onChange={handleChange}
                  className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  className="text-gray-400 hover:text-gray-600 transition-colors shrink-0"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeClosedIcon /> : <EyeOpenIcon />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-500">{errors.password}</p>
              )}
              <PasswordStrength password={fields.password} />
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-100" />

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 text-white text-sm font-medium rounded-lg transition-all shadow-sm shadow-blue-200"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Creating account…
                </span>
              ) : "Create Account"}
            </button>
          </form>
        </div>

        {/* Sign in prompt */}
        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?{" "}
          <button className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
            Sign in
          </button>
        </p>

      </div>
    </div>
  );
}