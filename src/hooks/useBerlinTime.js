import { useEffect, useState } from 'react';

function formatBerlinTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZoneName: 'short',
    }).format(new Date());
  } catch {
    return 'CET';
  }
}

export function useBerlinTime() {
  const [time, setTime] = useState(formatBerlinTime);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatBerlinTime());
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
