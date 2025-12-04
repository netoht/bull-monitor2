import React, { useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import shallow from 'zustand/shallow';
import { useRedisInfoModalStore } from '@/stores/redis-info-modal';
import { useQuery } from 'react-query';
import { useNetwork } from '@/hooks/use-network';
import NetworkRequest from '../NetworkRequest';
import { QueryKeysConfig } from '@/config/query-keys';
import ms from 'ms';
import { getPollingInterval } from '@/stores/network-settings';
import isNil from 'lodash/isNil';

type TKVPairs = [key: string, value: string][];

type TKVProps = {
  k: string;
  v?: string;
};

const KV = ({ k, v }: TKVProps) => {
  return (
    <div className="flex justify-between items-center py-2 border-b last:border-b-0">
      <span className="font-medium text-sm">{k}</span>
      <span className="text-sm text-muted-foreground">{v}</span>
    </div>
  );
};

const RedisInfo = () => {
  const {
    queries: { getRedisInfo },
  } = useNetwork();
  const onClose = useRedisInfoModalStore((state) => state.close);
  const refetchInterval = getPollingInterval();
  const { data, status, refetch } = useQuery(
    QueryKeysConfig.redisInfo,
    getRedisInfo,
    {
      refetchInterval,
      select: (data) => data?.redisInfo,
    }
  );

  const pairs: TKVPairs = useMemo(() => {
    if (!data) return [];
    return [
      ['Used memory', data.used_memory_human],
      ['Peak Used memory', data.used_memory_peak_human],
      ['Total memory', data.total_system_memory_human],
      ['Connected clients', data.connected_clients],
      ['Blocked clients', data.blocked_clients],
      ['Uptime', ms(Number(data.uptime_in_seconds) * 1000, { long: true })],
      ['CPU time (minutes)', data.used_cpu_sys],
      ['Fragmentation ratio', data.mem_fragmentation_ratio],
      ['Version', data.redis_version],
      ['Mode', data.redis_mode],
      ['OS', data.os],
      ['Port', data.tcp_port],
    ].filter(([, v]) => !isNil(v)) as TKVPairs;
  }, [data]);

  return (
    <>
      <DialogHeader>
        <DialogTitle>Redis Info</DialogTitle>
      </DialogHeader>
      <DialogContent className="w-full max-w-md">
        <NetworkRequest status={status} refetch={refetch}>
          <div className="space-y-1">
            {pairs.map(([k, v], idx) => (
              <KV key={idx} k={k} v={v} />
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

export default function RedisInfoModal() {
  const [isOpen, onClose] = useRedisInfoModalStore(
    (state) => [state.isOpen, state.close],
    shallow
  );
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <RedisInfo />
    </Dialog>
  );
}
