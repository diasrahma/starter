import { getUserById } from "@/lib/db";
import { notFound } from "next/navigation";
import EditUserForm from "./form";

export default async function EditUserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = getUserById(parseInt(id));

  if (!user) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit User</h1>
      <EditUserForm user={user} />
    </div>
  );
}
