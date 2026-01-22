import { InputHTMLAttributes, useId } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  className = '',
  id,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-extrabold text-gray-800 mb-2.5 uppercase tracking-wide"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full px-5 py-4 border-2 border-gray-300 rounded-2xl text-gray-900 placeholder-gray-400 font-medium
          focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300
          disabled:bg-gray-100 disabled:text-gray-500 hover:border-purple-400 hover:shadow-lg ${error ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20' : ''} ${className}`}
        {...props}
      />
      {error && <p className="mt-2.5 text-sm font-bold text-rose-600">{error}</p>}
    </div>
  );
}

Input.defaultProps = {
  label: '',
  error: '',
};
