import { Navbar } from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { useSidebar } from "../contexts/SidebarContext";

export function MainLayout() {
  const { sidebarOpen } = useSidebar();

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      <Navbar />
      {/* Main Content Area */}
      <main
        style={{
          paddingTop: "80px",
          transition: "margin-left 0.3s",
          marginLeft: sidebarOpen ? "256px" : "0",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}
