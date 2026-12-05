import OrderCard from '../components/OrderCard.jsx';
import { lakh } from '../utils/planner.js';

export default function RiskPage(p) {
  const { t, num, risks, gas, cut, go } = p;
  const late = risks.filter((o) => o.level === 'late');
  const total = late.reduce((s, o) => s + o.late, 0);
  return (
    <>
      <h1 className="page-title">② {t('risk')}</h1>
      <p className="sub">{t('riskSub')} · {num(gas)} PSI · {num(cut)} {t('hr')}</p>
      {late.length > 0 && (
        <div className="card total">
          <span>{t('atRisk')} ({num(late.length)})</span>
          <b>৳{num(lakh(total))} {t('lakh')}</b>
        </div>
      )}
      <div className="cards">
        {risks.map((o) => <OrderCard key={o.id} o={o} {...p} />)}
      </div>
      <button className="btn narrow" onClick={() => go('plan')}>{t('seePlan')}</button>
    </>
  );
}
