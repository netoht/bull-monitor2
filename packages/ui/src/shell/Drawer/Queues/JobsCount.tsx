import React from 'react';
import type { JobStatus } from '@/typings/gql';
import JobStatusChip from '@/components/JobStatusChip';
import StatusesIndicator from './QueueStatusesIndicator';

type TProps = {
  count: { status: JobStatus; count: number }[];
};

export default function QueueJobsCount(props: TProps) {
  return (
    <div className="relative">
      <ul className="flex flex-wrap items-center list-none p-0 m-0 gap-1">
        {props.count.map(({ status, count }, idx) => (
          <li
            data-status={status}
            key={idx}
            title={status}
            className="cursor-pointer"
          >
            <JobStatusChip size="small" status={status} label={count} />
          </li>
        ))}
      </ul>
      <StatusesIndicator count={props.count} />
    </div>
  );
}
