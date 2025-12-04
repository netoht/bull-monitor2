declare module 'sonner' {
  import type * as React from 'react';

  export interface ToasterProps {
    richColors?: boolean;
    closeButton?: boolean;
    position?:
      | 'top-left'
      | 'top-center'
      | 'top-right'
      | 'bottom-left'
      | 'bottom-center'
      | 'bottom-right';
    theme?: 'light' | 'dark' | 'system';
    expand?: boolean;
    visibleToasts?: number;
  }

  export const Toaster: React.FC<ToasterProps>;

  export interface ToastT {
    id: string | number;
    title?: string | React.ReactNode;
    description?: string | React.ReactNode;
  }

  export interface ToastOptions {
    duration?: number;
    position?: ToasterProps['position'];
    dismissible?: boolean;
  }

  export const toast: {
    (message: string | React.ReactNode, options?: ToastOptions):
      | string
      | number;
    success: (
      message: string | React.ReactNode,
      options?: ToastOptions
    ) => string | number;
    error: (
      message: string | React.ReactNode,
      options?: ToastOptions
    ) => string | number;
    info: (
      message: string | React.ReactNode,
      options?: ToastOptions
    ) => string | number;
    warning: (
      message: string | React.ReactNode,
      options?: ToastOptions
    ) => string | number;
    promise: <T>(
      promise: Promise<T>,
      options: {
        loading: string | React.ReactNode;
        success: string | React.ReactNode | ((data: T) => React.ReactNode);
        error: string | React.ReactNode | ((error: any) => React.ReactNode);
      }
    ) => void;
    dismiss: (id?: string | number) => void;
  };
}
