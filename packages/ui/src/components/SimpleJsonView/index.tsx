import React from 'react';
import { cn } from '@/lib/utils';

type TProps = {
  className?: string;
  children?: React.ReactNode;
};

const SimpleJsonView: React.FC<TProps> = (props) => {
  return (
    <pre
      className={cn(
        'bg-[#282C34] p-2 text-white max-h-[200px] overflow-y-auto m-0 rounded',
        props.className
      )}
    >
      {props.children}
    </pre>
  );
};

export default SimpleJsonView;
