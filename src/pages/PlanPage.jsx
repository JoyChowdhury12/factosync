import Forecast from '../components/Forecast.jsx';
import { bnDigits } from '../utils/i18n.js';

export default function PlanPage({ t, lang, gas, cut, plan, approved, approve, go }) {
  const time = (s) => (s.later ? t('tmrw') : lang === 'bn' ? bnDigits(s.time) : s.time);
  return (
    <>
      <h1 className="page-title">③ {t('plan')}</h1>
      <p className="sub">{t('planSub')}</p>
      <div className="grid-2">
        <Forecast gas={gas} cut={cut} t={t} lang={lang} />
        <section className="card">
          <ol className="timeline">
            {plan.map((s, i) => (
              <li key={i} className={s.svc ? 'svc' : 'tag-line-' + s.o.level}>
                <time>{time(s)}</time>
                {s.svc ? (
                  <div><b>{t('svc')}</b><small>{t('svcWhy')}</small></div>
                ) : (
                  <div>
                    <b>{s.later ? t('later') : t('run')}: Order {s.o.id} · {s.o.item[lang]}</b>
                    <small>{s.why && t(s.why) + ' · '}<span className={'tag tag-' + s.o.level}>{t(s.o.level)}</span></small>
                  </div>
                )}
              </li>
            ))}
          </ol>
          <button className={'btn' + (approved ? ' done' : '')} disabled={approved} onClick={approve}>
            {approved ? '✓ ' : ''}{t('approve')}
          </button>
          <button className="btn ghost" onClick={() => go('tell')}>{t('edit')}</button>
        </section>
      </div>
    </>
  );
}
