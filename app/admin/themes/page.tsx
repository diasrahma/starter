import { getTheme } from "@/lib/db";
import { updateTheme } from "@/lib/actions";
import { getAvailableThemes } from "@/lib/themes";
import Link from "next/link";

export default function ThemePage() {
  const currentTheme = getTheme();
  const themeList = getAvailableThemes();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Theme Selection</h1>
      <p className="mb-6 text-zinc-400">
        Themes are automatically discovered from{" "}
        <code className="bg-zinc-800 px-2 py-1 rounded text-indigo-400">
          components/themes/
        </code>{" "}
        folder.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {themeList.map((theme) => (
          <div
            key={theme.name}
            className={`border rounded-lg overflow-hidden flex flex-col ${
              currentTheme === theme.name
                ? "ring-2 ring-indigo-500 border-indigo-500 bg-zinc-800"
                : "border-zinc-700 bg-zinc-900"
            }`}
          >
            {/* Preview Image */}
            <div className="h-40 bg-zinc-800 flex items-center justify-center overflow-hidden">
              {theme.preview ? (
                <img
                  src={theme.preview}
                  alt={`${theme.displayName} preview`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-zinc-600 text-sm">
                  No preview available
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-white">
                  {theme.displayName}
                </h3>
                {currentTheme === theme.name && (
                  <span className="px-2 py-1 bg-green-900/50 text-green-400 rounded text-xs font-medium border border-green-700">
                    Active
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                {currentTheme !== theme.name && (
                  <form
                    action={updateTheme.bind(null, theme.name)}
                    className="flex-1"
                  >
                    <button
                      type="submit"
                      className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm transition-colors"
                    >
                      Activate
                    </button>
                  </form>
                )}
                {theme.hasOptions && (
                  <Link
                    href={`/admin/themes/${theme.name}`}
                    className="px-4 py-2 bg-zinc-700 text-zinc-300 rounded-lg hover:bg-zinc-600 text-sm transition-colors"
                  >
                    Options
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {themeList.length === 0 && (
        <p className="text-zinc-500">
          No themes found. Create a folder in{" "}
          <code className="bg-zinc-800 px-2 py-1 rounded">
            components/themes/
          </code>{" "}
          with a{" "}
          <code className="bg-zinc-800 px-2 py-1 rounded">layout.tsx</code>{" "}
          file.
        </p>
      )}
    </div>
  );
}
