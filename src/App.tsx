import { useState } from "react";
import { PageId } from "./types";
import { T } from "./theme";
import { Sidebar, Header, BottomNav } from "./components/layout";
import {
  DashboardPage, PropertiesPage, TenantsPage,
  PaymentsPage, MaintenancePage, LoginPage, Placeholder,
} from "./pages";

export default function App() {
  const [authed,      setAuthed]      = useState(false);
  const [page,        setPage]        = useState<PageId>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!authed) return <LoginPage onLogin={() => setAuthed(true)} />;

  const pages: Record<PageId, React.ReactNode> = {
    dashboard:   <DashboardPage   />,
    properties:  <PropertiesPage  />,
    tenants:     <TenantsPage     />,
    payments:    <PaymentsPage    />,
    maintenance: <MaintenancePage />,
    analytics:   <Placeholder title="Analytics"  />,
    leases:      <Placeholder title="Leases"     />,
    parking:     <Placeholder title="Parking"    />,
    inventory:   <Placeholder title="Inventory"  />,
    documents:   <Placeholder title="Documents"  />,
    ai:          <Placeholder title="AI Features"/>,
    settings:    <Placeholder title="Settings"   />,
  };

  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: "white", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <Sidebar   page={page} setPage={setPage} open={sidebarOpen} setOpen={setSidebarOpen} />
      <Header    setOpen={setSidebarOpen} page={page} />
      <main className="lg:ml-56 pt-14 pb-20 lg:pb-0 min-h-screen">
        <div className="p-4 sm:p-6">
          {pages[page]}
        </div>
      </main>
      <BottomNav page={page} setPage={setPage} />
    </div>
  );
}
