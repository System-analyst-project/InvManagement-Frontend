'use client'


import Logo from "@/components/logo";
import { useState } from "react";
import { useRouter } from "next/navigation"

export default function LoginPage() {

  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    
    try {
      if (!process.env.NEXT_PUBLIC_API_URL) {
        throw new Error("API URL not configured");
      }
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.error || `HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      localStorage.setItem("token", data.token);
      router.push("/suggestion");
    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.message || "Network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
    console.log(process.env.NEXT_PUBLIC_API_URL);
}

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Column */}
      <div className="md:w-1/2 w-full flex flex-col justify-center items-center bg-[#1389D8] py-8 px-4">
        <div className="flex flex-col md:flex-row justify-center items-center w-full mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white text-center md:text-left">
           Inventory
          </h1>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white text-center md:text-left md:ml-2">
             Management 
          </h1>
          <div className="bg-[#1389D8] w-32 h-12 md:w-40 md:h-20"></div>
        </div>
      </div>
      {/* Right Column */}  
      <div className="md:w-1/2 w-full flex flex-col justify-center items-center bg-white py-8 px-4">
        <div className="flex flex-col justify-center items-center w-full h-full">
          <Logo />
          <h2 className="text-xl md:text-2xl font-bold text-gray-700 mb-6 text-center">
            Login your account
          </h2>

          {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

          <form onSubmit={onSubmit} className="w-full flex flex-col gap-4 max-w-sm">
            <div className="flex flex-col gap-1">
              <label className="text-gray-800 font-light" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="text"
                placeholder="Email or Phone number"
                className="rounded px-3 py-2 w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 transition bg-gray-200"
                autoComplete="username"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-gray-800 font-light" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Password"
                className="rounded px-3 py-2 w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 transition bg-gray-200"
                autoComplete="current-password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                required
              />
            </div>
            {/* Remember Me Toggle Switch */}
            <div className="flex items-center">
              <label
                htmlFor="remember"
                className="flex items-center cursor-pointer"
              >
                <div className="relative">
                  <input
                    id="remember"
                    type="checkbox"
                    className="sr-only peer"
                  />
                  <div className="w-10 h-6 bg-gray-200 rounded-full peer-checked:bg-blue-500 transition-colors"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow peer-checked:translate-x-4 transition-transform"></div>
                </div>
                <span className="ml-3 text-gray-700 text-sm">Remember me</span>
              </label>
              <div className="ml-auto">
                <a href="#" className="text-blue-500 hover:underline text-sm">
                  Forgot password?
                </a>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white rounded px-4 py-2 mt-2 hover:bg-blue-600 transition"
            >
               {loading ? "Logging in..." : "Login"}
            </button>
            {/* Google Login */}
            <button
              type="button"
              className="flex items-center justify-center gap-2 border border-gray-300 rounded px-4 py-2 mt-2 hover:bg-gray-100 transition"
            >
              <img
                src="/img/google_logo.png"
                alt="Google"
                className="w-5 h-5"
              />
              <p className="text-gray-700">Login with Google</p>
            </button>
          </form>
          <p className="mt-4 text-gray-600 text-center">
            Don't have an account?{" "}
            <a href="/register" className="text-blue-500 hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}