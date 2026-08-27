'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      type="button"
      title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
      className="p-2 rounded-xl text-muted-foreground hover:bg-accent hover:text-foreground transition flex items-center justify-center gap-1.5 border border-border/50"
    >
      {theme === 'dark' ? (
        <>
          <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
          <span className="text-[11px] font-semibold text-amber-300 hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="w-4 h-4 text-indigo-600 animate-pulse" />
          <span className="text-[11px] font-semibold text-indigo-700 hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  );
}
