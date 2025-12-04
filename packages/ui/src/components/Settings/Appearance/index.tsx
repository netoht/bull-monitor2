import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { SUPPORTED_PALETTES, useThemeStore } from '@/stores/theme';
import shallow from 'zustand/shallow';

export default function AppearanceSettings() {
  const [theme, palette, changeTheme, changePalette] = useThemeStore(
    (state) => [
      state.theme,
      state.palette,
      state.changeTheme,
      state.changePalette,
    ],
    shallow
  );
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="appearance_theme">Theme</Label>
        <Select
          value={theme}
          onValueChange={(value) => changeTheme(value as any)}
        >
          <SelectTrigger id="appearance_theme">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="appearance_palette">Palette</Label>
        <Select
          value={palette}
          onValueChange={(value) => changePalette(value as any)}
        >
          <SelectTrigger id="appearance_palette">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SUPPORTED_PALETTES.map((p) => (
              <SelectItem key={p} value={p}>
                {p}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
