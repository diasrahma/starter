import { getThemeOptionsSchema } from "@/lib/themes";
import { getThemeOptions } from "@/lib/db";
import { notFound } from "next/navigation";
import ThemeOptionsForm from "@/app/admin/themes/[name]/form";

export default async function ThemeOptionsPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const schema = getThemeOptionsSchema(name);

  if (!schema) {
    notFound();
  }

  const currentOptions = getThemeOptions(name);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Theme Options: {name}</h1>
      <p className="text-zinc-400 mb-6">
        Customize this theme&apos;s appearance.
      </p>
      <ThemeOptionsForm
        themeName={name}
        schema={schema}
        currentOptions={currentOptions}
      />
    </div>
  );
}
