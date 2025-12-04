import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';
import { useAtomValue, useUpdateAtom } from 'jotai/utils';
import {
  activeWorkspaceIdAtom,
  addWorkspaceAtom,
  activeQueueAtom,
  activeQueueLabelAtom,
  removeWorkspaceAtom,
  workspacesListAtom,
  workspacesSizeAtom,
} from '@/atoms/workspaces';
import { useAtom } from 'jotai';
import { WorkspacesConfig } from '@/config/workspaces';
import { cn } from '@/lib/utils';

export default function WorkspacePicker() {
  const workspaces = useAtomValue(workspacesListAtom);
  const [activeWorkspace, changeActiveWorkspace] = useAtom(
    activeWorkspaceIdAtom
  );
  const workspacesSize = useAtomValue(workspacesSizeAtom);
  const addWorkspace = useUpdateAtom(addWorkspaceAtom);
  const queue = useAtomValue(activeQueueAtom) as string;
  const queueLabel = useAtomValue(activeQueueLabelAtom) as string;
  const removeWorkspace = useUpdateAtom(removeWorkspaceAtom);

  return (
    <Card className="mb-2 p-2 pb-0">
      <div className="flex justify-start flex-wrap mb-2 gap-2 max-w-full xl:flex-wrap overflow-x-auto">
        {workspaces.map(({ id, queueLabel }) => (
          <Badge
            key={id}
            variant={id === activeWorkspace ? 'default' : 'secondary'}
            className={cn(
              'cursor-pointer hover:opacity-80 transition-opacity flex items-center gap-1 text-sm px-3 py-1',
              id === activeWorkspace && 'ring-2 ring-primary'
            )}
            onClick={() => changeActiveWorkspace(id)}
          >
            {queueLabel}
            {workspacesSize > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeWorkspace(id);
                }}
                className="ml-1 hover:bg-white/20 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </Badge>
        ))}
        {workspacesSize < WorkspacesConfig.maxWorkspaces && (
          <Button
            onClick={() => addWorkspace({ queue, queueLabel })}
            aria-label="Add workspace"
            size="sm"
            variant="outline"
            className="h-auto py-1"
          >
            <Plus className="h-4 w-4" />
          </Button>
        )}
      </div>
    </Card>
  );
}
