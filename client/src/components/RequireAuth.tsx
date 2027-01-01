import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authCopy } from "../i18n/authCopy";
import { useLanguage } from "../i18n/LanguageContext";

// Use around pages that need a logged-in user.
export default function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const { lang } = useLanguage();

  if (loading) {
    return (
      <div className="page-bg flex min-h-screen items-center justify-center px-5 font-sans text-ink">
        {authCopy[lang].dashboard.loading}
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
