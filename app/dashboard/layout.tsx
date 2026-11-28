import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { AppDataProvider } from "@/lib/data-context";
import ClientOnly from "@/components/ClientOnly";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <AppDataProvider>
      <ClientOnly>
        <div className="flex min-h-screen" suppressHydrationWarning>
          <Sidebar />
          <div className="flex-1 min-w-0 flex flex-col">
            <Header />
            <main className="flex-1 px-5 lg:px-7 py-6">{children}</main>
          </div>
        </div>
      </ClientOnly>
    </AppDataProvider>
  );
}
