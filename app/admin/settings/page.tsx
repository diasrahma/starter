import { getSiteSettings } from "@/lib/db";
import SettingsForm from "./form";
import ExportImportButtons from "@/components/admin/export-import";

export default function AdminSettings() {
  const settings = getSiteSettings();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Site Settings</h1>
        <ExportImportButtons />
      </div>
      <SettingsForm initialSettings={settings} />
    </div>
  );
}
