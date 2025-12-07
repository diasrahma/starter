"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const pathNames: Record<string, string> = {
  admin: "Dashboard",
  themes: "Themes",
  settings: "Settings",
  users: "Users",
  system: "System",
};

export default function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length <= 1) return null;

  return (
    <nav className="flex items-center space-x-2 text-sm text-zinc-400 mb-6">
      {segments.map((segment, index) => {
        const path = "/" + segments.slice(0, index + 1).join("/");
        const isLast = index === segments.length - 1;
        const name =
          pathNames[segment] ||
          segment.charAt(0).toUpperCase() + segment.slice(1);

        return (
          <span key={path} className="flex items-center">
            {index > 0 && <span className="mx-2 text-zinc-600">/</span>}
            {isLast ? (
              <span className="text-white">{name}</span>
            ) : (
              <Link href={path} className="hover:text-white transition-colors">
                {name}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
