import React, { forwardRef } from 'react';
import { InputProps } from '../../types';

interface ExtendedInputProps extends InputProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className'> {}

const Input = forwardRef<HTMLInputElement, ExtendedInputProps>(({
  label,
  error,
  helperText,
  required = false,
  className = '',
  ...props
}, ref) => {
  const inputClasses = `
    block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 
    focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm
    ${error ? 'border-red-300' : 'border-gray-300'}
    ${className}
  `;

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        ref={ref}
        className={inputClasses}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      {helperText && !error && (
        <p className="text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;