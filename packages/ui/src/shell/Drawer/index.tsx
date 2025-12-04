import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useDrawerState } from '@/stores/drawer';
import shallow from 'zustand/shallow';
import NetworkRequest from '@/components/NetworkRequest';
import {
  useFilteredQueues,
  useSortedQueues,
  useDraggerEventHandlers,
} from './hooks';
import QueuesList from './Queues';
import QueuesFilter from './Filter';
import QueuesSorter from './Sorter';
import { useQueuesQuery } from '@/hooks/use-queues-query';
import isempty from 'lodash/isEmpty';

export default function Drawer() {
  const { data, status, refetch, error } = useQueuesQuery();
  const [isOpen, closeDrawer] = useDrawerState(
    (state) => [state.isOpen, state.close],
    shallow
  );
  const { onMouseDown: onDraggerMouseDown } = useDraggerEventHandlers();
  const queues = data?.queues;
  const filteredQueues = useFilteredQueues(queues);
  const sortedQueues = useSortedQueues(filteredQueues);

  const drawerContent = (
    <>
      <div className="flex h-14 items-center">
        <Button variant="ghost" size="icon" onClick={closeDrawer}>
          <ChevronLeft className="h-5 w-5" />
        </Button>
      </div>
      <NetworkRequest error={error} status={status} refetch={refetch}>
        {isempty(queues) ? (
          <Alert variant="destructive">
            <AlertDescription>No queues</AlertDescription>
          </Alert>
        ) : (
          <>
            <div className="flex mt-2 mx-1 items-center gap-2">
              <QueuesFilter className="flex-1" />
              <QueuesSorter />
            </div>
            {sortedQueues && <QueuesList queues={sortedQueues} />}
          </>
        )}
      </NetworkRequest>
    </>
  );

  return (
    <nav className="w-auto relative md:w-[var(--drawer-width)] md:flex-shrink-0">
      <div
        onMouseDown={onDraggerMouseDown}
        className="w-1 cursor-ew-resize absolute top-0 -right-1 bottom-0 z-[1201] hidden md:block"
      />

      {/* Mobile drawer */}
      <Sheet open={isOpen} onOpenChange={(open) => !open && closeDrawer()}>
        <SheetContent
          side="left"
          className="w-[var(--drawer-width,280px)] p-0 md:hidden"
        >
          {drawerContent}
        </SheetContent>
      </Sheet>

      {/* Desktop drawer */}
      <div className="hidden md:block fixed left-0 top-0 bottom-0 w-[var(--drawer-width)] border-r bg-background z-40 overflow-y-auto">
        {drawerContent}
      </div>
    </nav>
  );
}
