export default function TopBar({ factory, lang, setLang }) {
  return (
    <header className="topbar">
      <img className="topbar-logo" src="./icon.svg" alt="" width="34" height="34" />
      <div className="topbar-title">
        <b>{factory.name}</b>
        <small>{factory.area}</small>
      </div>
      <button className="chip" onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')} aria-label="Switch language">
        {lang === 'bn' ? 'English' : 'বাংলা'}
      </button>
    </header>
  );
}
