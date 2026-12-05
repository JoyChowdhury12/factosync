import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import BottomNav from './components/BottomNav.jsx';
import NetBanner from './components/NetBanner.jsx';
import Toast from './components/Toast.jsx';
import TellPage from './pages/TellPage.jsx';
import RiskPage from './pages/RiskPage.jsx';
import PlanPage from './pages/PlanPage.jsx';
import ReportPage from './pages/ReportPage.jsx';
import useHashRoute from './hooks/useHashRoute.js';
import useToast from './hooks/useToast.js';
import { ORDERS, FACTORY } from './utils/data.js';
import { calcRisks, buildPlan } from './utils/planner.js';
import { makeT, makeNum } from './utils/i18n.js';

export const ROUTES = ['tell', 'risk', 'plan', 'rep'];
const PAGES = { tell: TellPage, risk: RiskPage, plan: PlanPage, rep: ReportPage };

export default function App() {
  const [route, go] = useHashRoute(ROUTES, 'tell');
  const [lang, setLang] = useState('bn');
  const [gas, setGas] = useState(2.1);
  const [cut, setCut] = useState(2);
  const [online, setOnline] = useState(true);
  const [queue, setQueue] = useState(0);
  const [approved, setApproved] = useState(false);
  const [toast, setToast] = useToast();

  const t = makeT(lang);
  const num = makeNum(lang);
  const risks = useMemo(() => calcRisks(ORDERS, gas, cut), [gas, cut]);
  const plan = useMemo(() => buildPlan(risks, cut), [risks, cut]);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => setApproved(false), [gas, cut]);
  useEffect(() => {
    if (online && queue) { setQueue(0); setToast(t('sent')); }
  }, [online]);

  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); setToast(msg); }
    catch { setToast(t('copyFail')); }
  }

  const ctx = {
    lang, t, num, gas, setGas, cut, setCut, risks, plan, online, go, copy, setToast,
    factory: FACTORY, approved,
    approve: () => { setApproved(true); setToast(t('approved')); },
    submit: () => {
      if (online) { setToast(t('sent')); go('risk'); }
      else { setQueue((q) => q + 1); setToast(t('queued')); }
    },
  };
  const Page = PAGES[route];
  const lateCount = risks.filter((o) => o.level === 'late').length;

  return (
    <div className="shell">
      <Sidebar route={route} go={go} t={t} num={num} lateCount={lateCount} factory={FACTORY} />
      <div className="main">
        <TopBar factory={FACTORY} lang={lang} setLang={setLang} />
        <NetBanner online={online} setOnline={setOnline} queue={queue} t={t} num={num} />
        <main className="content" key={route}>
          <Page {...ctx} />
          <p className="sample">{t('sample')}</p>
        </main>
      </div>
      <BottomNav route={route} go={go} t={t} lateCount={lateCount} />
      <Toast text={toast} />
    </div>
  );
}
