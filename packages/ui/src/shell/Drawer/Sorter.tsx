import React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';
import {
  AVAILABLE_SORT_FIELDS,
  useQueuesSortStore,
} from '@/stores/queues-sort';
import { ArrowUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

type TProps = {
  className?: string;
};

export default function DrawerQueuesFilter(props: TProps) {
  const { field: activeField, changeField } = useQueuesSortStore();

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={props.className}
              aria-label="Sort queues"
            >
              <ArrowUpDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent>Sort</TooltipContent>
      </Tooltip>
      <DropdownMenuContent>
        {AVAILABLE_SORT_FIELDS.map((field) => (
          <DropdownMenuItem
            key={field}
            onClick={() => changeField(field)}
            className={cn(activeField === field && 'bg-accent')}
          >
            {field ? field + ' ⬇️' : 'none'}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
