import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import { Sidebar } from "@/components/layout/shell";
import { ToastProvider } from "@/components/ui/toaster";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <SessionProvider session={session}>
      <ToastProvider>
        <div className="app-layout">
          <Sidebar />
          <div className="main-content">{children}</div>
        </div>
      </ToastProvider>
    </SessionProvider>
  );
}
