import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MantineProvider, createTheme } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { AppLayout } from "./components/AppLayout";
import { OnboardingPage } from "./pages/Onboarding";
import { DashboardPage } from "./pages/Dashboard";
import { LogPage } from "./pages/Log";
import { StatsPage } from "./pages/Stats";
import { MilestonesPage } from "./pages/Milestones";
import { SettingsPage } from "./pages/Settings";
import { useTaffstopStore } from "./store/useTaffstopStore";

const theme = createTheme({
  primaryColor: "teal",
  defaultRadius: "md",
  fontFamily:
    "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
});

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const profile = useTaffstopStore((s) => s.profile);
  if (!profile) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
}

function App() {
  const colorScheme = useTaffstopStore((s) => s.colorScheme);

  return (
    <MantineProvider theme={theme} forceColorScheme={colorScheme}>
      <Notifications />
      <BrowserRouter>
        <Routes>
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<DashboardPage />} />
            <Route path="/log" element={<LogPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/milestones" element={<MilestonesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MantineProvider>
  );
}

export default App;
