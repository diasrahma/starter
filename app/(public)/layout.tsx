import { getTheme } from "@/lib/db";
import { ThemeProvider } from "@/components/theme-provider";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch theme from DB (Server Side)
  let theme = "default";
  try {
    theme = getTheme();
  } catch (e) {
    console.error("Failed to load theme", e);
  }

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
