import type { ButtonHTMLAttributes } from 'react';

// One small shared control keeps keyboard focus and disabled states consistent.
export default function Button({ className = '', type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={`inline-flex items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dp-accent disabled:cursor-not-allowed ${className}`} {...props} />;
}
