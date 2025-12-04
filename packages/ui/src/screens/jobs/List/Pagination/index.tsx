import React, { memo } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { usePaginationStore } from '@/stores/pagination';
import { useCount } from './hooks';
import { PaginationConfig } from '@/config/pagination';
import { useAtom } from 'jotai';
import { activePageAtom } from '@/atoms/workspaces';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = () => {
  const [page, changePage] = useAtom(activePageAtom);
  const { perPage, changePerPage } = usePaginationStore();
  const count = useCount();

  const from = count === 0 ? 0 : page * perPage + 1;
  const to = Math.min((page + 1) * perPage, count);
  const totalPages = Math.ceil(count / perPage);
  const canGoBack = page > 0;
  const canGoForward = page < totalPages - 1;

  return (
    <div className="sticky bottom-0 bg-background z-[2] border-t rounded-b">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Per page</span>
          <Select
            value={String(perPage)}
            onValueChange={(value) => changePerPage(Number(value))}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PaginationConfig.perPageOptions.map((option) => (
                <SelectItem key={option} value={String(option)}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-sm text-muted-foreground">
            {from}-{to} of {count}
          </span>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => changePage(page - 1)}
              disabled={!canGoBack}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => changePage(page + 1)}
              disabled={!canGoForward}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Pagination);
