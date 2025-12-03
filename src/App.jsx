import AdminSidebar from "./components/dashboardLayout/sidebar/AdminSidebar";
import ActionButton from "./components/header/ActionButton";
import { SidebarProvider, SidebarTrigger } from "./components/ui/sidebar";
import Users from "./pages/Users";

export default function App() {
  return (
    <div>
      <SidebarProvider>
        <AdminSidebar />
        <main className="w-screen">
          <div className="w-full flex justify-between items-center px-4 py-4">
            <SidebarTrigger />
            <ActionButton />
          </div>
          <Users />
        </main>
      </SidebarProvider>
    </div>
  );
}
