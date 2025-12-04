import React from 'react';
import Drawer from './Drawer';
import AppBar from './AppBar';
import SettingsModal from '../components/Settings';
import RedisInfoModal from '../components/RedisInfo';
import { useCreateFirstWorkspace } from '@/hooks/use-create-first-workspace';
import { useDrawerState } from '@/stores/drawer';
import { useAtomValue } from 'jotai/utils';
import { activeQueueAtom } from '@/atoms/workspaces';
import WorkspacePicker from './WorkspacePicker';

const Shell: React.FC<{ children: React.ReactNode }> = (props) => {
  useCreateFirstWorkspace();
  const drawerWidth = useDrawerState((state) => state.defaultWidth);
  const activeQueue = useAtomValue(activeQueueAtom);
  const rootStyle = {
    '--drawer-width': `${drawerWidth}px`,
  } as React.CSSProperties;

  return (
    <div style={rootStyle} className="flex h-screen overflow-hidden">
      <AppBar />
      <Drawer />
      <main className="flex flex-col flex-1 p-4 overflow-auto w-0">
        <div className="h-14" />
        {activeQueue && (
          <div className="flex flex-col flex-1 gap-4">
            <WorkspacePicker />
            <div className="flex-1 min-h-0">{props.children}</div>
          </div>
        )}
      </main>
      <SettingsModal />
      <RedisInfoModal />
    </div>
  );
};

export default Shell;
