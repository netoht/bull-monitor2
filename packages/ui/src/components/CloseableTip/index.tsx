import React, { useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { StorageConfig } from '@/config/storage';

type TProps = {
  className?: string;
  tip: any;
  persistKey: string;
};

export default function CloseableTip(props: TProps) {
  const persistKey = StorageConfig.closeableTipNs + props.persistKey;
  const [isOpen, setIsOpen] = useState(() => !localStorage.getItem(persistKey));

  const onClose = () => {
    localStorage.setItem(persistKey, '!');
    setIsOpen(false);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <Alert className={props.className}>
      <AlertDescription className="flex items-start justify-between gap-2">
        <span className="flex-1">{props.tip}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 shrink-0"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
        </Button>
      </AlertDescription>
    </Alert>
  );
}
