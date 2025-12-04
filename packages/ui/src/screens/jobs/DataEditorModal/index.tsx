import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useDataEditorStore } from '@/stores/data-editor';
import shallow from 'zustand/shallow';
import { useQuery, useQueryClient } from 'react-query';
import { QueryKeysConfig } from '@/config/query-keys';
import CodeEditor from '@/components/CodeEditor';
import type { Maybe } from '@/typings/utils';
import { useNetwork } from '@/hooks/use-network';
import { useAbstractMutation } from '@/hooks/use-abstract-mutation';
import type { GetJobDataQuery } from '@/typings/gql';
import NetworkRequest from '@/components/NetworkRequest';
import { X } from 'lucide-react';

const DataEditor = () => {
  const queryClient = useQueryClient();
  const [data, setData] = React.useState<Maybe<string> | undefined>();

  const {
    queries: { getJobData },
    mutations: { updateJobData },
  } = useNetwork();

  const [onClose, jobIdentity] = useDataEditorStore(
    (state) => [state.close, state.jobIdentity],
    shallow
  );

  // Guard: return early if jobIdentity is null
  if (!jobIdentity) {
    return null;
  }

  const queryKey = [QueryKeysConfig.jobData, jobIdentity];
  const { status, refetch } = useQuery(
    queryKey,
    () => getJobData(jobIdentity),
    {
      onSuccess: (data) => {
        setData(data.job?.data);
      },
      enabled: Boolean(jobIdentity),
    }
  );

  const mutation = useAbstractMutation({
    mutation: updateJobData,
    toast: 'Job data has been updated',
    onSuccess() {
      const newData: GetJobDataQuery = {
        job: { data },
      };
      queryClient.setQueryData(queryKey, newData);
      onClose();
    },
  });

  const onSubmit = () => {
    mutation.mutateAsync({
      ...jobIdentity,
      data,
    });
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="flex items-center justify-between p-4 border-b bg-background">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="close"
          >
            <X className="h-5 w-5" />
          </Button>
          <h2 className="text-lg font-semibold">Edit Job Data</h2>
        </div>
        <Button onClick={onSubmit}>Update data</Button>
      </div>
      <div className="flex-1 p-4 overflow-hidden">
        <NetworkRequest status={status} refetch={refetch}>
          <CodeEditor onChange={setData} value={data} />
        </NetworkRequest>
      </div>
    </div>
  );
};

export default function DataEditorModal() {
  const [isOpen, onClose] = useDataEditorStore(
    (state) => [state.isOpen, state.close],
    shallow
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[100vw] h-screen p-0 gap-0">
        <DataEditor />
      </DialogContent>
    </Dialog>
  );
}
