import { useEffect, useState } from 'react';
import Icon from '../components/Icon.jsx';
import BarRow from '../components/BarRow.jsx';
import { AREA } from '../utils/data.js';
import { psiColor } from '../utils/planner.js';

export default function TellPage({ t, num, gas, setGas, cut, setCut, submit }) {
  const [bill, setBill] = useState(null);
  const [shareArea, setShareArea] = useState(true);
  useEffect(() => () => bill && URL.revokeObjectURL(bill.url), [bill]);

  function onBill(e) {
    const f = e.target.files[0];
    if (f && f.type.startsWith('image/')) setBill({ url: URL.createObjectURL(f), name: f.name });
  }

  return (
    <>
      <h1 className="page-title">① {t('tell')}</h1>
      <p className="sub">{t('tellSub')}</p>
      <div className="grid-2">
        <div>
          <section className="card">
            <label className="lb" htmlFor="gas">{t('gas')} <output>{num(gas)} PSI</output></label>
            <input id="gas" type="range" min="0.5" max="6" step="0.1" value={gas} onChange={(e) => setGas(+e.target.value)} />
          </section>
          <section className="card">
            <div className="lb" id="cutl">{t('cut')}</div>
            <div className="step" role="group" aria-labelledby="cutl">
              <button onClick={() => setCut(Math.max(0, cut - 1))} aria-label="Fewer hours">−</button>
              <b>{num(cut)} {t('hr')}</b>
              <button onClick={() => setCut(Math.min(8, cut + 1))} aria-label="More hours">+</button>
            </div>
          </section>
          <section className="card">
            <label className="upload">
              <input type="file" accept="image/*" onChange={onBill} />
              <span className="thumb">{bill ? <img src={bill.url} alt="Bill photo" /> : <Icon n="photo" />}</span>
              <span><b>{t('bill')}</b><br /><small className="muted">{bill ? bill.name : t('billHint')}</small></span>
            </label>
            {bill && <p className="ai">✓ {t('aiRead')}: ৳{num(482300)} · {num(61200)} kWh · Titas Gas ৳{num(318750)}</p>}
          </section>
          <button className="btn" onClick={submit}>{t('submit')}</button>
        </div>
        <section className="card">
          <div className="lb">{t('area')} <small className="muted">{t('ago')}</small></div>
          {AREA.map((a) => {
            const p = Math.max(0.3, gas + a.p);
            return <BarRow key={a.n} label={a.n} value={`${num(+p.toFixed(1))} PSI`} pct={(p / 6) * 100} color={psiColor(p)} />;
          })}
          <label className="chk">
            <input type="checkbox" checked={shareArea} onChange={(e) => setShareArea(e.target.checked)} /> {t('shareArea')}
          </label>
        </section>
      </div>
    </>
  );
}
