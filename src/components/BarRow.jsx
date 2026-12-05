export default function BarRow({ label, value, pct, color = 'var(--bar)' }) {
  return (
    <div className="bar">
      <span>{label}</span>
      <div className="track"><i style={{ width: Math.min(100, pct) + '%', background: color }} /></div>
      <em>{value}</em>
    </div>
  );
}
