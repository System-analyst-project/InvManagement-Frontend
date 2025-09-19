"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Package, X } from "lucide-react";
import Logo from "@/components/logo";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [signUpData, setSignUpData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUpLoading, setIsSignUpLoading] = useState(false);
  const [error, setError] = useState("");
  const [signUpError, setSignUpError] = useState("");
  const [signUpSuccess, setSignUpSuccess] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(""); // Clear error when user types
  };

  const handleSignUpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignUpData({
      ...signUpData,
      [e.target.name]: e.target.value,
    });
    setSignUpError(""); // Clear error when user types
    setSignUpSuccess("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/dashboard");
    // window.location.href = "/dashboard";
    // setIsLoading(true);
    // setError("");

    // try {
    //   // FIXED: Point to your Spring Boot backend
    //   const response = await fetch("", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify(formData),
    //   });

    //   if (response.ok) {
    //     const data = await response.json();

    //     // Store both token and user data
    //     localStorage.setItem("token", data.token);
    //     localStorage.setItem("user", JSON.stringify(data));

    //     console.log("Login successful!");

    //     // FIXED: Enable dashboard redirect

    //   } else {
    //     const errorData = await response.json();
    //     setError(errorData.message || "Login failed");
    //   }
    // } catch (err) {
    //   console.error("Login error:", err);
    //   setError("Network error. Please check if backend is running.");
    // } finally {
    //   setIsLoading(false);
    // }
  };

  const handleSignUpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/dashboard");
    // window.location.href = "/dashboard";
    // setIsSignUpLoading(true);
    // setSignUpError("");
    // setSignUpSuccess("");



    // // Validate passwords match
    // if (signUpData.password !== signUpData.confirmPassword) {
    //   setSignUpError("Passwords do not match");
    //   setIsSignUpLoading(false);
    //   return;
    // }

    // // Validate password length
    // if (signUpData.password.length < 6) {
    //   setSignUpError("Password must be at least 6 characters long");
    //   setIsSignUpLoading(false);
    //   return;
    // }

    // try {
    //   const response = await fetch("", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       username: signUpData.username,
    //       email: signUpData.email,
    //       password: signUpData.password,
    //     }),
    //   });

    //   if (response.ok) {
    //     const data = await response.json();
    //     setSignUpSuccess("Account created successfully! You can now sign in.");

    //     // Clear form
    //     setSignUpData({
    //       username: "",
    //       email: "",
    //       password: "",
    //       confirmPassword: "",
    //     });

    //     // Close modal after 2 seconds
    //     setTimeout(() => {
    //       setShowSignUpModal(false);
    //       setSignUpSuccess("");
    //     }, 2000);
    //   } else {
    //     const errorData = await response.json();
    //     setSignUpError(errorData.message || "Registration failed");
    //   }
    // } catch (err) {
    //   console.error("Registration error:", err);
    //   setSignUpError("Network error. Please check if backend is running.");
    // } finally {
    //   setIsSignUpLoading(false);
    // }
  };

  return (
    <>
      <div className="min-h-screen flex">
        {/* Left side - Blue background with large text */}
        <div className="flex-1 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-12">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-white mb-4 leading-tight">
              WARELINK
              <br />
              APPLICATION
            </h1>
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="flex-1 bg-white flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Logo and header */}
            <div className="text-right mb-8 ">
              <div className="flex justify-end items-center mb-6">
                <div className="flex items-center space-x-2 justify-center">
                  <Logo />
                </div>
              </div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Nice to see you again
              </h2>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username/Email Field */}
              <div>
                <label
                  htmlFor="login"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Login
                </label>
                <input
                  type="text"
                  id="login"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-gray-50"
                  placeholder="Email or phone number"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-gray-50"
                    placeholder="Enter password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-400" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember me and Forgot password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="remember-me"
                    className="ml-2 block text-sm text-gray-700"
                  >
                    Remember me
                  </label>
                </div>
                <a
                  href="#"
                  className="text-sm text-blue-600 hover:text-blue-500"
                >
                  Forgot password?
                </a>
              </div>

              {/* Error Message */}
              {error && (
                <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </button>

              {/* Google Sign In */}
              <button
                type="button"
                className="w-full bg-gray-800 text-white py-3 px-4 rounded-lg hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors font-medium flex items-center justify-center space-x-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>Or sign in with Google</span>
              </button>

              {/* Sign up link */}
              <div className="text-center">
                <span className="text-sm text-gray-600">
                  Don &#39;t have an account?{" "}
                </span>
                <button
                  type="button"
                  onClick={() => setShowSignUpModal(true)}
                  className="text-sm text-blue-600 hover:text-blue-500 font-medium"
                >
                  Sign up now
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Sign Up Modal */}
      {showSignUpModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8 relative">
            {/* Close button */}
            <button
              onClick={() => setShowSignUpModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Header */}
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <Package className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Create Account
              </h2>
              <p className="text-gray-600 mt-2">
                Join our inventory management system
              </p>
            </div>

            {/* Sign Up Form */}
            <form onSubmit={handleSignUpSubmit} className="space-y-4">
              {/* Username Field */}
              <div>
                <label
                  htmlFor="signup-username"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Username
                </label>
                <input
                  type="text"
                  id="signup-username"
                  name="username"
                  value={signUpData.username}
                  onChange={handleSignUpChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  placeholder="Enter username"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="signup-email"
                  name="email"
                  value={signUpData.email}
                  onChange={handleSignUpChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  placeholder="Enter email"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="signup-password"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showSignUpPassword ? "text" : "password"}
                    id="signup-password"
                    name="password"
                    value={signUpData.password}
                    onChange={handleSignUpChange}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    placeholder="Enter password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showSignUpPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label
                  htmlFor="confirm-password"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirm-password"
                    name="confirmPassword"
                    value={signUpData.confirmPassword}
                    onChange={handleSignUpChange}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    placeholder="Confirm password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Success Message */}
              {signUpSuccess && (
                <div className="text-green-600 text-sm text-center bg-green-50 p-3 rounded-lg">
                  {signUpSuccess}
                </div>
              )}

              {/* Error Message */}
              {signUpError && (
                <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg">
                  {signUpError}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSignUpLoading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isSignUpLoading ? "Creating Account..." : "Create Account"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
