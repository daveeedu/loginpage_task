import type { ReactNode } from 'react';

export interface ButtonProps {
  className?: string;
  text: string;
  icon?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export interface LayoutProps {
  children: ReactNode;
}

export interface RouteGuardProps {
  children?: ReactNode;
  roles?: string[];
  fallback?: ReactNode;
}

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface TableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: T[keyof T], row: T) => ReactNode;
}
