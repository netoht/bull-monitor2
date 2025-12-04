import React, { memo, useCallback } from 'react';
import JobsCount from './JobsCount';
import { Pause, Ban } from 'lucide-react';
import { useJobsCountArray, useQueueWorkspaceLabel } from './hooks';
import type { GetQueuesQuery, JobStatus } from '@/typings/gql';
import type { Maybe } from '@/typings/utils';
import { cn } from '@/lib/utils';

type TProps = {
  queue: NonNullable<GetQueuesQuery['queues']>[0];
  isSelected: boolean;
  onSelect: (queue: string, label: string, status?: Maybe<JobStatus>) => void;
};

const DrawerQueue = (props: TProps) => {
  const workspaceLabel = useQueueWorkspaceLabel(props.queue);
  const { id, isPaused, readonly } = props.queue;

  const onSelect: React.MouseEventHandler<HTMLDivElement> = useCallback(
    (e) => {
      const tar = e.target as HTMLElement;
      const $statusChip = tar?.closest<HTMLElement>('[data-status]');
      let status: Maybe<JobStatus> = null;
      if ($statusChip) {
        status = $statusChip.dataset.status as JobStatus;
      }
      props.onSelect(id, workspaceLabel, status);
    },
    [id, workspaceLabel]
  );

  const countArray = useJobsCountArray(props.queue.jobsCounts);

  return (
    <div
      onClick={onSelect}
      className={cn(
        'relative flex items-start gap-2 px-4 py-2 pr-2 cursor-pointer hover:bg-accent transition-colors',
        props.isSelected && 'bg-accent'
      )}
    >
      {(readonly || isPaused) && (
        <div
          className="flex-shrink-0 w-8 flex items-center justify-center"
          title={isPaused ? 'Paused' : 'Readonly'}
        >
          {isPaused ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Ban className="h-4 w-4" />
          )}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{props.queue.name}</div>
        <JobsCount count={countArray} />
      </div>
    </div>
  );
};

export default memo(DrawerQueue);
