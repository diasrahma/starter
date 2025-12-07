import { ThemeOptions } from "@/components/theme-provider";
import "./styles.css";

interface LayoutProps {
  children: React.ReactNode;
  options?: ThemeOptions;
}

export default function DefaultLayout({ children, options = {} }: LayoutProps) {
  // Apply dynamic accent color from options as CSS variable override
  const customStyles = options.accentColor
    ? ({
        "--theme-accent": options.accentColor,
        "--theme-header-bg": options.accentColor,
        "--theme-footer-bg": options.accentColor,
      } as React.CSSProperties)
    : {};

  return (
    <div
      className="theme-default flex min-h-screen flex-col"
      style={customStyles}
    >
      <header className="theme-header shadow">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight">Default Theme</h1>
        </div>
      </header>
      <main className="flex flex-1 mx-auto w-full max-w-7xl">
        <div className="theme-content w-full lg:w-3/4 p-6">{children}</div>
        <aside className="theme-sidebar hidden lg:block lg:w-1/4 p-6 border-l">
          <h3 className="text-lg font-bold">Sidebar</h3>
          <p className="mt-2 text-gray-600">
            This is the sidebar content for the default theme.
          </p>
        </aside>
      </main>
      <footer className="theme-footer p-4 text-center">
        Default Theme Footer
      </footer>
    </div>
  );
}
