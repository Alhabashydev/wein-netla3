import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface BaseProps {
  label: string;
  error?: string;
  hint?: string;
}

type InputProps = BaseProps & InputHTMLAttributes<HTMLInputElement> & {
  kind?: 'input';
};

type TextAreaProps = BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement> & {
  kind: 'textarea';
};

type SelectProps = BaseProps & SelectHTMLAttributes<HTMLSelectElement> & {
  kind: 'select';
  options: readonly string[];
};

export function ArabicInput(props: InputProps | TextAreaProps | SelectProps) {
  const id = props.id || props.name || props.label;
  const errorClass = props.error ? 'border-red-400/40 ring-2 ring-red-500/10' : '';

  if (props.kind === 'textarea') {
    const { label, error, hint, kind, className = '', ...textareaProps } = props;
    return (
      <label className="block" htmlFor={id}>
        <span className="mini-label">{label}</span>
        <textarea id={id} className={`soft-input min-h-28 resize-none ${errorClass} ${className}`} {...textareaProps} />
        {hint && <span className="mt-2 block text-xs font-semibold text-white/45">{hint}</span>}
        {error && <span className="mt-2 block text-xs font-bold text-red-200">{error}</span>}
      </label>
    );
  }

  if (props.kind === 'select') {
    const { label, error, hint, kind, options, className = '', children, ...selectProps } = props;
    return (
      <label className="block" htmlFor={id}>
        <span className="mini-label">{label}</span>
        <select id={id} className={`soft-input appearance-none ${errorClass} ${className}`} {...selectProps}>
          {options.map((option) => (
            <option key={option} value={option} className="bg-neutral-950 text-white">
              {option}
            </option>
          ))}
        </select>
        {hint && <span className="mt-2 block text-xs font-semibold text-white/45">{hint}</span>}
        {error && <span className="mt-2 block text-xs font-bold text-red-200">{error}</span>}
      </label>
    );
  }

  const { label, error, hint, kind, className = '', ...inputProps } = props;
  return (
    <label className="block" htmlFor={id}>
      <span className="mini-label">{label}</span>
      <input id={id} className={`soft-input ${errorClass} ${className}`} {...inputProps} />
      {hint && <span className="mt-2 block text-xs font-semibold text-white/45">{hint}</span>}
      {error && <span className="mt-2 block text-xs font-bold text-red-200">{error}</span>}
    </label>
  );
}
