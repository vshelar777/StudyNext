"use client";
import { useAuth } from "@/app/context/AuthContext";
import { publicApi } from "@/lib/api/publicApi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();
  const { setAccessToken } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      username: email,
      password: password,
    };

    type LoginResponse = {
      access_token: string;
    };
    
    const res = await publicApi.post<LoginResponse>("auth/login", payload);

    if (!res.error && res.data) {
      const data = res.data;
      setAccessToken(data.access_token);
      router.push("/userprofile");
    }
    else{
      toast.error("Please check your creds.");
      setPassword("");
    }
  };

  return (
    <div className="flex mt-15 items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-lg ring-1 ring-gray-200 p-8 shadow-lg"
      >
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
          Login
        </h1>

        {/* Email Input */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
          />
        </div>

        {/* Password Input */}
        <div className="mb-6">
          <label
            htmlFor="password"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
          />
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full bg-gray-800 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center active:scale-95"
        >
          Login
        </button>

        {/* Sign up link */}
        <p className="mt-4 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-blue-600 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
