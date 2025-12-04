import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';
import { useSelectedJobsStore } from '@/stores/selected-jobs';
import { RotateCcw, Trash2, Download } from 'lucide-react';
import { JobStatus } from '@/typings/gql';
import { useNetwork } from '@/hooks/use-network';
import { useAbstractMutation } from '@/hooks/use-abstract-mutation';
import { useExportJobsMutation } from '@/hooks/use-export-jobs-mutation';
import { activeStatusAtom } from '@/atoms/workspaces';
import { activeQueueAtom } from '@/atoms/workspaces';
import { useAtomValue } from 'jotai/utils';
import { useQueueData } from '@/hooks/use-queue-data';

export default function SelectedJobsActions() {
  const queue = useAtomValue(activeQueueAtom) as string;
  const readonly = !!useQueueData(queue)?.readonly;
  const activeStatus = useAtomValue(activeStatusAtom);
  const { mutations } = useNetwork();
  const [selectedJobs, clearSelectedJobs] = useSelectedJobsStore((state) => [
    state.selected,
    state.clear,
  ]);
  const exportMutation = useExportJobsMutation();
  const selectedCount = selectedJobs.size;

  const removeMutation = useAbstractMutation({
    mutation: mutations.removeJobs,
    confirm: {
      description: 'Delete selected jobs',
    },
    invalidateSharedQueries: true,
    toast: 'Jobs have been removed',
    onSuccess: clearSelectedJobs,
  });

  const retryMutation = useAbstractMutation({
    mutation: mutations.retryJobs,
    confirm: {
      description: 'Retry selected jobs',
    },
    invalidateSharedQueries: true,
    toast: 'Retried',
    onSuccess: clearSelectedJobs,
  });

  return (
    <div className="flex items-center gap-2">
      <span className="mr-4 text-sm font-medium">{selectedCount} selected</span>
      {activeStatus === JobStatus.Failed && (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              disabled={readonly}
              onClick={() =>
                retryMutation.mutate({
                  queue,
                  jobs: Array.from(selectedJobs),
                })
              }
            >
              <RotateCcw className="h-5 w-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Retry selected jobs</TooltipContent>
        </Tooltip>
      )}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            disabled={readonly}
            onClick={() =>
              removeMutation.mutate({
                queue,
                jobs: Array.from(selectedJobs),
              })
            }
          >
            <Trash2 className="h-5 w-5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Delete selected jobs</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              exportMutation.mutate({
                queue,
                jobs: Array.from(selectedJobs),
              })
            }
          >
            <Download className="h-5 w-5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Export selected jobs</TooltipContent>
      </Tooltip>
    </div>
  );
}
