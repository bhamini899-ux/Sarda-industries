export default function GlassCard({ children, className = '', hover = false, ...rest }) {
  return (
    <div
      className={`glass rounded-2xl shadow-card ${hover ? 'transition-shadow hover:shadow-cardHover' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
