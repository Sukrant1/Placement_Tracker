/**
 * Kanban column - droppable container for cards
 */
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import KanbanCard from './KanbanCard';
import { HiOutlinePlus } from 'react-icons/hi';

export default function KanbanColumn({ status, applications, onEdit, onDelete, onAdd, color }) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      className={`flex flex-col min-w-[320px] max-w-[360px] w-full rounded-2xl transition-all duration-200 ${
        isOver ? 'bg-dark-700/40 ring-2 ring-primary-500/30' : 'bg-dark-800/40'
      }`}
    >
      {/* Column header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
          <h3 className="text-sm font-semibold text-dark-200">{status}</h3>
          <span className="text-xs font-medium text-dark-400 bg-dark-700/60 px-2 py-0.5 rounded-full">
            {applications.length}
          </span>
        </div>
        <button
          onClick={() => onAdd(status)}
          className="p-1.5 rounded-lg text-dark-400 hover:text-primary-400 hover:bg-dark-700/50 transition-default"
          id={`kanban-add-${status}`}
        >
          <HiOutlinePlus className="w-4 h-4" />
        </button>
      </div>

      {/* Cards container */}
      <div
        ref={setNodeRef}
        className="flex-1 px-3 pb-3 space-y-2.5 min-h-[200px] overflow-y-auto"
      >
        <SortableContext
          items={applications.map(a => a._id)}
          strategy={verticalListSortingStrategy}
        >
          {applications.map((app) => (
            <KanbanCard
              key={app._id}
              application={app}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </SortableContext>

        {applications.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-dark-500">
            <p className="text-xs">No applications</p>
          </div>
        )}
      </div>
    </div>
  );
}
