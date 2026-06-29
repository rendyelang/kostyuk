import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { StoreProvider, useStore } from "./lib/store";
import { Toaster } from "./components/ui/sonner";
import { Landing } from "./components/landing/Landing";
import { Login } from "./components/auth/Login";
import { Register } from "./components/auth/Register";
import { DashboardLayout } from "./components/dashboard/DashboardLayout";
import { Overview } from "./components/dashboard/Overview";
import { RoomManagement } from "./components/dashboard/RoomManagement";
import { Subscription } from "./components/dashboard/Subscription";
import { Billing } from "./components/dashboard/Billing";
import { Settings } from "./components/dashboard/Settings";

// Keeps signed-in users out of the public auth pages.
function PublicOnly({ children }: { children: React.ReactNode }) {
  const { currentUser, loading } = useStore();
  if (loading) return null;
  if (currentUser) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        path="/login"
        element={
          <PublicOnly>
            <Login />
          </PublicOnly>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnly>
            <Register />
          </PublicOnly>
        }
      />
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="rooms" element={<RoomManagement />} />
        <Route path="subscription" element={<Subscription />} />
        <Route path="billing" element={<Billing />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster position="top-right" richColors />
      </BrowserRouter>
    </StoreProvider>
  );
}
