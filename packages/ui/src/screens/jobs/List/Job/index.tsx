import React from 'react';
import { useFormatDateTime } from '@/hooks/use-format-date-time';
import { TableRow, TableCell } from '@/components/ui/table';
import Actions from './Actions';
import type { TJobProps } from './typings';
import { Checkbox } from '@/components/ui/checkbox';
import JobStatusChip from '@/components/JobStatusChip';
import isempty from 'lodash/isEmpty';
import { useRemoveJobSelectionOnUnmount } from './hooks';
import ms from 'ms';
import AccordionJsonView from '@/components/AccordionJsonView';
import { usePreferencesStore } from '@/stores/preferences';
import { cn } from '@/lib/utils';

const Job = ({
  job,
  queue,
  isSelected,
  toggleSelected,
  removeSelected,
  readonly,
}: TJobProps) => {
  const prefs = usePreferencesStore();
  const date = useFormatDateTime(job.timestamp);
  useRemoveJobSelectionOnUnmount(job.id, isSelected, removeSelected);
  const delayDate = useFormatDateTime(
    job.delay && job.timestamp ? job.timestamp + job.delay : null
  );
  const hasData = !!job.data && job.data !== '{}';
  const hasStacktrace = !isempty(job.stacktrace);
  const hasReturnValue = !isempty(job.returnValue);
  const showExtra = hasData || hasStacktrace || hasReturnValue;

  return (
    <>
      <TableRow className={showExtra ? '[&_td]:border-b-0' : undefined}>
        <TableCell className="w-12">
          <Checkbox
            onChange={() => toggleSelected(job.id)}
            checked={isSelected}
            onCheckedChange={() => toggleSelected(job.id)}
          />
        </TableCell>
        <TableCell>
          <Actions readonly={readonly} job={job} queue={queue} />
        </TableCell>
        <TableCell>{job.id}</TableCell>
        <TableCell>
          <JobStatusChip status={job.status} />
        </TableCell>
        <TableCell>{job.name}</TableCell>
        <TableCell>{date}</TableCell>
        <TableCell>{delayDate}</TableCell>
        <TableCell>
          {job.processingTime ? ms(job.processingTime) : null}
        </TableCell>
        <TableCell>{job.attemptsMade}</TableCell>
        <TableCell>{job.progress}</TableCell>
      </TableRow>
      {showExtra && (
        <TableRow>
          <TableCell className="pt-0" colSpan={12}>
            <div className="grid grid-cols-1 gap-2">
              {hasData && (
                <AccordionJsonView
                  defaultExpanded={prefs.expandJobData}
                  textClassName="break-words whitespace-pre-wrap max-h-96 overflow-y-auto"
                  header="Job Data"
                >
                  {job.data}
                </AccordionJsonView>
              )}
              {hasReturnValue && (
                <AccordionJsonView
                  defaultExpanded={prefs.expandJobReturnValue}
                  header="Return Value"
                >
                  {job.returnValue}
                </AccordionJsonView>
              )}
              {hasStacktrace && (
                <AccordionJsonView
                  defaultExpanded={prefs.expandJobStackTrace}
                  textClassName="bg-red-900/50 break-words whitespace-pre-wrap max-h-96 overflow-y-auto"
                  header="Stacktrace"
                >
                  {job.stacktrace.join('\n\n')}
                </AccordionJsonView>
              )}
            </div>
          </TableCell>
        </TableRow>
      )}
    </>
  );
};
export default React.memo(Job);
