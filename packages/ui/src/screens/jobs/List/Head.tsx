import React from 'react';
import {
  TableHead as TableHeadCell,
  TableHeader as TableHeaderComponent,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { useSelectedJobsStore } from '@/stores/selected-jobs';
import shallow from 'zustand/shallow';
import type { GetJobsQuery } from '@/typings/gql';
import isempty from 'lodash/isEmpty';

type TProps = {
  jobs?: GetJobsQuery['jobs'];
};

export default function TableHead({ jobs }: TProps) {
  const [selected, clearSelected, setSelected] = useSelectedJobsStore(
    (state) => [state.selected, state.clear, state.setJobs],
    shallow
  );
  const hasJobs = !isempty(jobs);
  const jobsLength = jobs?.length ?? 0;
  const isIndeterminate = selected.size > 0 && selected.size !== jobsLength;
  const isChecked = hasJobs && selected.size === jobsLength;

  const onCheckedChange = (checked: boolean) => {
    if (checked) {
      if (jobs && hasJobs) {
        setSelected(jobs?.map((job) => job.id));
      }
    } else {
      clearSelected();
    }
  };

  return (
    <TableHeaderComponent>
      <TableRow>
        <TableHeadCell className="w-12">
          <Checkbox
            checked={isChecked}
            onCheckedChange={onCheckedChange}
            aria-label="Select all"
          />
        </TableHeadCell>
        <TableHeadCell className="w-[140px]">Actions</TableHeadCell>
        <TableHeadCell className="w-24">ID</TableHeadCell>
        <TableHeadCell className="w-28">Status</TableHeadCell>
        <TableHeadCell>Name</TableHeadCell>
        <TableHeadCell className="w-40">Timestamp</TableHeadCell>
        <TableHeadCell className="w-32">Delay</TableHeadCell>
        <TableHeadCell className="w-24">Time</TableHeadCell>
        <TableHeadCell className="w-20">Attempts</TableHeadCell>
        <TableHeadCell className="w-24">Progress</TableHeadCell>
      </TableRow>
    </TableHeaderComponent>
  );
}
