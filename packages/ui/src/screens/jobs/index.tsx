import React, { memo } from 'react';
import Filters from './Filters';
import List from './List';
import CreateJobModal from './CreateJobModal';
import RemoveJobsModal from './RemoveJobsModal';

const JobsScreen = () => {
  return (
    <div className="flex flex-col h-full gap-4">
      <Filters />
      <div className="flex-1 min-h-0">
        <List />
      </div>
      <CreateJobModal />
      <RemoveJobsModal />
    </div>
  );
};

export default memo(JobsScreen);
