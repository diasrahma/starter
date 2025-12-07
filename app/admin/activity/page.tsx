import { getActivityLog } from "@/lib/db";

export default function ActivityLogPage() {
  const logs = getActivityLog(100);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Activity Log</h1>
      <p className="text-zinc-400 mb-4 text-sm">
        Showing last 100 entries. Logs older than 30 days are automatically
        deleted.
      </p>

      <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
        {logs.length > 0 ? (
          <table className="w-full">
            <thead className="bg-zinc-800">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-zinc-300">
                  Time
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-zinc-300">
                  User
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-zinc-300">
                  Action
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-zinc-300">
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-zinc-800/50">
                  <td className="px-4 py-3 text-sm text-zinc-400 whitespace-nowrap">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-sm text-white">
                    {log.user_name}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <span className="px-2 py-1 bg-indigo-900/50 text-indigo-300 rounded text-xs">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-400 max-w-xs truncate">
                    {log.details || "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="p-6 text-center text-zinc-500">No activity logs yet.</p>
        )}
      </div>
    </div>
  );
}
