import React from 'react';
import { Spinner } from '@/components/ui/spinner';
import type { SpinnerProps } from '@/components/ui/spinner';

type TProps = SpinnerProps;

export default function Spin(props: TProps) {
  return <Spinner {...props} />;
}
