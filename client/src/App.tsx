import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import RequireAuth from "./components/RequireAuth";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./i18n/LanguageContext";
import AshaPage from "./pages/AshaPage";
import AssistantPage from "./pages/AssistantPage";
import DashboardPage from "./pages/DashboardPage";
import EmergencyPage from "./pages/EmergencyPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import HistoryPage from "./pages/HistoryPage";
import HospitalsPage from "./pages/HospitalsPage";
import LoginPage from "./pages/LoginPage";
import ModuleSoonPage from "./pages/ModuleSoonPage";
import NewsPage from "./pages/NewsPage";
import ProfilePage from "./pages/ProfilePage";
import RemindersPage from "./pages/RemindersPage";
import SignupPage from "./pages/SignupPage";
import WelcomePage from "./pages/WelcomePage";

// Pages that need a login (blocks 4-11).
const protectedPages = [
  { path: "/dashboard", page: <DashboardPage /> },
  { path: "/assistant", page: <AssistantPage /> },
  { path: "/hospitals", page: <HospitalsPage /> },
  { path: "/module/:moduleId", page: <ModuleSoonPage /> },
  { path: "/reminders", page: <RemindersPage /> },
  { path: "/history", page: <HistoryPage /> },
  { path: "/asha", page: <AshaPage /> },
  { path: "/profile", page: <ProfilePage /> },
  { path: "/news", page: <NewsPage /> },
  { path: "/emergency", page: <EmergencyPage /> },
];

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            {protectedPages.map((item) => (
              <Route
                key={item.path}
                path={item.path}
                element={<RequireAuth>{item.page}</RequireAuth>}
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </LanguageProvider>
  );
}
