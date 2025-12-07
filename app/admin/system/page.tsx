import fs from "fs";
import path from "path";

// Get directory size recursively
function getDirSize(dirPath: string): number {
  let size = 0;
  try {
    if (!fs.existsSync(dirPath)) return 0;
    const files = fs.readdirSync(dirPath);
    for (const file of files) {
      const filePath = path.join(dirPath, file);
      const stats = fs.statSync(filePath);
      if (stats.isFile()) {
        size += stats.size;
      } else if (stats.isDirectory()) {
        size += getDirSize(filePath);
      }
    }
  } catch {
    // Ignore errors
  }
  return size;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

export default function SystemPage() {
  const nextVersion = process.env.npm_package_dependencies_next || "16.x";
  const nodeVersion = process.version;

  // Database size
  const dbPath = path.join(process.cwd(), "data.db");
  const dbSize = fs.existsSync(dbPath) ? fs.statSync(dbPath).size : 0;

  // Uploads folder size
  const uploadsPath = path.join(process.cwd(), "public", "uploads");
  const uploadsSize = getDirSize(uploadsPath);

  // Count files in uploads
  let uploadsCount = 0;
  try {
    if (fs.existsSync(uploadsPath)) {
      uploadsCount = fs.readdirSync(uploadsPath).length;
    }
  } catch {
    // Ignore
  }

  const systemInfo = [
    { label: "Node.js Version", value: nodeVersion },
    { label: "Next.js Version", value: "16.0.7" },
    { label: "Database Size", value: formatBytes(dbSize) },
    {
      label: "Uploads Folder",
      value: `${formatBytes(uploadsSize)} (${uploadsCount} files)`,
    },
    { label: "Environment", value: process.env.NODE_ENV || "development" },
    { label: "Platform", value: process.platform },
    { label: "Architecture", value: process.arch },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">System Information</h1>

      <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
        <table className="w-full">
          <tbody className="divide-y divide-zinc-800">
            {systemInfo.map((item) => (
              <tr key={item.label} className="hover:bg-zinc-800/50">
                <td className="px-6 py-4 text-sm font-medium text-zinc-300 w-1/3">
                  {item.label}
                </td>
                <td className="px-6 py-4 text-sm text-white font-mono">
                  {item.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-bold mb-4">Server Time</h2>
        <p className="text-zinc-400 font-mono">{new Date().toISOString()}</p>
      </div>
    </div>
  );
}
