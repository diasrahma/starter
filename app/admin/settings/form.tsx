"use client";

import { useActionState, useState, useEffect, useRef } from "react";
import { saveSettings } from "@/lib/actions";
import { SiteSettings } from "@/lib/db";
import { useToast } from "@/components/ui/toast";

interface SettingsFormProps {
  initialSettings: SiteSettings;
}

export default function SettingsForm({ initialSettings }: SettingsFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveSettings,
    undefined
  );
  const [logo, setLogo] = useState(initialSettings.logo);
  const [favicon, setFavicon] = useState(initialSettings.favicon);
  const [uploading, setUploading] = useState(false);
  const toast = useToast();
  const lastStateRef = useRef<typeof state>(undefined);

  // Show toast when form submission completes
  useEffect(() => {
    if (state && state !== lastStateRef.current) {
      lastStateRef.current = state;
      if (state.success) {
        toast.success(state.message);
      } else {
        toast.error(state.message);
      }
    }
  }, [state, toast]);

  const handleFileUpload = async (file: File, type: "logo" | "favicon") => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        if (type === "logo") setLogo(data.url);
        else setFavicon(data.url);
        toast.success(`${type === "logo" ? "Logo" : "Favicon"} uploaded!`);
      }
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Upload failed");
    }
    setUploading(false);
  };

  return (
    <form action={formAction} className="space-y-6 max-w-2xl">
      {/* Site Name */}
      <div>
        <label
          htmlFor="siteName"
          className="block text-sm font-medium mb-2 text-zinc-300"
        >
          Site Name
        </label>
        <input
          type="text"
          id="siteName"
          name="siteName"
          defaultValue={initialSettings.siteName}
          className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-indigo-500 text-white"
          required
        />
      </div>

      {/* Site Description */}
      <div>
        <label
          htmlFor="siteDescription"
          className="block text-sm font-medium mb-2 text-zinc-300"
        >
          Site Description
        </label>
        <textarea
          id="siteDescription"
          name="siteDescription"
          defaultValue={initialSettings.siteDescription}
          rows={3}
          className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-indigo-500 text-white"
        />
      </div>

      {/* Logo Upload */}
      <div>
        <label className="block text-sm font-medium mb-2 text-zinc-300">
          Logo
        </label>
        <div className="flex items-center gap-4">
          {logo && (
            <img
              src={logo}
              alt="Logo"
              className="h-16 w-auto rounded border border-zinc-700"
            />
          )}
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              e.target.files?.[0] && handleFileUpload(e.target.files[0], "logo")
            }
            className="text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:text-white"
            disabled={uploading}
          />
        </div>
        <input type="hidden" name="logo" value={logo} />
      </div>

      {/* Favicon Upload */}
      <div>
        <label className="block text-sm font-medium mb-2 text-zinc-300">
          Favicon
        </label>
        <div className="flex items-center gap-4">
          {favicon && (
            <img
              src={favicon}
              alt="Favicon"
              className="h-8 w-8 rounded border border-zinc-700"
            />
          )}
          <input
            type="file"
            accept="image/*,.ico"
            onChange={(e) =>
              e.target.files?.[0] &&
              handleFileUpload(e.target.files[0], "favicon")
            }
            className="text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:text-white"
            disabled={uploading}
          />
        </div>
        <input type="hidden" name="favicon" value={favicon} />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending || uploading}
        className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
      >
        {isPending ? "Saving..." : uploading ? "Uploading..." : "Save Settings"}
      </button>
    </form>
  );
}
