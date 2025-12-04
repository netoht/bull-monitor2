import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useCodeEditorStore } from '@/stores/code-editor';
import shallow from 'zustand/shallow';

const AVAILABLE_THEMES = ['material', 'solarized', 'monokai', 'dracula'];
const AVAILABLE_KEY_MAP = ['vim', 'emacs', 'default', 'sublime'];
const AVAILABLE_TAB_SIZES = [2, 4, 8];

export default function CodeEditorSettings() {
  const [theme, changeTheme, keyMap, changeKeyMap, tabSize, changeTabSize] =
    useCodeEditorStore(
      (state) => [
        state.theme,
        state.changeTheme,
        state.keyMap,
        state.changeKeyMap,
        state.tabSize,
        state.changeTabSize,
      ],
      shallow
    );
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="editor-settings_theme">Theme</Label>
        <Select value={theme} onValueChange={changeTheme}>
          <SelectTrigger id="editor-settings_theme">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {AVAILABLE_THEMES.map((theme) => (
              <SelectItem key={theme} value={theme}>
                {theme}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="editor-settings_key-map">Key map</Label>
        <Select value={keyMap} onValueChange={changeKeyMap}>
          <SelectTrigger id="editor-settings_key-map">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {AVAILABLE_KEY_MAP.map((km) => (
              <SelectItem key={km} value={km}>
                {km}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="editor-settings_tab-size">Tab size</Label>
        <Select
          value={String(tabSize)}
          onValueChange={(v) => changeTabSize(Number(v))}
        >
          <SelectTrigger id="editor-settings_tab-size">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {AVAILABLE_TAB_SIZES.map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
