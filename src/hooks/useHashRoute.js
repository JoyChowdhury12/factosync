import { useEffect, useState } from 'react';

// plain #name routing: works on any static host without server config
export default function useHashRoute(routes, fallback) {
  const read = () => {
    const h = location.hash.slice(1);
    return routes.includes(h) ? h : fallback;
  };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  const go = (r) => {
    location.hash = r;
    window.scrollTo({ top: 0 });
  };
  return [route, go];
}
