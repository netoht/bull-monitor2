import React from 'react';
import 'codemirror/addon/lint/lint.css';
import 'codemirror/addon/lint/json-lint';
import 'codemirror/addon/lint/lint';
import 'codemirror/addon/edit/matchbrackets';
import 'codemirror/addon/edit/closebrackets';
import 'codemirror/mode/javascript/javascript';
import 'codemirror/lib/codemirror.css';
import 'codemirror/theme/material.css';
import 'codemirror/theme/monokai.css';
import 'codemirror/theme/dracula.css';
import 'codemirror/theme/solarized.css';
import 'codemirror/keymap/sublime';
import 'codemirror/keymap/emacs';
import 'codemirror/keymap/vim';
import type { Maybe } from '@/typings/utils';
import { Controlled as CodeMirror } from 'react-codemirror2';
// @ts-ignore
import jsonlint from 'jsonlint-mod';
import { useCodeEditorStore } from '@/stores/code-editor';
import shallow from 'zustand/shallow';
// @ts-ignore
window.jsonlint = jsonlint;
import { Button } from '@/components/ui/button';
import { JsonService } from '@/services/json';

type TProps = {
  value?: Maybe<string>;
  onChange?: (value: string) => void;
  readOnly?: boolean;
};

const CodeEditor = (props: TProps) => {
  const [theme, keyMap, tabSize] = useCodeEditorStore(
    (state) => [state.theme, state.keyMap, state.tabSize],
    shallow
  );
  const formatValue = () => {
    if (props.onChange && props.value) {
      props.onChange(
        JsonService.maybeStringify(JsonService.maybeParse(props.value))
      );
    }
  };
  return (
    <div className="w-full relative">
      <CodeMirror
        onBeforeChange={(_editor, _data, value) => {
          if (props.onChange) {
            props.onChange(value);
          }
        }}
        options={{
          // @ts-ignore
          autoCloseBrackets: true,
          matchBrackets: true,
          lineWrapping: true,
          readOnly: props.readOnly,
          theme,
          tabSize,
          indentUnit: tabSize,
          lint: true,
          lineNumbers: true,
          mode: 'application/json',
          keyMap,
        }}
        value={props.value as string}
      />
      {!props.readOnly && props.value && (
        <div className="absolute right-1 top-1 z-[2]" onClick={formatValue}>
          <Button variant="secondary" size="sm">
            Format
          </Button>
        </div>
      )}
    </div>
  );
};
export default CodeEditor;
