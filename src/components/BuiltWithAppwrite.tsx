'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export function BuiltWithAppwrite() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Avoid SSR mismatch
    return (
      <div className='flex items-center gap-2 opacity-0'>
        <Image src='/appwrite_full_light.svg' alt='appwrite icon' width={128} height={128} />
      </div>
    );
  }

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const appwriteLogo = currentTheme === 'dark' ? '/appwrite_full_dark.svg' : '/appwrite_full_light.svg';

  return (
    <div className='flex items-center gap-2' key={currentTheme}>
      <Image src={appwriteLogo} alt='appwrite icon' width={128} height={128} priority />
    </div>
  );
}
