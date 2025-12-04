import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import shallow from 'zustand/shallow';
import { useSettingsModalStore } from '@/stores/settings-modal';
import Appearance from './Appearance';
import Preferences from './Preferences';
import CodeEditor from './CodeEditor';
import Network from './Network';

const Section: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-6">{children}</div>
);

const Header: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-lg font-semibold mb-2">{children}</h3>
);

const Settings = () => {
  const onClose = useSettingsModalStore((state) => state.close);
  return (
    <>
      <DialogHeader>
        <DialogTitle>Settings</DialogTitle>
      </DialogHeader>
      <DialogContent className="max-h-[60vh] overflow-y-auto">
        <Section>
          <Header>Appearance</Header>
          <Appearance />
        </Section>
        <Section>
          <Header>Network</Header>
          <Network />
        </Section>
        <Section>
          <Header>Text editor</Header>
          <CodeEditor />
        </Section>
        <Section>
          <Header>Preferences</Header>
          <Preferences />
        </Section>
      </DialogContent>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </DialogFooter>
    </>
  );
};

export default function SettingsModal() {
  const [isOpen, onClose] = useSettingsModalStore(
    (state) => [state.isOpen, state.close],
    shallow
  );
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <Settings />
    </Dialog>
  );
}
