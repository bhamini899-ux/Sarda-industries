export function FieldLabel({ children }) {
  return <label className="block text-xs font-medium text-ink-500 mb-1.5">{children}</label>
}

export function Input({ className = '', ...rest }) {
  return (
    <input
      className={`w-full px-3.5 py-2.5 rounded-xl border border-ink-200 bg-white text-sm text-ink-900 placeholder:text-ink-300 focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all ${className}`}
      {...rest}
    />
  )
}

export function Select({ className = '', children, ...rest }) {
  return (
    <select
      className={`w-full px-3.5 py-2.5 rounded-xl border border-ink-200 bg-white text-sm text-ink-900 focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all ${className}`}
      {...rest}
    >
      {children}
    </select>
  )
}

export function Field({ label, children }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      {children}
    </div>
  )
}

export function Button({ children, variant = 'primary', size = 'md', className = '', ...rest }) {
  const variants = {
    primary: 'bg-ink-950 text-white hover:bg-ink-800 shadow-card',
    gold: 'bg-gold-400 text-ink-950 hover:bg-gold-500 shadow-card font-semibold',
    ghost: 'bg-transparent text-ink-600 hover:bg-ink-50 border border-ink-200',
    danger: 'bg-danger-50 text-danger-500 hover:bg-danger-100',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  }
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
