import type { MouseEvent, ReactNode } from 'react';

export type ToastStatus = 'neutral' | 'info' | 'loading' | 'success' | 'warning' | 'error';
export type ToastPosition =
  'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
export type ToastSwipeDirection = 'top' | 'right' | 'bottom' | 'left';

export type ToastContent = ReactNode | (() => ReactNode);

export type AnimatedToastAction = {
  label: ReactNode;
  onClick: (toast: AnimatedToast, event: MouseEvent<HTMLButtonElement>) => void;
};

export type AnimatedToast = {
  id: string;
  title: ToastContent;
  description?: ToastContent;
  status?: ToastStatus;
  icon?: ReactNode;
  action?: AnimatedToastAction | ReactNode;
  cancel?: AnimatedToastAction | ReactNode;
  jsx?: ReactNode;
  duration?: number;
  dismissible?: boolean;
  closeButton?: boolean;
  richColors?: boolean;
  position?: ToastPosition;
  toasterId?: string;
  className?: string;
  classNames?: ToastClassNames;
  onDismiss?: (toast: AnimatedToast) => void;
  onAutoClose?: (toast: AnimatedToast) => void;
  createdAt?: number;
};

export type ToastInput = Omit<AnimatedToast, 'id' | 'createdAt'> & {
  id?: string;
};

export type ToastOptions = Partial<Omit<ToastInput, 'title'>>;

type PromiseResult<Data> = ToastContent | ((data: Data) => ToastContent | Promise<ToastContent>);
type PromiseResultWithOptions<Data> =
  | (ToastOptions & { title: ToastContent })
  | ((
      data: Data,
    ) =>
      | (ToastOptions & { title: ToastContent })
      | Promise<ToastOptions & { title: ToastContent }>);

export type ToastPromiseOptions<Data = unknown> = Omit<ToastOptions, 'description' | 'status'> & {
  loading?: ToastContent;
  success?: PromiseResult<Data> | PromiseResultWithOptions<Data>;
  error?: PromiseResult<unknown> | PromiseResultWithOptions<unknown>;
  description?: PromiseResult<unknown>;
  finally?: () => void | Promise<void>;
};

export type ToastClassNames = {
  root?: string;
  item?: string;
  surface?: string;
  iconWrap?: string;
  content?: string;
  title?: string;
  description?: string;
  action?: string;
  cancel?: string;
  close?: string;
};

export type ToastOffset =
  | number
  | string
  | {
      top?: number | string;
      right?: number | string;
      bottom?: number | string;
      left?: number | string;
    };

export interface UseAnimatedToastStackOptions {
  initialToasts?: ToastInput[];
  defaultDuration?: number;
  limit?: number;
}
