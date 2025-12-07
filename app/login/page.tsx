"use client";

import { useActionState } from "react";
import { authenticate } from "@/lib/actions";

export default function LoginPage() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950">
      <div className="w-full max-w-md rounded-xl bg-zinc-900 p-8 shadow-xl border border-zinc-800">
        <h1 className="mb-6 text-center text-2xl font-bold text-white">
          Admin Login
        </h1>
        <form action={formAction} className="space-y-5">
          <div>
            <label
              className="block text-sm font-medium text-zinc-300 mb-2"
              htmlFor="username"
            >
              Username
            </label>
            <input
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              id="username"
              type="text"
              name="username"
              placeholder="admin"
              required
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-zinc-300 mb-2"
              htmlFor="password"
            >
              Password
            </label>
            <input
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              id="password"
              type="password"
              name="password"
              required
              minLength={6}
            />
          </div>
          {errorMessage && (
            <div className="p-3 rounded-lg bg-red-900/50 border border-red-700 text-red-300 text-sm">
              {errorMessage}
            </div>
          )}
          <button
            className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-zinc-900 disabled:opacity-50 transition-colors"
            disabled={isPending}
          >
            {isPending ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
