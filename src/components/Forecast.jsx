import { forecast, psiColor } from '../utils/planner.js';
import { bnDigits } from '../utils/i18n.js';

export default function Forecast({ gas, cut, t, lang }) {
  const hours = forecast(gas, cut);
  return (
    <section className="card">
      <div className="lb">{t('forecast')}</div>
      <div className="fc" role="img" aria-label={t('fcKey')}>
        {hours.map(({ h, p, off }) => {
          const label = String(h).padStart(2, '0');
          return (
            <div key={h} title={`${label}:00 · ${p.toFixed(1)} PSI${off ? ' · cut' : ''}`}>
              <i style={{ height: Math.min(100, (p / 6) * 100) + '%', background: psiColor(p) }} />
              <s className={off ? 'off' : ''} />
              {h % 4 === 2 && <span>{lang === 'bn' ? bnDigits(label) : label}</span>}
            </div>
          );
        })}
      </div>
      <small className="muted">{t('fcKey')}</small>
    </section>
  );
}
