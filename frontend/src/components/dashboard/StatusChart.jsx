/**
 * Status distribution pie chart using Recharts
 */
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { STATUSES } from '../../utils/constants';

const COLORS = STATUSES.map(s => s.color);

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-lg px-3 py-2 shadow-lg">
        <p className="text-sm font-medium text-dark-100">{payload[0].name}</p>
        <p className="text-xs text-dark-400">{payload[0].value} applications</p>
      </div>
    );
  }
  return null;
};

export default function StatusChart({ stats }) {
  const data = STATUSES.map(s => ({
    name: s.label,
    value: stats[s.value] || 0,
  })).filter(d => d.value > 0);

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-dark-400 text-sm">
        No data to display
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={4}
          dataKey="value"
          stroke="none"
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[STATUSES.findIndex(s => s.label === entry.name)]}
              className="transition-all duration-200 hover:opacity-80"
            />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          verticalAlign="bottom"
          height={36}
          formatter={(value) => <span className="text-xs text-dark-300">{value}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
