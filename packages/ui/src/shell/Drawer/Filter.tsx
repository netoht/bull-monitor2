import React, { useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { useQueuesFilterStore } from '@/stores/queues-filter';
import { cn } from '@/lib/utils';

type TProps = {
  className?: string;
};

export default function DrawerQueuesFilter(props: TProps) {
  const { name, changeName } = useQueuesFilterStore();
  const onChange: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      changeName(e.target.value);
    },
    []
  );

  return (
    <Input
      className={cn('h-9', props.className)}
      onChange={onChange}
      value={name}
      id="queues-filter-name"
      placeholder="Filter queues..."
    />
  );
}
