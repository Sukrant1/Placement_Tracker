/**
 * Conversion funnel chart (Applied → OA → Interview → Offer)
 */
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const FUNNEL_COLORS = ['#6366f1', '#f59e0b', '#0ea5e9', '#10b981'];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-lg px-3 py-2 shadow-lg">
        <p className="text-sm font-medium text-dark-100">{payload[0].payload.name}</p>
        <p className="text-xs text-dark-400">{payload[0].value} applications</p>
      </div>
    );
  }
  return null;
};

export default function FunnelChart({ stats }) {
  const data = [
    { name: 'Applied', value: (stats.Applied || 0) + (stats.OA || 0) + (stats.Interview || 0) + (stats.Offer || 0) },
    { name: 'OA', value: (stats.OA || 0) + (stats.Interview || 0) + (stats.Offer || 0) },
    { name: 'Interview', value: (stats.Interview || 0) + (stats.Offer || 0) },
    { name: 'Offer', value: stats.Offer || 0 },
  ];

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
        <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#334155' }} />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fill: '#94a3b8', fontSize: 12 }}
          axisLine={{ stroke: '#334155' }}
          width={80}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={30}>
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={FUNNEL_COLORS[index]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
