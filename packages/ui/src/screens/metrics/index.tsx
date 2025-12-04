import React from 'react';
import JobsCount from './charts/JobsCount';
import ProcessingTime from './charts/ProcessingTime';
import Actions from './Actions';
import { useQuery } from 'react-query';
import { useNetwork } from '@/hooks/use-network';
import { useAtomValue } from 'jotai/utils';
import { activeQueueAtom } from '@/atoms/workspaces';
import NetworkRequest from '@/components/NetworkRequest';
import { getPollingInterval } from '@/stores/network-settings';
import { QueryKeysConfig } from '@/config/query-keys';
import isempty from 'lodash/isEmpty';
import { Alert, AlertDescription } from '@/components/ui/alert';

const MetricsScreen = () => {
  const {
    queries: { getQueueMetrics },
  } = useNetwork();
  const queue = useAtomValue(activeQueueAtom) as string;
  const refetchInterval = getPollingInterval();
  const { status, refetch, data, error } = useQuery(
    [
      QueryKeysConfig.metrics,
      {
        queue,
      },
    ],
    () => getQueueMetrics({ queue }),
    {
      refetchInterval,
      select: (d) => d?.metrics ?? [],
    }
  );

  return (
    <div className="flex flex-col h-full gap-4">
      <NetworkRequest error={error} refetch={refetch} status={status}>
        <Actions />
        {isempty(data) ? (
          <Alert>
            <AlertDescription>No metrics</AlertDescription>
          </Alert>
        ) : (
          <div className="flex flex-col lg:flex-row gap-4 flex-1 min-h-0">
            <div className="flex-1 min-h-[300px] lg:min-h-0">
              <JobsCount metrics={data!} />
            </div>
            <div className="flex-1 min-h-[300px] lg:min-h-0">
              <ProcessingTime metrics={data!} />
            </div>
          </div>
        )}
      </NetworkRequest>
    </div>
  );
};

export default MetricsScreen;
