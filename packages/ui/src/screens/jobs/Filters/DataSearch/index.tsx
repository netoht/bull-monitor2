import React, { memo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';
import { X } from 'lucide-react';
import { useDataSearchState } from './hooks';
import { cn } from '@/lib/utils';

type TProps = {
  className?: string;
};

const DataSearch = ({ className }: TProps) => {
  const { search, onChange, onClear } = useDataSearchState();

  return (
    <div className={cn('relative', className)}>
      <Input
        value={search}
        onChange={onChange}
        placeholder="Search"
        id="jobs-filters_data-search-key"
        autoComplete="off"
        className="h-9 pr-8"
      />
      {search && (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              onClick={onClear}
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-9 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Clear</TooltipContent>
        </Tooltip>
      )}
    </div>
  );
};

export default memo(DataSearch);
