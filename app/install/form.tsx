"use client";

import { useActionState } from "react";
import { installApp } from "@/lib/actions";

export default function InstallForm() {
  const [errorMessage, formAction, isPending] = useActionState(
    installApp,
    undefined
  );

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <label
          className="block text-sm font-medium text-gray-700"
          htmlFor="siteName"
        >
          Site Name
        </label>
        <input
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-black"
          id="siteName"
          type="text"
          name="siteName"
          placeholder="My Awesome Site"
          required
        />
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-medium text-gray-900">Admin Account</h3>
        <p className="mb-4 text-sm text-gray-500">
          You'll use this to log in to the dashboard.
        </p>

        <div className="space-y-4">
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor="username"
            >
              Username
            </label>
            <input
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-black"
              id="username"
              type="text"
              name="username"
              placeholder="admin"
              required
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor="password"
            >
              Password
            </label>
            <input
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-black"
              id="password"
              type="password"
              name="password"
              required
              minLength={6}
            />
          </div>
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true">
        {errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>}
      </div>

      <button
        className="w-full rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
        aria-disabled={isPending}
        disabled={isPending}
      >
        {isPending ? "Installing..." : "Install Website"}
      </button>
    </form>
  );
}
