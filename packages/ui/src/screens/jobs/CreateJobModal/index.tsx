import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import shallow from 'zustand/shallow';
import CodeEditor from '@/components/CodeEditor';
import { useNetwork } from '@/hooks/use-network';
import { useAbstractMutation } from '@/hooks/use-abstract-mutation';
import { useCreateJobStore } from '@/stores/create-job';
import { activeQueueAtom } from '@/atoms/workspaces';
import { useAtomValue } from 'jotai/utils';
import { X } from 'lucide-react';

const FORM_ID = 'create-job_form';

const CreateJob = () => {
  const queue = useAtomValue(activeQueueAtom) as string;
  const {
    mutations: { createJob },
  } = useNetwork();
  const {
    close,
    data,
    changeData,
    options,
    changeOptions,
    closeAndClearInput,
    name,
    changeName,
  } = useCreateJobStore();

  const mutation = useAbstractMutation({
    mutation: createJob,
    toast: 'Job has been created',
    onSuccess: closeAndClearInput,
    invalidateSharedQueries: true,
  });

  const onSubmit: React.FormEventHandler = (e) => {
    e.preventDefault();
    mutation.mutate({
      input: {
        queue,
        data,
        name,
        options,
      },
    });
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="flex items-center justify-between p-4 border-b bg-background">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={close}
            aria-label="close"
          >
            <X className="h-5 w-5" />
          </Button>
          <h2 className="text-lg font-semibold">Create Job</h2>
        </div>
        <Button disabled={mutation.isLoading} type="submit" form={FORM_ID}>
          Create job
        </Button>
      </div>

      <form
        className="flex flex-col flex-1 p-4 overflow-hidden"
        onSubmit={onSubmit}
        id={FORM_ID}
      >
        <div className="mb-4">
          <Label htmlFor="create-job_name">Name</Label>
          <Input
            value={name}
            onChange={(e) => changeName(e.target.value)}
            id="create-job_name"
            className="mt-1"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 min-h-0">
          <div className="flex flex-col">
            <Label className="mb-2">Data</Label>
            <div className="flex-1 overflow-hidden">
              <CodeEditor value={data} onChange={changeData} />
            </div>
          </div>
          <div className="flex flex-col">
            <Label className="mb-2">Options</Label>
            <div className="flex-1 overflow-hidden">
              <CodeEditor value={options} onChange={changeOptions} />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default function CreateJobModal() {
  const [isOpen, onClose] = useCreateJobStore(
    (state) => [state.isOpen, state.close],
    shallow
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[100vw] h-screen p-0 gap-0">
        <CreateJob />
      </DialogContent>
    </Dialog>
  );
}
