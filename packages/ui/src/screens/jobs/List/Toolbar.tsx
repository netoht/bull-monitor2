import React from 'react';
import { useSelectedJobsStore } from '@/stores/selected-jobs';
import QueueActions from '../QueueActions';
import SelectedJobsActions from '../SelectedJobsActions';

export default function TableToolbar() {
  const selectedCount = useSelectedJobsStore((state) => state.selected).size;
  return (
    <div className="flex items-center px-4 py-3 border-b">
      {selectedCount > 0 ? <SelectedJobsActions /> : <QueueActions />}
    </div>
  );
}
