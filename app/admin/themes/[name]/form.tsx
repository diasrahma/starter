"use client";

import { useActionState, useEffect, useRef } from "react";
import { saveThemeOptionsAction } from "@/lib/actions";
import { ThemeOptionsConfig } from "@/lib/themes";
import { useToast } from "@/components/ui/toast";
import Link from "next/link";

interface ThemeOptionsFormProps {
  themeName: string;
  schema: ThemeOptionsConfig;
  currentOptions: Record<string, string>;
}

export default function ThemeOptionsForm({
  themeName,
  schema,
  currentOptions,
}: ThemeOptionsFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveThemeOptionsAction,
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
      <input type="hidden" name="themeName" value={themeName} />

      {Object.entries(schema).map(([key, config]) => (
        <div key={key}>
          <label
            htmlFor={key}
            className="block text-sm font-medium mb-2 text-zinc-300"
          >
            {config.label}
          </label>
          {config.type === "color" && (
            <div className="flex items-center gap-3">
              <input
                type="color"
                id={key}
                name={key}
                defaultValue={currentOptions[key] || config.default}
                className="h-10 w-20 rounded border border-zinc-700 bg-zinc-800"
              />
              <input
                type="text"
                defaultValue={currentOptions[key] || config.default}
                className="flex-1 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm"
                readOnly
              />
            </div>
          )}
          {config.type === "select" && (
            <select
              id={key}
              name={key}
              defaultValue={currentOptions[key] || config.default}
              className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white"
            >
              {config.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}
          {config.type === "text" && (
            <input
              type="text"
              id={key}
              name={key}
              defaultValue={currentOptions[key] || config.default}
              className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white"
            />
          )}
        </div>
      ))}

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isPending}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Save Options"}
        </button>
        <Link
          href="/admin/themes"
          className="px-6 py-2 bg-zinc-700 text-white rounded-lg hover:bg-zinc-600"
        >
          Back to Themes
        </Link>
      </div>
    </form>
  );
}
