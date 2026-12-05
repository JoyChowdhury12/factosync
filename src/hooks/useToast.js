import { useEffect, useState } from 'react';

export default function useToast(ms = 2600) {
  const [toast, setToast] = useState('');
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), ms);
    return () => clearTimeout(id);
  }, [toast, ms]);
  return [toast, setToast];
}
