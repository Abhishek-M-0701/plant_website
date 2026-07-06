import { forwardRef } from 'react';
import { Search } from 'lucide-react';

/**
 * Text Input
 */
export const TextInput = forwardRef(({ label, error, className = '', ...props }, ref) => (
  <div className={`flex flex-col gap-1.5 w-full ${className}`}>
    {label && <label className="text-sm font-medium text-text">{label}</label>}
    <input
      ref={ref}
      className={`w-full px-4 py-3 rounded-xl bg-surface border ${error ? 'border-red-500 focus:ring-red-500/20' : 'border-border focus:border-primary focus:ring-primary/20'} outline-none focus:ring-4 transition-all text-text placeholder-text-muted`}
      {...props}
    />
    {error && <span className="text-xs text-red-500">{error}</span>}
  </div>
));
TextInput.displayName = 'TextInput';

/**
 * Search Input
 */
export const SearchInput = forwardRef(({ className = '', ...props }, ref) => (
  <div className={`relative w-full ${className}`}>
    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none" />
    <input
      ref={ref}
      className="w-full pl-12 pr-4 py-3 rounded-full bg-surface border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all text-text placeholder-text-muted shadow-soft"
      type="search"
      {...props}
    />
  </div>
));
SearchInput.displayName = 'SearchInput';

/**
 * Text Area
 */
export const TextArea = forwardRef(({ label, error, className = '', ...props }, ref) => (
  <div className={`flex flex-col gap-1.5 w-full ${className}`}>
    {label && <label className="text-sm font-medium text-text">{label}</label>}
    <textarea
      ref={ref}
      rows={4}
      className={`w-full px-4 py-3 rounded-xl bg-surface border ${error ? 'border-red-500 focus:ring-red-500/20' : 'border-border focus:border-primary focus:ring-primary/20'} outline-none focus:ring-4 transition-all text-text placeholder-text-muted resize-y`}
      {...props}
    />
    {error && <span className="text-xs text-red-500">{error}</span>}
  </div>
));
TextArea.displayName = 'TextArea';

/**
 * Select
 */
export const Select = forwardRef(({ label, options = [], className = '', ...props }, ref) => (
  <div className={`flex flex-col gap-1.5 w-full ${className}`}>
    {label && <label className="text-sm font-medium text-text">{label}</label>}
    <select
      ref={ref}
      className="w-full px-4 py-3 rounded-xl bg-surface border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all text-text appearance-none cursor-pointer"
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  </div>
));
Select.displayName = 'Select';

/**
 * Switch / Toggle
 */
export const Switch = forwardRef(({ checked, onChange, label, className = '' }, ref) => (
  <label className={`flex items-center gap-3 cursor-pointer ${className}`}>
    <div className="relative">
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} ref={ref} />
      <div className={`block w-14 h-8 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-border'}`}></div>
      <div className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${checked ? 'translate-x-6' : ''}`}></div>
    </div>
    {label && <span className="text-sm font-medium text-text">{label}</span>}
  </label>
));
Switch.displayName = 'Switch';
