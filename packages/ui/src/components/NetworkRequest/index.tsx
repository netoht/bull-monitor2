import React from 'react';
import Spin from '@/components/Spin';
import NetworkError from '@/components/NetworkError';
import type { QueryStatus } from 'react-query';

type TProps = {
  refetch: () => any;
  status: QueryStatus;
  error?: any;
  children: React.ReactNode;
};

const extractErrorMessage = (e?: any) => {
  return e?.response?.errors?.[0]?.message;
};

const NetworkRequest: React.FC<TProps> = (props) => {
  if (props.status === 'loading') {
    return <Spin centered className="my-6" />;
  } else if (props.status === 'error') {
    return (
      <NetworkError
        message={extractErrorMessage(props.error)}
        refetch={props.refetch}
      />
    );
  } else {
    return <>{props.children}</>;
  }
};

export default NetworkRequest;
