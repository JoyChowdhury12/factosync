import Icon from './Icon.jsx';
import scene from '../assets/factory.svg';

const NAV = ['tell', 'risk', 'plan', 'rep'];

export default function Sidebar({ route, go, t, num, lateCount, factory }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="./icon.svg" alt="" width="40" height="40" />
        <div><b>FactoSync</b><small>{factory.name}</small></div>
      </div>
      <nav aria-label="Main">
        {NAV.map((k, i) => (
          <button key={k} className="navlink" aria-current={route === k ? 'page' : undefined} onClick={() => go(k)}>
            <Icon n={k} /> <span>{num(i + 1)} · {t(k)}</span>
            {k === 'risk' && lateCount > 0 && <em className="badge" aria-label={`${lateCount} late`}>{num(lateCount)}</em>}
          </button>
        ))}
      </nav>
      <figure className="scene">
        <img src={scene} alt="Factory with a gas line, a cut power line and a backup generator" />
        <figcaption>Gas goes. Power goes. Your shipment should not.</figcaption>
      </figure>
    </aside>
  );
}
