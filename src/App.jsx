import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import OnboardingSchool from "./pages/OnboardingSchool";
import PendingApprovals from "./pages/PendingApprovals";
import SchoolsList from "./pages/SchoolsList";
import PlaceholderPage from "./pages/PlaceholderPage";
import { ThemeProvider } from "./contexts/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/onboarding" element={<OnboardingSchool />} />
          <Route path="/pending-approvals" element={<PendingApprovals />} />
          <Route path="/schools" element={<SchoolsList />} />
          {/* <Route path="/timetable" element={<PlaceholderPage title="Time Table" />} /> */}
          {/* <Route path="/messages" element={<PlaceholderPage title="Messages" />} /> */}
          {/* <Route path="/settings" element={<PlaceholderPage title="Settings" />} /> */}
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ThemeProvider>
  );
}
