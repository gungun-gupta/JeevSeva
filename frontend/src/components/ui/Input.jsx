import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

export const Input = forwardRef(({ label, error, className, id, ...props }, ref) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <div className="w-full flex flex-col gap-1.5 mb-4">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        id={inputId}
        ref={ref}
        className={cn(
          "w-full px-4 py-2 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all",
          error ? "border-red-500 focus:ring-red-200" : "border-gray-300",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500 mt-1 animate-pulse">{error.message || error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
