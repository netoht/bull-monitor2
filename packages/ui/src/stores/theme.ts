import { useEffect } from 'react';
import createStore from 'zustand';
import { persist } from 'zustand/middleware';
import { StorageConfig } from '@/config/storage';

// Paletas de cores usando valores HSL para Tailwind
const palettesMap = {
  deepPurple: { primary: '263.4 70% 50.4%', secondary: '0 72.2% 50.6%' },
  deepOrange: { primary: '14.3 80.6% 53.3%', secondary: '0 72.2% 50.6%' },
  blue: { primary: '221.2 83.2% 53.3%', secondary: '0 72.2% 50.6%' },
  indigo: { primary: '243.4 75.4% 58.6%', secondary: '0 72.2% 50.6%' },
  pink: { primary: '333.3 71.4% 50.6%', secondary: '0 72.2% 50.6%' },
  teal: { primary: '172.5 66% 50.4%', secondary: '0 72.2% 50.6%' },
  amber: { primary: '37.7 92.1% 50.2%', secondary: '0 72.2% 50.6%' },
  red: { primary: '0 72.2% 50.6%', secondary: '263.4 70% 50.4%' },
  lightBlue: { primary: '199.4 88.9% 48.4%', secondary: '0 72.2% 50.6%' },
  lightGreen: { primary: '87.9 54.8% 50.4%', secondary: '0 72.2% 50.6%' },
  blueGrey: { primary: '215.4 16.3% 46.9%', secondary: '0 72.2% 50.6%' },
  brown: { primary: '16.2 25.4% 44.7%', secondary: '0 72.2% 50.6%' },
  grey: { primary: '220 8.9% 46.1%', secondary: '0 72.2% 50.6%' },
  cyan: { primary: '187.7 71.4% 45.1%', secondary: '0 72.2% 50.6%' },
  yellow: { primary: '48.2 95.8% 53.1%', secondary: '0 72.2% 50.6%' },
};

type TTheme = 'light' | 'dark';
type TPalette = keyof typeof palettesMap;
export const SUPPORTED_PALETTES = Object.keys(palettesMap) as TPalette[];

type TState = {
  theme: TTheme;
  palette: TPalette;
  changeTheme: (theme: TTheme) => void;
  toggleTheme: () => void;
  changePalette: (palette: TPalette) => void;
};

export const useThemeStore = createStore<TState>(
  persist(
    (set) => ({
      palette: 'deepPurple',
      theme: 'dark',
      changeTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      changePalette: (palette) => set({ palette }),
    }),
    {
      name: `${StorageConfig.persistNs}theme`,
    }
  )
);

export const useTheme = () => {
  const { theme, palette, changeTheme, toggleTheme, changePalette } =
    useThemeStore();

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);

    // Apply custom palette colors
    const colors = palettesMap[palette];
    root.style.setProperty('--primary', colors.primary);
    root.style.setProperty('--ring', colors.primary);
  }, [theme, palette]);

  return {
    theme,
    palette,
    changeTheme,
    toggleTheme,
    changePalette,
  };
};
