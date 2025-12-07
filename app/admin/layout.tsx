import { signOut, auth } from "@/auth";
import { redirect } from "next/navigation";
import AdminClientWrapper from "./client-wrapper";
import MobileNav from "@/components/admin/mobile-nav";
import Breadcrumbs from "@/components/admin/breadcrumbs";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const userName = session.user?.name || "Admin";

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-zinc-900 border-r border-zinc-800 hidden md:flex md:flex-col">
        <div className="p-6 border-b border-zinc-800">
          <h2 className="text-xl font-bold text-white">Admin Panel</h2>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-1">
          <a
            href="/admin"
            className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
          >
            Dashboard
          </a>
          <a
            href="/admin/themes"
            className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
          >
            Themes
          </a>
          <a
            href="/admin/settings"
            className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
          >
            Settings
          </a>
          <a
            href="/admin/users"
            className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
          >
            Users
          </a>
          <a
            href="/admin/system"
            className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
          >
            System
          </a>
          <a
            href="/admin/activity"
            className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
          >
            Activity Log
          </a>
        </nav>
        <div className="p-4 border-t border-zinc-800">
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              type="submit"
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-red-900/30 text-red-400 hover:text-red-300 transition-colors"
            >
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Nav */}
        <MobileNav userName={userName} />

        {/* Desktop Header */}
        <header className="h-16 bg-zinc-900 border-b border-zinc-800 hidden md:flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-400">Welcome, {userName}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
              Visit Site
            </a>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8">
          <AdminClientWrapper>
            <Breadcrumbs />
            {children}
          </AdminClientWrapper>
        </main>
      </div>
    </div>
  );
}
