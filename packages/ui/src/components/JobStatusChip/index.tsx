import React from 'react';
import { Badge } from '@/components/ui/badge';
import type { JobStatus } from '@/typings/gql';
import isUndefined from 'lodash/isUndefined';
import { useJobStatusColor } from './hooks';
import { cn } from '@/lib/utils';

type TProps = {
  status: JobStatus;
  label?: string | number;
  className?: string;
  size?: 'medium' | 'small';
};

export default function JobStatusChip(props: TProps) {
  const backgroundColor = useJobStatusColor(props.status);
  return (
    <Badge
      style={{
        color: '#fff',
        backgroundColor,
      }}
      className={cn(
        props.size === 'small' ? 'text-xs px-2 py-0' : 'text-sm px-2.5 py-0.5',
        props.className
      )}
    >
      {isUndefined(props.label) ? props.status : props.label}
    </Badge>
  );
}
