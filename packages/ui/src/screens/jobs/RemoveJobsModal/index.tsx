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
import { Label } from '@/components/ui/label';
import shallow from 'zustand/shallow';
import { useNetwork } from '@/hooks/use-network';
import { useAbstractMutation } from '@/hooks/use-abstract-mutation';
import { useRemoveJobsModalStore } from '@/stores/remove-jobs-modal';
import { activeQueueAtom } from '@/atoms/workspaces';
import { useAtomValue } from 'jotai/utils';

const RemoveJobs = () => {
  const [pattern, setPattern] = React.useState('');
  const queue = useAtomValue(activeQueueAtom) as string;

  const {
    mutations: { removeJobsByPattern },
  } = useNetwork();
  const onClose = useRemoveJobsModalStore((state) => state.close);
  const mutation = useAbstractMutation({
    mutation: removeJobsByPattern,
    invalidateSharedQueries: true,
    toast: 'Jobs have been removed',
    onSuccess: onClose,
  });
  const onSubmit: React.FormEventHandler = (e) => {
    e.preventDefault();
    mutation.mutate({
      queue,
      pattern,
    });
  };

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Remove Jobs</DialogTitle>
      </DialogHeader>
      <form
        onSubmit={onSubmit}
        id="remove-jobs_form"
        className="w-full space-y-4 py-4"
      >
        <div className="space-y-2">
          <Label htmlFor="remove-jobs_pattern">Pattern</Label>
          <Input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            id="remove-jobs_pattern"
            required
          />
        </div>
      </form>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button
          disabled={mutation.isLoading}
          type="submit"
          form="remove-jobs_form"
        >
          Submit
        </Button>
      </DialogFooter>
    </DialogContent>
  );
};

export default function RemoveJobsModal() {
  const [isOpen, onClose] = useRemoveJobsModalStore(
    (state) => [state.isOpen, state.close],
    shallow
  );
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <RemoveJobs />
    </Dialog>
  );
}
