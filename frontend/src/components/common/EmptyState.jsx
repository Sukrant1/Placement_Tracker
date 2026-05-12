/**
 * Empty state component with icon and optional action
 */
import { HiOutlineInbox } from 'react-icons/hi';

export default function EmptyState({
  icon: Icon = HiOutlineInbox,
  title = 'No data found',
  description = 'Get started by creating your first item.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 animate-fade-in">
      <div className="w-20 h-20 rounded-2xl bg-dark-700/50 flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-dark-400" />
      </div>
      <h3 className="text-lg font-semibold text-dark-200 mb-2 font-heading">{title}</h3>
      <p className="text-dark-400 text-center max-w-sm mb-6">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-5 py-2.5 rounded-xl gradient-primary text-white font-medium text-sm hover:opacity-90 transition-default"
          id="empty-state-action-btn"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
