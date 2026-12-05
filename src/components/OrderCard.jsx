import { useState } from 'react';
import { levelColor, lakh, buyerMsg } from '../utils/planner.js';

export default function OrderCard({ o, lang, t, num, gas, factory, copy }) {
  const [open, setOpen] = useState(false);
  const msg = open ? buyerMsg(o, gas, factory.name) : '';
  return (
    <article className={'card order lvl-' + o.level}>
      <header>
        <b>Order {o.id} · {o.item[lang]}</b>
        <span className={'tag tag-' + o.level}>{t(o.level)}</span>
      </header>
      <p className="meta">
        {o.buyer} · {num(o.qty)} {t('pcs')} · {t('due')} {num(o.due)} {t('days')} · {t('need')} {num(Math.ceil(o.need))} {t('days')}
      </p>
      <div className="meter" aria-hidden="true"><i style={{ width: Math.min(100, o.r * 100) + '%', background: levelColor[o.level] }} /></div>
      {o.fab > 0 && <p className="meta warn">⚠ {t('fabStop')}: {o.sup} · +{num(o.fab)} {t('days')}</p>}
      {o.level !== 'ok' && (
        <p className="meta"><b className="ink">{t('costLate')}: ~৳{num(lakh(o.late))} {t('lakh')}</b> · {t('freight')}</p>
      )}
      {o.level === 'late' && (
        <button className="mini" aria-expanded={open} onClick={() => setOpen(!open)}>{t('askBuyer')}</button>
      )}
      {open && (
        <div className="draft">
          <textarea readOnly value={msg} aria-label="Buyer message" />
          <button className="mini" onClick={() => copy(msg, t('msgCopied'))}>{t('copy')}</button>
        </div>
      )}
    </article>
  );
}
