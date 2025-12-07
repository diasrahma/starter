"use client";

import { ToastProvider } from "@/components/ui/toast";

export default function AdminClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ToastProvider>{children}</ToastProvider>;
}
