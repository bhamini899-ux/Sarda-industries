import GlassCard from './GlassCard'

export default function StatCard({ icon: Icon, label, value, sub, accent = 'gold', trend }) {
  const accentMap = {
    gold: 'bg-gold-50 text-gold-600',
    teal: 'bg-teal-50 text-teal-600',
    amber: 'bg-amber-50 text-amber-600',
    ink: 'bg-ink-100 text-ink-700',
  }
  return (
    <GlassCard hover className="p-5 animate-fade-up">
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accentMap[accent]}`}>
          {Icon && <Icon size={20} strokeWidth={2} />}
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${trend >= 0 ? 'bg-teal-50 text-teal-600' : 'bg-danger-50 text-danger-500'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <div className="text-2xl font-display font-bold text-ink-950 data-num">{value}</div>
        <div className="text-sm text-ink-500 mt-0.5">{label}</div>
        {sub && <div className="text-xs text-ink-400 mt-1">{sub}</div>}
      </div>
    </GlassCard>
  )
}
