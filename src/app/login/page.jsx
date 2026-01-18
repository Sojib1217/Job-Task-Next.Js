"use client";

import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Hardcoded check
    if (email === "my@mobile.com" && password === "123456") {
      Cookies.set("token", "loggedin", { expires: 1 });
      router.push("/items");
    } else {
      setError("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600">
      <div className="max-w-md w-full p-6">
        <div className="relative bg-white/10 border border-white/20 rounded-2xl backdrop-blur-lg shadow-lg p-8">
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
            <div className="w-24 h-24 rounded-full bg-white/20 border border-white/30 flex items-center justify-center shadow-xl">
              <span className="text-white text-3xl font-bold">📱</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white text-center mb-2 mt-14">
            Welcome Back
          </h2>
          <p className="text-center text-white/70 mb-6">
            Login to access the best mobile collection
          </p>

          {error && (
            <p className="text-red-300 text-sm mb-4 text-center">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-white/80 mb-1">Email</label>
              <input
                type="email"
                className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
                value={email}
                placeholder="Your Email"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-white/80 mb-1">Password</label>
              <input
                type="password"
                className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
                value={password}
                placeholder="Your Password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-white text-blue-700 font-bold py-3 rounded-xl hover:bg-white/90 transition"
            >
              Login
            </button>
          </form>

          <p className="text-center text-white/60 text-sm mt-6">
            Use <span className="text-white font-bold">my@mobile.com</span> /{" "}
            <span className="text-white font-bold">123456</span>
          </p>
        </div>
      </div>
    </div>
  );
}
