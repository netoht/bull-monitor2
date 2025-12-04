import React from 'react';
import type { JobStatus } from '@/typings/gql';
import { useJobStatusesPalette } from '@/components/JobStatusChip/hooks';
import { MathUtils } from '@/services/math-utils';
import sum from 'lodash/sum';
import { useMemo } from 'react';

type TProps = {
  count: { status: JobStatus; count: number }[];
};

export default function QueueStatusesIndicator({ count }: TProps) {
  const palette = useJobStatusesPalette();
  const mapped = useMemo(() => {
    const allJobsCount = sum(count.map(({ count }) => count));
    if (!allJobsCount) return null;
    return count.map(({ count, status }) => ({
      width: MathUtils.mapNumberToPercent(count, 0, allJobsCount) + '%',
      color: palette[status],
    }));
  }, [palette, count]);

  if (!mapped) return null;

  return (
    <div className="flex h-[3px] overflow-hidden mt-1">
      {mapped.map(({ width, color }, idx) => (
        <div style={{ width, backgroundColor: color }} key={idx} />
      ))}
    </div>
  );
}
