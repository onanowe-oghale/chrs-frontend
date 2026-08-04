import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { AlertProvider } from "./context/AlertContext.jsx";
import ProtectedRoute from "./components/Auth/ProtectedRoute.jsx";
import AppShell from "./components/Common/AppShell.jsx";
import AlertDisplay from "./components/Alerts/AlertDisplay.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import CHWDashboardPage from "./pages/CHWDashboardPage.jsx";
import ReportSubmissionPage from "./pages/ReportSubmissionPage.jsx";
import AdminDashboardPage from "./pages/AdminDashboardPage.jsx";
import ReportsListPage from "./pages/ReportsListPage.jsx";
import AlertsPage from "./pages/AlertsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import UnauthorizedPage from "./pages/UnauthorizedPage.jsx";

const Guarded = ({ role, children }) => (
  <ProtectedRoute requiredRole={role}>
    <AppShell>{children}</AppShell>
  </ProtectedRoute>
);

export default function App() {
  return (
    <AuthProvider>
      <AlertProvider>
        <BrowserRouter>
          <AlertDisplay />
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route
              path="/dashboard"
              element={
                <Guarded role="chw">
                  <CHWDashboardPage />
                </Guarded>
              }
            />
            <Route
              path="/report"
              element={
                <Guarded role="chw">
                  <ReportSubmissionPage />
                </Guarded>
              }
            />
            <Route
              path="/admin"
              element={
                <Guarded role="admin">
                  <AdminDashboardPage />
                </Guarded>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <Guarded role="admin">
                  <ReportsListPage />
                </Guarded>
              }
            />
            <Route
              path="/admin/alerts"
              element={
                <Guarded role="admin">
                  <AlertsPage />
                </Guarded>
              }
            />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </AlertProvider>
    </AuthProvider>
  );
}
