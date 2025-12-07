import React from "react";
import DefaultLayout from "@/components/themes/default/layout";
import MinimalLayout from "@/components/themes/minimal/layout";
import { getThemeOptions } from "@/lib/db";

// Theme options type
export interface ThemeOptions {
  accentColor?: string;
  [key: string]: string | undefined;
}

// Registry of available themes
// NOTE: When adding a new theme, import it here and add to this object.
// The Admin panel auto-discovers themes from the folder, but rendering
// requires explicit imports due to Next.js bundling constraints.
export const themes: Record<
  string,
  React.ComponentType<{ children: React.ReactNode; options?: ThemeOptions }>
> = {
  default: DefaultLayout,
  minimal: MinimalLayout,
};

export function ThemeProvider({
  theme,
  children,
}: {
  theme: string;
  children: React.ReactNode;
}) {
  // Get theme options from database
  const options = getThemeOptions(theme);

  const LayoutComponent = themes[theme] || DefaultLayout;
  return <LayoutComponent options={options}>{children}</LayoutComponent>;
}
