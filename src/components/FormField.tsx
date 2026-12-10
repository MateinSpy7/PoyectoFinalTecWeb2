import type { ReactNode } from 'react';

interface Props {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: (a: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string; required?: boolean }) => ReactNode;
}

/** Campo con label asociado y mensaje de error accesible */
export default function FormField({ id, label, error, required, hint, children }: Props) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className={`field ${error ? 'field-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required && <span className="req" aria-hidden="true"> *</span>}
      </label>
      {children({ id, 'aria-invalid': !!error, 'aria-describedby': describedBy })}
      {error ? (
        <p id={`${id}-error`} className="error-text" role="alert">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="hint-text">{hint}</p>
      ) : null}
    </div>
  );
}
