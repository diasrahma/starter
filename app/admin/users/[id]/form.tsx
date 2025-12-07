"use client";

import { useActionState, useEffect, useRef } from "react";
import { updateUserAction } from "@/lib/actions";
import { User } from "@/lib/db";
import { useToast } from "@/components/ui/toast";
import Link from "next/link";

interface EditUserFormProps {
  user: User;
}

export default function EditUserForm({ user }: EditUserFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateUserAction,
    undefined
  );
  const toast = useToast();
  const lastStateRef = useRef<typeof state>(undefined);

  useEffect(() => {
    if (state && state !== lastStateRef.current) {
      lastStateRef.current = state;
      if (state.success) {
        toast.success(state.message);
      } else {
        toast.error(state.message);
      }
    }
  }, [state, toast]);

  return (
    <form action={formAction} className="space-y-6 max-w-md">
      <input type="hidden" name="id" value={user.id} />

      <div>
        <label
          htmlFor="username"
          className="block text-sm font-medium mb-2 text-zinc-300"
        >
          Username
        </label>
        <input
          type="text"
          id="username"
          name="username"
          defaultValue={user.username}
          className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-indigo-500 text-white"
          required
        />
      </div>

      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium mb-2 text-zinc-300"
        >
          Display Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          defaultValue={user.name}
          className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-indigo-500 text-white"
          required
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium mb-2 text-zinc-300"
        >
          New Password (leave blank to keep current)
        </label>
        <input
          type="password"
          id="password"
          name="password"
          minLength={6}
          className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-indigo-500 text-white"
          placeholder="••••••••"
        />
        <p className="mt-1 text-sm text-zinc-500">Minimum 6 characters</p>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isPending}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Save Changes"}
        </button>
        <Link
          href="/admin/users"
          className="px-6 py-2 bg-zinc-700 text-white rounded-lg hover:bg-zinc-600"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
