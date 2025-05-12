
import React from 'react';
import { useDrag } from 'react-dnd';
import { Task } from '@/types/kanban';

interface TaskCardProps {
  task: Task;
  boardId: string;
  onTaskClick: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, boardId, onTaskClick }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'TASK',
    item: { id: task.id, boardId: boardId },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={`card-task ${isDragging ? 'task-dragging' : ''}`}
      onClick={() => onTaskClick(task)}
    >
      {task.title}
    </div>
  );
};

export default TaskCard;
