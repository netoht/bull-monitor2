import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import shallow from 'zustand/shallow';
import { useQuery } from 'react-query';
import { QueryKeysConfig } from '@/config/query-keys';
import { useJobLogsStore } from '@/stores/job-logs';
import { useNetwork } from '@/hooks/use-network';
import { useAbstractMutation } from '@/hooks/use-abstract-mutation';
import NetworkRequest from '@/components/NetworkRequest';
import { useQueueData } from '@/hooks/use-queue-data';

const JobLogs = () => {
  const [log, setLog] = React.useState('');
  const {
    queries: { getJobLogs },
    mutations: { createJobLog },
  } = useNetwork();
  const [onClose, jobIdentity] = useJobLogsStore(
    (state) => [state.close, state.jobIdentity],
    shallow
  );

  // Guard: return early if jobIdentity is null
  if (!jobIdentity) {
    return null;
  }

  const readonly = !!useQueueData(jobIdentity.queue)?.readonly;
  const { status, refetch, data } = useQuery(
    [QueryKeysConfig.jobLogs, jobIdentity],
    () => getJobLogs(jobIdentity),
    {
      enabled: Boolean(jobIdentity),
    }
  );
  const mutation = useAbstractMutation({
    mutation: createJobLog,
    toast: 'Created',
    onSuccess: () => {
      refetch();
      setLog('');
    },
  });
  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    mutation.mutate({
      ...jobIdentity,
      row: log,
    });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Job Logs</DialogTitle>
      </DialogHeader>
      <DialogContent className="max-w-[500px] w-full">
        <form onSubmit={onSubmit} autoComplete="off" className="mb-4">
          <div className="flex items-center gap-2">
            <Input
              disabled={readonly}
              value={log}
              onChange={(e) => setLog(e.target.value)}
              required
              id="job-log-input"
              placeholder="Log"
            />
            <Button disabled={readonly} type="submit">
              Submit
            </Button>
          </div>
        </form>
        <NetworkRequest status={status} refetch={refetch}>
          <div className="space-y-2">
            {data?.job?.logs?.logs.map((log, idx) => (
              <div key={idx} className="py-2 border-b last:border-b-0">
                <p className="text-sm">{log}</p>
              </div>
            ))}
          </div>
        </NetworkRequest>
      </DialogContent>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </DialogFooter>
    </>
  );
};

export default function JobLogsModal() {
  const [isOpen, onClose] = useJobLogsStore(
    (state) => [state.isOpen, state.close],
    shallow
  );
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <JobLogs />
    </Dialog>
  );
}
