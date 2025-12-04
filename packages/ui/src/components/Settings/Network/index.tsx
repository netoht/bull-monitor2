import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useNetworkSettingsStore } from '@/stores/network-settings';
import ms from 'ms';

const minute = 60000;
const AVAILABLE_POLLING_INTERVALS = [
  0,
  1000,
  3000,
  5000,
  10000,
  minute / 2,
  minute,
  minute * 10,
  minute * 30,
];

export default function NetworkSettings() {
  const {
    pollingInterval,
    changePollingInterval,
    shouldFetchData,
    toggleShouldFetchData,
    textSearchPollingDisabled,
    toggleTextSearchPollingDisabled,
  } = useNetworkSettingsStore();

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="network__polling-interval">Polling Interval</Label>
        <Select
          value={String(pollingInterval)}
          onValueChange={(value) => changePollingInterval(Number(value))}
        >
          <SelectTrigger id="network__polling-interval">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {AVAILABLE_POLLING_INTERVALS.map((interval) => (
              <SelectItem key={interval} value={String(interval)}>
                {interval ? ms(interval, { long: true }) : 'Disable'}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center justify-between space-x-2">
        <Label htmlFor="fetch-data" className="flex-1 cursor-pointer">
          Fetch and render data
        </Label>
        <Switch
          id="fetch-data"
          checked={shouldFetchData}
          onCheckedChange={toggleShouldFetchData}
        />
      </div>
      <div className="flex items-center justify-between space-x-2">
        <Label htmlFor="text-search-polling" className="flex-1 cursor-pointer">
          Disable jobs polling while performing a text search
        </Label>
        <Switch
          id="text-search-polling"
          checked={textSearchPollingDisabled}
          onCheckedChange={toggleTextSearchPollingDisabled}
        />
      </div>
    </div>
  );
}
