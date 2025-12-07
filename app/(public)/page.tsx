import { isInstalled } from "@/lib/db";
import { redirect } from "next/navigation";

export default function Home() {
  if (!isInstalled()) {
    redirect("/install");
  }

  return (
    <div className="prose lg:prose-xl">
      <h2>Welcome to your new site!</h2>
      <p>
        This is the homepage content. The layout surrounding this content is
        determined by the active theme.
      </p>
      <p>
        You can go to <a href="/admin">/admin</a> to change the theme.
      </p>
      {/* Test content to fill space */}
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
    </div>
  );
}
