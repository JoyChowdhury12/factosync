import BarRow from '../components/BarRow.jsx';
import { WEEKS, MONTH } from '../utils/data.js';
import { dieselToday } from '../utils/planner.js';

export default function ReportPage({ t, num, cut, copy }) {
  const maxLost = Math.max(...WEEKS.map((w) => w.lost));
  const maxDiesel = Math.max(...WEEKS.map((w) => w.diesel));
  const summary = `FactoSync — ${t('repSub')}: ${t('lost')} ${MONTH.lost} ${t('hr')}, ${t('diesel')} ৳${MONTH.diesel.toLocaleString('en-IN')}, ${t('saved')} ৳${MONTH.saved.toLocaleString('en-IN')}`;
  return (
    <>
      <h1 className="page-title">④ {t('rep')}</h1>
      <p className="sub">{t('repSub')}</p>
      <div className="kpis">
        <div className="card"><b>{num(MONTH.lost)} {t('hr')}</b><span>{t('lost')}</span></div>
        <div className="card"><b>৳{num(MONTH.diesel)}</b><span>{t('diesel')}</span></div>
        <div className="card good"><b>৳{num(MONTH.saved)}</b><span>{t('saved')}</span></div>
      </div>
      <div className="grid-2">
        <section className="card">
          <div className="lb">{t('lost')} ({t('hr')})</div>
          {WEEKS.map((w) => <BarRow key={w.w} label={`${t('week')} ${num(w.w)}`} value={num(w.lost)} pct={(w.lost / maxLost) * 100} />)}
        </section>
        <section className="card">
          <div className="lb">{t('diesel')}</div>
          {WEEKS.map((w) => <BarRow key={w.w} label={`${t('week')} ${num(w.w)}`} value={`৳${num(w.diesel)}`} pct={(w.diesel / maxDiesel) * 100} color="var(--mari)" />)}
        </section>
      </div>
      <p className="sub">{t('todayDiesel')}: ৳{num(dieselToday(cut))}</p>
      <button className="btn narrow" onClick={() => copy(summary, t('copied'))}>{t('share')}</button>
    </>
  );
}
