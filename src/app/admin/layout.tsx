
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F7F2E9] lg:flex-row">
      <AdminSidebar />

      <div className="min-h-screen min-w-0 flex-1 overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}
