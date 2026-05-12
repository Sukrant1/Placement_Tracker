/**
 * Kanban Board - manages drag-and-drop between status columns
 */
import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import KanbanColumn from './KanbanColumn';
import KanbanCard from './KanbanCard';
import { STATUSES } from '../../utils/constants';

export default function KanbanBoard({ applications, onStatusChange, onEdit, onDelete, onAdd }) {
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  // Group applications by status
  const columns = STATUSES.reduce((acc, status) => {
    acc[status.value] = applications
      .filter(app => app.status === status.value)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    return acc;
  }, {});

  const activeApplication = activeId
    ? applications.find(app => app._id === activeId)
    : null;

  const findContainer = (id) => {
    // Check if id is a column name
    if (STATUSES.some(s => s.value === id)) return id;

    // Find which column contains this application
    for (const [status, apps] of Object.entries(columns)) {
      if (apps.some(app => app._id === id)) return status;
    }
    return null;
  };

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(over.id);

    if (!activeContainer || !overContainer || activeContainer === overContainer) return;

    // Move item to new container
    onStatusChange(active.id, overContainer);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const overContainer = findContainer(over.id);
    if (!overContainer) return;

    // Final status update
    const app = applications.find(a => a._id === active.id);
    if (app && app.status !== overContainer) {
      onStatusChange(active.id, overContainer);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-6 lg:gap-8 overflow-x-auto pb-6 pt-2 px-2 scrollbar-thin" id="kanban-board">
        {STATUSES.map((status) => (
          <KanbanColumn
            key={status.value}
            status={status.value}
            applications={columns[status.value] || []}
            color={status.color}
            onEdit={onEdit}
            onDelete={onDelete}
            onAdd={onAdd}
          />
        ))}
      </div>

      {/* Drag overlay for smooth visual feedback */}
      <DragOverlay>
        {activeApplication ? (
          <div className="rotate-3 opacity-90">
            <KanbanCard
              application={activeApplication}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
