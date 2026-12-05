import Icon from './Icon.jsx';

export default function BottomNav({ route, go, t, lateCount }) {
  return (
    <nav className="bottomnav" aria-label="Screens">
      {['tell', 'risk', 'plan', 'rep'].map((k) => (
        <button key={k} aria-current={route === k ? 'page' : undefined} onClick={() => go(k)}>
          <span className="bn-ico"><Icon n={k} />{k === 'risk' && lateCount > 0 && <i className="dot" />}</span>
          {t(k)}
        </button>
      ))}
    </nav>
  );
}
