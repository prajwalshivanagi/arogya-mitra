import { Link, Navigate, useParams } from "react-router-dom";
import PageShell, { PANEL } from "../components/PageShell";
import Icon from "../components/icons";
import type { FeatureModuleId } from "../i18n/appCopy";
import { appCopy } from "../i18n/appCopy";
import { CONTENT_MODULES, type ContentModuleId } from "../i18n/healthContent";
import { useLanguage } from "../i18n/LanguageContext";
import { MODULE_ICONS } from "../lib/moduleIcons";
import GadagInfoPage from "./GadagInfoPage";

// Block 10: information pages for Mother and Child Care, Food and Nutrition,
// Government Schemes and Health Awareness. Any other module id shows the
// "coming soon" card.
export default function ModuleSoonPage() {
  const { moduleId } = useParams();
  const { lang } = useLanguage();
  const t = appCopy[lang];

  if (!moduleId || !(moduleId in MODULE_ICONS)) {
    return <Navigate to="/dashboard" replace />;
  }
  const id = moduleId as FeatureModuleId;
  const info = t.modules[id];

  if ((CONTENT_MODULES as string[]).includes(moduleId)) {
    return <GadagInfoPage id={id as ContentModuleId} />;
  }

  return (
    <PageShell icon={MODULE_ICONS[id]} tag={t.moduleSoon.badge} title={info.title} sub={t.moduleSoon.text}>
      <section className={`${PANEL} text-center`}>
        <p className="text-[15px] leading-relaxed text-ink">{t.moduleSoon.text}</p>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-[15px] font-semibold text-white shadow-pill transition hover:bg-brand-deep"
        >
          <Icon name="arrowLeft" className="h-4 w-4" />
          {t.moduleSoon.back}
        </Link>
      </section>
    </PageShell>
  );
}
