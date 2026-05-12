/**
 * Kanban card component (draggable item)
 */
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { HiOutlinePencil, HiOutlineTrash, HiOutlineCalendar, HiOutlineLocationMarker } from 'react-icons/hi';
import { getStatusConfig } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';

export default function KanbanCard({ application, onEdit, onDelete }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: application._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const statusConfig = getStatusConfig(application.status);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`group relative rounded-xl p-4 bg-dark-700/60 border border-dark-600/30 hover:border-dark-500/50 cursor-grab active:cursor-grabbing transition-all duration-200 hover:shadow-lg hover:shadow-black/20 ${
        isDragging ? 'shadow-2xl z-50 rotate-2' : ''
      }`}
      id={`kanban-card-${application._id}`}
    >
      {/* Company & Role */}
      <h4 className="font-semibold text-dark-100 text-sm mb-1 pr-16">{application.company}</h4>
      <p className="text-xs text-dark-400 mb-3">{application.role}</p>

      {/* Meta info */}
      <div className="flex flex-wrap gap-2 text-xs text-dark-400">
        <span className="flex items-center gap-1">
          <HiOutlineCalendar className="w-3.5 h-3.5" />
          {formatDate(application.dateApplied)}
        </span>
        {application.location && (
          <span className="flex items-center gap-1">
            <HiOutlineLocationMarker className="w-3.5 h-3.5" />
            {application.location}
          </span>
        )}
      </div>

      {/* Notes preview */}
      {application.notes && (
        <p className="text-xs text-dark-500 mt-2 line-clamp-2">{application.notes}</p>
      )}

      {/* Actions (show on hover) */}
      <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(application); }}
          className="p-1.5 rounded-lg bg-dark-600/80 text-dark-300 hover:text-primary-400 hover:bg-dark-600 transition-default"
          id={`kanban-edit-${application._id}`}
        >
          <HiOutlinePencil className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(application._id); }}
          className="p-1.5 rounded-lg bg-dark-600/80 text-dark-300 hover:text-danger-400 hover:bg-dark-600 transition-default"
          id={`kanban-delete-${application._id}`}
        >
          <HiOutlineTrash className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Salary badge */}
      {application.salary && (
        <div className="mt-2">
          <span className="inline-block text-[10px] px-2 py-0.5 rounded-full bg-success-500/10 text-success-400 border border-success-500/20">
            {application.salary}
          </span>
        </div>
      )}
    </div>
  );
}
