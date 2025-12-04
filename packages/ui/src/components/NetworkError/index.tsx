import React from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

type TProps = {
  refetch: () => any;
  message?: string;
};

const DEFAULT_MESSAGE = 'There was an error during request.';

export default function NetworkError({
  refetch,
  message = DEFAULT_MESSAGE,
}: TProps) {
  return (
    <Alert variant="destructive" className="flex items-center justify-between">
      <AlertDescription>{message}</AlertDescription>
      <Button onClick={() => refetch()} variant="outline" size="sm">
        Refetch
      </Button>
    </Alert>
  );
}
