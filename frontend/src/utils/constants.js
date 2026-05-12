/**
 * Application status options and their visual properties
 */
export const STATUSES = [
  { value: 'Applied', label: 'Applied', color: '#6366f1' },
  { value: 'OA', label: 'Online Assessment', color: '#f59e0b' },
  { value: 'Interview', label: 'Interview', color: '#0ea5e9' },
  { value: 'Offer', label: 'Offer', color: '#10b981' },
  { value: 'Rejected', label: 'Rejected', color: '#ef4444' },
];

export const REMINDER_TYPES = [
  { value: 'interview', label: 'Interview', icon: '🎤' },
  { value: 'deadline', label: 'Deadline', icon: '⏰' },
  { value: 'follow-up', label: 'Follow-up', icon: '📧' },
  { value: 'other', label: 'Other', icon: '📌' },
];

/**
 * Get status config by value
 */
export const getStatusConfig = (status) => {
  const s = STATUSES.find(s => s.value === status) || STATUSES[0];
  // Generate inline styles for reliable rendering
  return {
    ...s,
    badgeStyle: {
      backgroundColor: `${s.color}15`,
      color: s.color,
      border: `1px solid ${s.color}30`,
    },
    dotStyle: {
      backgroundColor: s.color,
    },
  };
};
