// Rule-based risk + plan (Round 3 scope). Swap for OR-Tools on the server later.
const SHIFT = 14; // working hours per day
const GEN_COVER = 0.6; // generator covers 60% of cut hours
const GOOD_PSI = 4; // pressure at which gas-heavy lines run full speed
export const CUT_START = 12; // forecast cut window starts at noon (sample)

export function calcRisks(orders, gas, cut) {
  const power = SHIFT - cut + cut * GEN_COVER;
  const gasF = Math.min(1, Math.max(0.2, gas / GOOD_PSI));
  return orders
    .map((o) => {
      const perDay = power * (o.gas ? gasF : 1);
      const need = o.hrs / perDay + o.fab;
      const r = need / o.due;
      return { ...o, need, r, level: r > 1 ? 'late' : r > 0.8 ? 'watch' : 'ok' };
    })
    .sort((a, b) => b.r - a.r);
}

const hh = (h) => String(h).padStart(2, '0') + ':00';

export function buildPlan(risks, cut) {
  const gasFirst = [...risks].sort((a, b) => b.gas - a.gas || b.r - a.r)[0];
  const rest = risks.filter((o) => o.id !== gasFirst.id);
  const after = cut > 0 ? CUT_START + cut : CUT_START;
  const slots = [{ time: '06:00', o: gasFirst, why: 'gasGood' }];
  if (cut > 0) slots.push({ time: hh(CUT_START), svc: true });
  if (rest[0]) slots.push({ time: hh(after), o: rest[0] });
  if (rest[1]) slots.push({ time: hh(Math.min(after + 4, 20)), o: rest[1] });
  rest.slice(2).forEach((o) => slots.push({ later: true, o }));
  return slots;
}

// sample forecast: pressure higher before 10:00, lowest midday
export const forecast = (gas, cut) =>
  Array.from({ length: 16 }, (_, i) => {
    const h = i + 6;
    const p = gas * (h < 10 ? 1.25 : h < 17 ? 0.8 : 1);
    return { h, p, off: h >= CUT_START && h < CUT_START + cut };
  });

export const psiColor = (p) => (p >= 3 ? 'var(--grn)' : p >= 2 ? 'var(--amb)' : 'var(--red)');
export const levelColor = { late: 'var(--red)', watch: 'var(--amb)', ok: 'var(--grn)' };
export const lakh = (v) => +(v / 100000).toFixed(1);
export const dieselToday = (cut) => Math.round(cut * GEN_COVER * 18 * 104); // L/h × ৳/L, sample rates

export function buyerMsg(o, gas, factory) {
  const d = Math.max(1, Math.ceil(o.need - o.due));
  return `Dear ${o.buyer.split(' (')[0]} team,

Due to national gas rationing in Narayanganj (supply at ${gas} PSI this week), Order ${o.id} (${o.qty.toLocaleString('en-US')} pcs ${o.item.en}) needs about ${d} extra day(s). We have re-planned production to run it first each morning. Could we confirm a revised ex-factory date of +${d} days by sea, instead of air freight?

Daily progress updates will follow.
${factory}`;
}

// self-check: worse gas can never make an order safer
{
  const a = calcRisks([{ id: 'x', hrs: 50, due: 5, gas: true, fab: 0 }], 4, 0)[0].r;
  const b = calcRisks([{ id: 'x', hrs: 50, due: 5, gas: true, fab: 0 }], 1, 4)[0].r;
  console.assert(b > a, 'planner: risk should rise when gas/power drop');
}
