
import { Suspense } from "react";
import { io } from "next/cache";
import { requireAdmin } from "@/lib/supabase/adminGuard";
import AdminDashboard from "./DashboardContent";

async function AdminContent() {
  await io();

  await requireAdmin();

  return <AdminDashboard />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7F2E9] p-10">
          <p className="font-serif text-2xl text-[#542B31]">
            Loading dashboard...
          </p>
        </main>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
