import { getAllUsers } from "@/lib/db";
import Link from "next/link";

export default function UsersPage() {
  const users = getAllUsers();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">User Management</h1>
      <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
        <table className="w-full">
          <thead className="bg-zinc-800">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-zinc-300">
                ID
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-zinc-300">
                Username
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-zinc-300">
                Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-zinc-300">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-zinc-800/50">
                <td className="px-6 py-4 text-sm text-zinc-400">{user.id}</td>
                <td className="px-6 py-4 text-sm text-white">
                  {user.username}
                </td>
                <td className="px-6 py-4 text-sm text-zinc-300">{user.name}</td>
                <td className="px-6 py-4">
                  <Link
                    href={`/admin/users/${user.id}`}
                    className="text-sm text-indigo-400 hover:text-indigo-300"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && (
          <div className="p-6 text-center text-zinc-500">No users found.</div>
        )}
      </div>
    </div>
  );
}
