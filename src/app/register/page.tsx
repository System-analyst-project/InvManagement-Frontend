'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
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
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Register failed");
      router.push("/"); // back to login
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-white">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-center text-black">Create account</h1>
        {error && <p className="text-red-600 text-sm">{error}</p>}

        <div>
          <label className="text-gray-800 font-light" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Email"
            className="mt-1 rounded px-3 py-2 w-full bg-gray-100 text-gray-600"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="text-gray-800 font-light" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password (min 6 chars)"
            className="mt-1 rounded px-3 py-2 w-full bg-gray-200 text-gray-600"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            minLength={6}
            required
          />
        </div>

        <button
          disabled={loading}
          className="bg-blue-500 text-white rounded px-4 py-2 w-full disabled:opacity-60"
        >
          {loading ? "Creating..." : "Sign up"}
        </button>

        <p className="text-center text-sm text-black">
          Already have an account? <a href ="/" className="text-blue-500 hover:underline">Login</a>
        </p>
      </form>
    </main>
  );
}