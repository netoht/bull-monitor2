import React from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { usePreferencesStore } from '@/stores/preferences';

export default function Preferences() {
  const {
    confirmDangerousActions,
    toggleConfirmDangerousActions,
    groupQueuesByPrefix,
    toggleGroupQueuesByPrefix,
    expandJobData,
    expandJobStackTrace,
    expandJobReturnValue,
    toggleExpandJobData,
    toggleExpandJobStackTrace,
    toggleExpandJobReturnValue,
  } = usePreferencesStore();

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between space-x-2">
          <Label htmlFor="confirm-dangerous" className="flex-1 cursor-pointer">
            Confirm dangerous actions
          </Label>
          <Switch
            id="confirm-dangerous"
            checked={confirmDangerousActions}
            onCheckedChange={toggleConfirmDangerousActions}
          />
        </div>
        <div className="flex items-center justify-between space-x-2">
          <Label htmlFor="group-queues" className="flex-1 cursor-pointer">
            Group queues by prefix
          </Label>
          <Switch
            id="group-queues"
            checked={groupQueuesByPrefix}
            onCheckedChange={toggleGroupQueuesByPrefix}
          />
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between space-x-2">
          <Label htmlFor="expand-job-data" className="flex-1 cursor-pointer">
            Expand job's data by default
          </Label>
          <Switch
            id="expand-job-data"
            checked={expandJobData}
            onCheckedChange={toggleExpandJobData}
          />
        </div>
        <div className="flex items-center justify-between space-x-2">
          <Label
            htmlFor="expand-return-value"
            className="flex-1 cursor-pointer"
          >
            Expand job's return value by default
          </Label>
          <Switch
            id="expand-return-value"
            checked={expandJobReturnValue}
            onCheckedChange={toggleExpandJobReturnValue}
          />
        </div>
        <div className="flex items-center justify-between space-x-2">
          <Label htmlFor="expand-stacktrace" className="flex-1 cursor-pointer">
            Expand job's stacktrace return value by default
          </Label>
          <Switch
            id="expand-stacktrace"
            checked={expandJobStackTrace}
            onCheckedChange={toggleExpandJobStackTrace}
          />
        </div>
      </div>
    </div>
  );
}
