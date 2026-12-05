export default function NetBanner({ online, setOnline, queue, t, num }) {
  return (
    <div className={'net' + (online ? ' on' : '')} role="status">
      <span>● {online ? t('online') : t('offline')}{queue ? ` · ${num(queue)} ⇡` : ''}</span>
      <button onClick={() => setOnline(!online)}>{t('toggle')}</button>
    </div>
  );
}
