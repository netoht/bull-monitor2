import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAtomValue } from 'jotai/utils';
import { activeQueueAtom } from '@/atoms/workspaces';
import { useAbstractMutation } from '@/hooks/use-abstract-mutation';
import { useNetwork } from '@/hooks/use-network';
import { useQueryClient } from 'react-query';
import { QueryKeysConfig } from '@/config/query-keys';
import { useQueueData } from '@/hooks/use-queue-data';

const MetricsActions = () => {
  const {
    mutations: { clearMetrics, clearAllMetrics },
  } = useNetwork();
  const queryClient = useQueryClient();
  const queue = useAtomValue(activeQueueAtom) as string;
  const readonly = !!useQueueData(queue)?.readonly;
  const clearMetricsMutation = useAbstractMutation({
    mutation: clearMetrics,
    toast: 'Cleared',
    confirm: {
      description: 'Clear metrics',
    },
    onSuccess() {
      queryClient.invalidateQueries(QueryKeysConfig.metrics);
    },
  });
  const clearAllMetricsMutation = useAbstractMutation({
    mutation: clearAllMetrics,
    toast: 'Cleared',
    confirm: {
      description: 'Clear all metrics',
    },
    onSuccess() {
      queryClient.invalidateQueries(QueryKeysConfig.metrics);
    },
  });

  return (
    <Card className="mb-2 p-2 flex gap-2">
      <Button
        disabled={readonly}
        onClick={() => clearMetricsMutation.mutate({ queue })}
        variant="destructive"
      >
        Clear
      </Button>
      <Button
        disabled={readonly}
        onClick={() => clearAllMetricsMutation.mutate(null)}
        variant="destructive"
      >
        Clear all
      </Button>
    </Card>
  );
};

export default MetricsActions;
