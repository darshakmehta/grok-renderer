import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'grok_renderer_dark';

const DarkToggle: React.FC = () => {
  const [dark, setDark] = useState<boolean>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? stored === '1' : false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEY, dark ? '1' : '0');
  }, [dark]);

  return (
    <button
      aria-label='Toggle dark mode'
      onClick={() => setDark((d) => !d)}
      className='ml-4 px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-sm'
    >
      {dark ? 'Dark' : 'Light'}
    </button>
  );
};

export default DarkToggle;
