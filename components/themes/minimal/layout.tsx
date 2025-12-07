import { ThemeOptions } from "@/components/theme-provider";
import "./styles.css";

interface LayoutProps {
  children: React.ReactNode;
  options?: ThemeOptions;
}

export default function MinimalLayout({ children, options = {} }: LayoutProps) {
  // Apply dynamic accent color from options as CSS variable override
  const customStyles = options.accentColor
    ? ({ "--theme-accent": options.accentColor } as React.CSSProperties)
    : {};

  return (
    <div
      className="theme-minimal flex min-h-screen flex-col items-center font-sans"
      style={customStyles}
    >
      <div className="w-full max-w-[800px] bg-white min-h-screen shadow-sm border-x border-zinc-200">
        <header className="theme-header p-8 border-b border-zinc-100 flex justify-between items-center">
          <h1 className="theme-accent-text text-2xl font-semibold tracking-tight">
            Minimal
          </h1>
          <nav className="space-x-4 text-sm">
            <a href="/" className="theme-link">
              Home
            </a>
            <a href="/admin" className="theme-link">
              Admin
            </a>
          </nav>
        </header>
        <main className="p-8">{children}</main>
        <footer className="theme-footer p-8 text-center text-sm mt-auto">
          &copy; {new Date().getFullYear()} Minimal Theme
        </footer>
      </div>
    </div>
  );
}
