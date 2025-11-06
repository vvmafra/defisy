import { Button, Icon, Layout } from "@stellar/design-system";
import "./App.module.css";
import { Routes, Route, Outlet, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Debugger from "./pages/Debugger.tsx";
import Settings from "./pages/Settings";
import { LogoWithText } from "./components/Logo";

// Settings Icon Component - Simple gear icon
const SettingsIcon = ({ size = "sm" }: { size?: string }) => {
  const s = size === "sm" ? "16" : size === "lg" ? "24" : "20";
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v4m0 14v4m9-9h-4m-14 0H1m15.364-6.364l-2.828 2.828m-6.728 0L5.636 5.636M18.364 18.364l-2.828-2.828M5.636 18.364l2.828-2.828" />
    </svg>
  );
};

const AppLayout: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <main style={{ background: "linear-gradient(180deg, #0F0F1E 0%, #1A1A2E 100%)", minHeight: "100vh" }}>
      <header
        style={{
          background: "rgba(15, 15, 30, 0.95)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(91, 76, 245, 0.2)",
          padding: "12px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <LogoWithText size="md" />
        <Button
          variant="tertiary"
          size="sm"
          onClick={() => navigate("/settings")}
          style={{
            background: "rgba(91, 76, 245, 0.1)",
            border: "1px solid rgba(91, 76, 245, 0.3)",
            color: "#FFFFFF",
            padding: "8px 12px",
            minWidth: "auto",
          }}
        >
          <SettingsIcon size="sm" />
        </Button>
      </header>
      <Outlet />
      <footer
        style={{
          padding: "24px 16px",
          borderTop: "1px solid rgba(91, 76, 245, 0.2)",
          textAlign: "center",
          background: "rgba(15, 15, 30, 0.5)",
        }}
      >
        <span style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "14px" }}>
          © {new Date().getFullYear()} DeFisy. Built with ❤️ for Scaffold Stellar
          Hackathon 2025
        </span>
      </footer>
    </main>
  );
};

function App() {
  return (
    <Routes>
      {/* Home page with custom layout (no AppLayout wrapper) */}
      <Route path="/" element={<Home />} />

      {/* Routes with default AppLayout */}
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/debug" element={<Debugger />} />
        <Route path="/debug/:contractName" element={<Debugger />} />
      </Route>
    </Routes>
  );
}

export default App;
