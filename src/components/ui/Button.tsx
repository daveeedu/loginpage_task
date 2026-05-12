import type { ButtonProps } from '@/types/common.types';
import { cn } from '@/utils/cn';

const variantStyles: Record<string, string> = {
  primary: 'bg-[#6358DC] text-white hover:bg-[#5248c4]',
  secondary: 'bg-gray-100 text-[#1C1B1F] hover:bg-gray-200',
  outline: 'bg-white border border-[#E2E2E2] text-[#1C1B1F] hover:bg-gray-50',
  ghost: 'bg-transparent text-[#1C1B1F] hover:bg-gray-100',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

const sizeStyles: Record<string, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-base',
  lg: 'px-6 py-3.5 text-lg',
};

export default function Button({
  className,
  text,
  icon,
  onClick,
  disabled,
  type = 'button',
  isLoading,
  variant,
  size,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors',
        variant && variantStyles[variant],
        size && sizeStyles[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className,
      )}
      onClick={disabled || isLoading ? undefined : onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      ) : icon ? (
        <img src={icon} alt="" aria-hidden="true" />
      ) : null}
      {text}
    </button>
  );
}
