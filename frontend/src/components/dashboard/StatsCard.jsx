/**
 * Stats card component for dashboard
 */
export default function StatsCard({ title, value, subtitle, icon: Icon, color }) {
  const colorStyles = {
    primary: {
      bg: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(79,70,229,0.05))',
      border: 'rgba(99,102,241,0.2)',
      icon: { color: '#818cf8', bg: 'rgba(99,102,241,0.2)' }
    },
    success: {
      bg: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(5,150,105,0.05))',
      border: 'rgba(16,185,129,0.2)',
      icon: { color: '#34d399', bg: 'rgba(16,185,129,0.2)' }
    },
    warning: {
      bg: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(217,119,6,0.05))',
      border: 'rgba(245,158,11,0.2)',
      icon: { color: '#fbbf24', bg: 'rgba(245,158,11,0.2)' }
    },
    danger: {
      bg: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(220,38,38,0.05))',
      border: 'rgba(239,68,68,0.2)',
      icon: { color: '#f87171', bg: 'rgba(239,68,68,0.2)' }
    },
    info: {
      bg: 'linear-gradient(135deg, rgba(14,165,233,0.15), rgba(2,132,199,0.05))',
      border: 'rgba(14,165,233,0.2)',
      icon: { color: '#38bdf8', bg: 'rgba(14,165,233,0.2)' }
    },
    accent: {
      bg: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(124,58,237,0.05))',
      border: 'rgba(139,92,246,0.2)',
      icon: { color: '#a78bfa', bg: 'rgba(139,92,246,0.2)' }
    },
  };

  const cs = colorStyles[color] || colorStyles.primary;

  return (
    <div
      className="relative overflow-hidden rounded-2xl p-5 animate-slide-up"
      style={{
        background: cs.bg,
        border: `1px solid ${cs.border}`,
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-dark-400 mb-1">{title}</p>
          <p className="text-3xl font-bold font-heading text-dark-50">{value}</p>
          {subtitle && (
            <p className="text-xs text-dark-400 mt-1">{subtitle}</p>
          )}
        </div>
        {Icon && (
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ml-3"
            style={{ color: cs.icon.color, backgroundColor: cs.icon.bg }}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {/* Decorative circle */}
      <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full" style={{ background: 'rgba(255,255,255,0.03)' }} />
    </div>
  );
}
