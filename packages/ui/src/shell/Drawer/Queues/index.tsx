import React, { useCallback } from 'react';
import { useDrawerState } from '@/stores/drawer';
import Queue from './Queue';
import { useAtom } from 'jotai';
import {
  activeQueueAtom,
  activeQueueLabelAtom,
  activeStatusAtom,
} from '@/atoms/workspaces';
import { useMaybeGroupQueuesByPrefix } from './hooks';
import { useUpdateAtom } from 'jotai/utils';
import type { GetQueuesQuery, JobStatus } from '@/typings/gql';
import type { Maybe } from '@/typings/utils';

type TProps = {
  queues: NonNullable<GetQueuesQuery['queues']>;
};

export default function DrawerQueuesList({ queues }: TProps) {
  const groupedQueues = useMaybeGroupQueuesByPrefix(queues);
  const [activeQueue, changeActiveQueue] = useAtom(activeQueueAtom);
  const changeActiveQueueLabel = useUpdateAtom(activeQueueLabelAtom);
  const changeActiveStatus = useUpdateAtom(activeStatusAtom);
  const closeDrawer = useDrawerState((state) => state.close);

  const onSelect = useCallback(
    (queue: string, label: string, status?: Maybe<JobStatus>) => {
      changeActiveQueue(queue);
      changeActiveQueueLabel(label);
      if (status) {
        changeActiveStatus(status);
      }
      closeDrawer();
    },
    []
  );

  const renderQueue = (queue: TProps['queues'][0]) => {
    return (
      <Queue
        onSelect={onSelect}
        isSelected={activeQueue === queue.id}
        key={queue.id}
        queue={queue}
      />
    );
  };

  if (groupedQueues) {
    return (
      <>
        {Object.entries(groupedQueues).map(([prefix, queues]) => (
          <div key={prefix}>
            <div className="px-4 py-2 text-sm font-semibold text-muted-foreground">
              {prefix}
            </div>
            <div>{queues.map(renderQueue)}</div>
          </div>
        ))}
      </>
    );
  }

  return <div>{queues.map(renderQueue)}</div>;
}
