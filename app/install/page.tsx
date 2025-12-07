import { isInstalled } from "@/lib/db";
import { redirect } from "next/navigation";
import InstallForm from "@/app/install/form";

export default function InstallPage() {
  if (isInstalled()) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-lg rounded-xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Welcome</h1>
          <p className="mt-2 text-gray-600">
            Let&apos;s set up your new website.
          </p>
        </div>
        <InstallForm />
      </div>
    </div>
  );
}
