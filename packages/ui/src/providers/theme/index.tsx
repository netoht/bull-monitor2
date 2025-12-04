import React from 'react';
import { useTheme } from '@/stores/theme';
import { TooltipProvider } from '@/components/ui/tooltip';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = (
  props
) => {
  useTheme(); // This hook applies the theme to the document

  return <TooltipProvider>{props.children}</TooltipProvider>;
};
