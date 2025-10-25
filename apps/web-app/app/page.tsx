'use client';
import { useEffect, useState, useTransition } from 'react';
import { generateRandomId } from '@shared/utils/generateRandomId';

export default function Home() {
  const [loading, startFetchingTransition] = useTransition();
  const [result, setResult] = useState<{ incremental: number }>();

  useEffect(() => {
    const interval = setInterval(() => {
      startFetchingTransition(async () => {
        const res = await fetch('http://localhost:4000');
        if (res.ok) {
          const formatted = await res.json();
          setResult(formatted);
        }
      });
    }, 5000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <p className="text-lg font-medium">{generateRandomId()}</p>
      <p className="text-lg font-medium" font-meduim>
        {loading ? 'Loading....' : result?.incremental}
      </p>
    </div>
  );
}
