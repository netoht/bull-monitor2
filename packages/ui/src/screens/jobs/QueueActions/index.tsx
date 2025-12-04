import React, { memo } from 'react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useCreateJobStore } from '@/stores/create-job';
import { useNetwork } from '@/hooks/use-network';
import {
  Plus,
  Trash2,
  Pause,
  Play,
  Download,
  MoreHorizontal,
} from 'lucide-react';
import { useAbstractMutation } from '@/hooks/use-abstract-mutation';
import { useRemoveJobsModalStore } from '@/stores/remove-jobs-modal';
import { JobStatusClean, QueueProvider } from '@/typings/gql';
import { useRefetchJobsLockStore } from '@/stores/refetch-jobs-lock';
import shallow from 'zustand/shallow';
import { getPollingInterval } from '@/stores/network-settings';
import {
  activeQueueAtom,
  activeStatusAtom,
  jobIdAtom,
  dataSearchAtom,
} from '@/atoms/workspaces';
import { useAtomValue } from 'jotai/utils';
import { useExportJobsMutation } from '@/hooks/use-export-jobs-mutation';
import { useQueueData } from '@/hooks/use-queue-data';

const QueueActions = () => {
  const [isRefetchLocked, toggleIsRefetchLocked] = useRefetchJobsLockStore(
    (state) => [state.isLocked, state.toggle],
    shallow
  );
  const exportMutation = useExportJobsMutation();
  const pollingInterval = getPollingInterval();

  const queue = useAtomValue(activeQueueAtom) as string;
  const status = useAtomValue(activeStatusAtom);
  const jobId = useAtomValue(jobIdAtom);
  const dataSearch = useAtomValue(dataSearchAtom);

  const {
    mutations: { pauseQueue, resumeQueue, emptyQueue, cleanQueue },
  } = useNetwork();

  const queueData = useQueueData(queue);
  const isQueuePaused = queueData?.isPaused;
  const isReadonly = !!queueData?.readonly;
  const openRemoveJobsModal = useRemoveJobsModalStore((state) => state.open);

  const pauseMutation = useAbstractMutation({
    mutation: pauseQueue,
    toast: 'Queue has been paused',
    invalidateSharedQueries: true,
    confirm: {
      description: 'Pause queue',
    },
  });

  const emptyMutation = useAbstractMutation({
    mutation: emptyQueue,
    invalidateSharedQueries: true,
    toast: 'Queue has been emptied',
    confirm: {
      description: 'Empty queue',
    },
  });

  const resumeMutation = useAbstractMutation({
    mutation: resumeQueue,
    invalidateSharedQueries: true,
    toast: 'Queue has been resumed',
  });

  const cleanMutation = useAbstractMutation({
    mutation: cleanQueue,
    toast: 'Cleaned',
    invalidateSharedQueries: true,
    confirm: {
      description: 'Clean queue',
    },
  });

  const clean = async (status: JobStatusClean) => {
    await cleanMutation.mutateAsync({
      queue,
      status,
    });
  };

  const sharedMutationArg = { queue };
  const openCreateJob = useCreateJobStore((state) => state.open);

  return (
    <div className="flex items-center gap-2">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            onClick={openCreateJob}
            disabled={isReadonly}
          >
            <Plus className="h-5 w-5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Add job</TooltipContent>
      </Tooltip>

      <DropdownMenu>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" disabled={isReadonly}>
                <Trash2 className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>Clean</TooltipContent>
        </Tooltip>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => clean(JobStatusClean.Wait)}>
            Waiting
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => clean(JobStatusClean.Active)}>
            Active
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => clean(JobStatusClean.Completed)}>
            Completed
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => clean(JobStatusClean.Delayed)}>
            Delayed
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => clean(JobStatusClean.Failed)}>
            Failed
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => clean(JobStatusClean.Paused)}>
            Paused
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              exportMutation.mutate({
                queue,
                status,
                id: jobId,
                dataSearch,
              });
            }}
          >
            <Download className="h-5 w-5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Export jobs as JSON</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            disabled={isReadonly}
            onClick={() => {
              if (isQueuePaused) {
                resumeMutation.mutate(sharedMutationArg);
              } else {
                pauseMutation.mutate(sharedMutationArg);
              }
            }}
          >
            {isQueuePaused ? (
              <Play className="h-5 w-5" />
            ) : (
              <Pause className="h-5 w-5" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{isQueuePaused ? 'Resume' : 'Pause'}</TooltipContent>
      </Tooltip>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" disabled={isReadonly}>
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {pollingInterval && (
            <DropdownMenuItem onClick={toggleIsRefetchLocked}>
              {isRefetchLocked ? 'Enable jobs polling' : 'Disable jobs polling'}
            </DropdownMenuItem>
          )}
          {queueData?.provider === QueueProvider.Bull && (
            <DropdownMenuItem onClick={openRemoveJobsModal}>
              Remove jobs by pattern
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => emptyMutation.mutate(sharedMutationArg)}
          >
            Empty
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default memo(QueueActions);
