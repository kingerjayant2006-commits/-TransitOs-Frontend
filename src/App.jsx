import Vehicles from "./pages/vehicles/Vehicles";
import { Routes, Route, Navigate } from "react-router-dom";
import Drivers from "./pages/drivers/Drivers";
import SignIn from "./components/auth/SignIn";
import SignUp from "./components/auth/SignUp";
import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Shipments from "./pages/shipments/Shipments";
import Expenses from "./pages/expenses/Expenses";
import Settings from "./pages/settings/Settings";
import { AppDataProvider } from "./context/AppDataContext";
import { ThemeProvider } from "./context/ThemeContext";
import { getCurrentUser } from "./utils/auth";

function ProtectedRoute({ children }) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}

function App() {
  return (
    <ThemeProvider>
      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={<Navigate to="/signin" replace />}
        />

        {/* Authentication routes */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Dashboard routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppDataProvider>
                <DashboardLayout />
              </AppDataProvider>
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />

          <Route
            path="shipments"
            element={<Shipments />}
          />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="drivers" element={<Drivers />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="settings" element={<Settings />} />

          {/* Redirect unimplemented modules */}
          <Route
            path="*"
            element={<Navigate to="/dashboard" replace />}
          />
        </Route>

        {/* Invalid routes */}
        <Route
          path="*"
          element={<Navigate to="/signin" replace />}
        />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
