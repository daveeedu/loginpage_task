import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, ...props }, ref) => {
    return (
      <div>
        <div className="flex items-center text-start w-full bg-[#F4F4F4] rounded-2xl relative">
          {icon && (
            <img
              src={icon}
              alt=""
              aria-hidden="true"
              className="absolute 2xl:w-8 md:w-6 w-5 2xl:left-4 lg:left-3 md:left-4 left-3"
            />
          )}
          <div className="md:w-10/12 w-9/12 m-auto pt-2 pb-4">
            {label && (
              <label className="text-start text-xs font-normal text-[#1C1B1F] mb-2 block">
                {label}
              </label>
            )}
            <input
              ref={ref}
              className={cn(
                'w-full text-[#1C1B1F] font-bold placeholder:text-[#1C1B1F] focus:ring-0 focus:outline-none bg-transparent',
                className,
              )}
              {...props}
            />
          </div>
        </div>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';

export default Input;
