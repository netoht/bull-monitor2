import React from 'react';
import { JobStatus } from '@/typings/gql';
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
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Trash2, Edit, MoreHorizontal, Info } from 'lucide-react';
import { useDataEditorStore } from '@/stores/data-editor';
import { useJobLogsStore } from '@/stores/job-logs';
import { useAbstractMutation } from '@/hooks/use-abstract-mutation';
import { useNetwork } from '@/hooks/use-network';
import JobInfo from './Info';
import { useExportJobsMutation } from '@/hooks/use-export-jobs-mutation';
import { useToggle } from '@/hooks/use-toggle';
import { useShareJob } from '@/hooks/use-share';
import { useCreateJobStore } from '@/stores/create-job';
import type { TJobIdentity } from '@/typings';
import type { TJobProps } from './typings';

type TProps = Pick<TJobProps, 'job' | 'queue' | 'readonly'>;

const JobActions = ({ job, queue, readonly }: TProps) => {
  const { mutations } = useNetwork();
  const openDataEditor = useDataEditorStore((state) => state.open);
  const openNewJobEditor = useCreateJobStore((state) => state.setInputAndOpen);
  const openJobLogs = useJobLogsStore((state) => state.open);
  const [infoOpen, toggleInfoOpen, setInfoOpen] = useToggle();
  const shareJob = useShareJob();

  const removeMutation = useAbstractMutation({
    mutation: mutations.removeJob,
    confirm: {
      description: 'Delete job',
    },
    invalidateSharedQueries: true,
    toast: 'Job has been removed',
  });
  const moveToCompletedMutation = useAbstractMutation({
    mutation: mutations.moveJobToCompleted,
    toast: 'Moved to completed',
    invalidateSharedQueries: true,
  });
  const exportMutation = useExportJobsMutation();
  const promoteMutation = useAbstractMutation({
    mutation: mutations.promoteJob,
    toast: 'Promoted',
    invalidateSharedQueries: true,
  });
  const discardMutation = useAbstractMutation({
    mutation: mutations.discardJob,
    toast: 'Discarded',
  });
  const moveToFailedMutation = useAbstractMutation({
    mutation: mutations.moveJobToFailed,
    toast: 'Moved to failed',
    invalidateSharedQueries: true,
  });
  const retryMutation = useAbstractMutation({
    mutation: mutations.retryJob,
    toast: 'Retried',
    invalidateSharedQueries: true,
  });
  const sharedMutationArg: TJobIdentity = { queue, id: job.id };

  return (
    <div className="flex items-center gap-1">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            disabled={readonly}
            onClick={() => openDataEditor(sharedMutationArg)}
          >
            <Edit className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Data</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            disabled={readonly}
            onClick={(e) => {
              e.stopPropagation();
              removeMutation.mutate(sharedMutationArg);
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Delete job</TooltipContent>
      </Tooltip>

      <Popover open={infoOpen} onOpenChange={setInfoOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Info className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <JobInfo job={job} />
        </PopoverContent>
      </Popover>

      <DropdownMenu>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>More</TooltipContent>
        </Tooltip>
        <DropdownMenuContent>
          {job.status === JobStatus.Completed && (
            <DropdownMenuItem
              disabled={readonly}
              onClick={() =>
                openNewJobEditor({
                  name: job.name,
                  data: job.data,
                  options: job.opts,
                })
              }
            >
              Queue again
            </DropdownMenuItem>
          )}
          {job.status === JobStatus.Failed && (
            <DropdownMenuItem
              disabled={readonly}
              onClick={() => retryMutation.mutate(sharedMutationArg)}
            >
              Retry
            </DropdownMenuItem>
          )}
          {job.status === JobStatus.Waiting && (
            <>
              <DropdownMenuItem
                disabled={readonly}
                onClick={() =>
                  moveToCompletedMutation.mutate(sharedMutationArg)
                }
              >
                Move to completed
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={readonly}
                onClick={() => moveToFailedMutation.mutate(sharedMutationArg)}
              >
                Move to failed
              </DropdownMenuItem>
            </>
          )}
          <DropdownMenuItem
            onClick={() =>
              exportMutation.mutate({
                queue,
                ids: [job.id],
              })
            }
          >
            Save as JSON
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => shareJob(job.id)}>
            Share
          </DropdownMenuItem>
          {job.status === JobStatus.Delayed && (
            <DropdownMenuItem
              disabled={readonly}
              onClick={() => promoteMutation.mutate(sharedMutationArg)}
            >
              Promote
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            disabled={readonly}
            onClick={() => discardMutation.mutate(sharedMutationArg)}
          >
            Discard
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => openJobLogs(sharedMutationArg)}>
            Logs
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default JobActions;
