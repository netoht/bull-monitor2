import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useQueueCounts } from './hooks';
import { OrderEnum } from '@/typings/gql';
import { useAtom } from 'jotai';
import { jobIdAtom, jobsOrderAtom } from '@/atoms/workspaces';
import DataSearch from './DataSearch';
import DataSearchTip from './DataSearch/Tip';
import { cn } from '@/lib/utils';

export default function JobsFilters() {
  const counts = useQueueCounts();
  const [jobId, changeJobId] = useAtom(jobIdAtom);
  const [order, changeOrder] = useAtom(jobsOrderAtom);

  return (
    <Card className="mb-2 p-2">
      <div className="flex justify-start max-w-full overflow-x-auto flex-nowrap mb-2 gap-2">
        {counts.map(({ value, label, isActive, onClick }, idx) => (
          <Badge
            key={idx}
            onClick={onClick}
            variant={isActive ? 'default' : 'secondary'}
            className="cursor-pointer hover:opacity-80 transition-opacity flex items-center gap-2 whitespace-nowrap"
          >
            <span className="font-bold">{value}</span>
            <span>{label}</span>
          </Badge>
        ))}
      </div>

      <DataSearchTip className="mb-2" />

      <div className="flex flex-wrap gap-2 mb-2">
        <div className="space-y-1">
          <Label htmlFor="jobs-filters_id" className="sr-only">
            Job ID
          </Label>
          <Input
            value={jobId}
            onChange={(e) => changeJobId(e.target.value)}
            placeholder="Job ID"
            id="jobs-filters_id"
            className="h-9 w-32"
          />
        </div>

        <div className="space-y-1 min-w-[90px]">
          <Label htmlFor="jobs-filters_order" className="sr-only">
            Order
          </Label>
          <Select
            value={order}
            onValueChange={(value) => changeOrder(value as OrderEnum)}
          >
            <SelectTrigger id="jobs-filters_order" className="h-9">
              <SelectValue placeholder="Order" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={OrderEnum.Desc}>DESC</SelectItem>
              <SelectItem value={OrderEnum.Asc}>ASC</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <DataSearch className="flex-1 min-w-[300px]" />
      </div>
    </Card>
  );
}
