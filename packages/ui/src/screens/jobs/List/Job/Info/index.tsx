import React from 'react';
import type { TJobProps } from '../typings';
import { useFormatDateTime } from '@/hooks/use-format-date-time';
import { JobStatus } from '@/typings/gql';
import { useActiveStep } from './hooks';
import SimpleJsonView from '@/components/SimpleJsonView';
import { cn } from '@/lib/utils';

type TProps = Pick<TJobProps, 'job'>;

export default function JobInfo({ job }: TProps) {
  const queueDate = useFormatDateTime(job.timestamp);
  const processDate = useFormatDateTime(job.processedOn);
  const delay = job.delay;
  const delayTimestamp = job.timestamp && delay ? job.timestamp + delay : null;
  const delayDate = useFormatDateTime(delayTimestamp);
  const finishDate = useFormatDateTime(job.finishedOn);
  const activeStep = useActiveStep({ job, delayTimestamp });
  const isFailed = job.status === JobStatus.Failed;
  const returnData = isFailed ? job.failedReason : job.returnValue;

  const steps = [
    { label: 'Queued', date: queueDate },
    ...(delayDate ? [{ label: 'Delayed', date: delayDate }] : []),
    { label: 'Processed', date: processDate },
    {
      label: isFailed ? 'Failed' : 'Finished',
      date: finishDate,
      error: isFailed,
    },
  ];

  return (
    <div className="p-2 overflow-x-auto">
      <div className="flex items-center gap-2 whitespace-nowrap pb-4">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                  index < activeStep
                    ? 'bg-primary text-primary-foreground'
                    : index === activeStep
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground',
                  step.error && 'bg-destructive text-destructive-foreground'
                )}
              >
                {index + 1}
              </div>
              <div className="mt-2 text-center">
                <div className="text-xs font-medium uppercase">
                  {step.label}
                </div>
                {step.date && (
                  <div className="text-xs text-muted-foreground mt-1">
                    {step.date}
                  </div>
                )}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'h-0.5 w-12 -mb-6',
                  index < activeStep ? 'bg-primary' : 'bg-muted'
                )}
              />
            )}
          </React.Fragment>
        ))}
      </div>
      {returnData && (
        <SimpleJsonView className="mt-4 max-w-[800px]">
          {returnData}
        </SimpleJsonView>
      )}
      {job.opts && (
        <SimpleJsonView className="mt-4 max-w-[800px]">
          {job.opts}
        </SimpleJsonView>
      )}
    </div>
  );
}
