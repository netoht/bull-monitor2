import React, { useCallback, memo } from 'react';
import { Menu, Github, Settings, Share, TrendingUp, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';
import { useDrawerState } from '@/stores/drawer';
import { useSettingsModalStore } from '@/stores/settings-modal';
import { useRedisInfoModalStore } from '@/stores/redis-info-modal';
import RedisLogo from '@/components/RedisLogo';
import Logo from '@/components/Logo';
import { useShareActiveWorkspace } from '@/hooks/use-share';
import { useActiveScreenStore } from '@/stores/active-screen';
import { LinksConfig } from '@/config/links';
import { EnvConfig } from '@/config/env';
import { useQueryClient } from 'react-query';
import { QueryKeysConfig } from '@/config/query-keys';
import { useNetwork } from '@/hooks/use-network';

export default memo(function AppBar() {
  const queryClient = useQueryClient();
  const {
    queries: { getRedisInfo },
  } = useNetwork();

  const onRedisHover = useCallback(() => {
    const oldData = queryClient.getQueryData(QueryKeysConfig.redisInfo);
    if (!oldData) {
      queryClient.prefetchQuery(QueryKeysConfig.redisInfo, getRedisInfo);
    }
  }, []);

  const toggleDrawer = useDrawerState((state) => state.toggle);
  const openSettings = useSettingsModalStore((state) => state.open);
  const openRedisInfo = useRedisInfoModalStore((state) => state.open);
  const shareWorkspace = useShareActiveWorkspace();
  const { screen, toggleScreen } = useActiveScreenStore();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4">
        <Button
          variant="ghost"
          size="icon"
          className="mr-2 md:hidden"
          onClick={toggleDrawer}
          aria-label="open drawer"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <Logo fill="currentColor" width="130" className="text-primary" />
        <div className="ml-auto flex items-center gap-1">
          {EnvConfig.demo && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild>
                  <a
                    href={LinksConfig.githubRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Github repository</TooltipContent>
            </Tooltip>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onMouseEnter={onRedisHover}
                onClick={openRedisInfo}
                aria-label="redis info"
              >
                <RedisLogo width="24" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Redis info</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={shareWorkspace}
                aria-label="share active workspace"
              >
                <Share className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Share active workspace</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={toggleScreen}>
                {screen === 'jobs' ? (
                  <TrendingUp className="h-5 w-5" />
                ) : (
                  <List className="h-5 w-5" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {screen === 'jobs' ? 'Metrics' : 'Jobs'}
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={openSettings}
                aria-label="settings"
              >
                <Settings className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Settings</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  );
});
