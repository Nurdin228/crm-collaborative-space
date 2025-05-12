
import React from 'react';
import { useDrop } from 'react-dnd';
import { Button } from "@/components/ui/button";
import { Plus } from 'lucide-react';
import TaskCard from './TaskCard';
import { Board, Task } from '@/types/kanban';

interface KanbanColumnProps {
  board: Board;
  onAddTask: (boardId: string) => void;
  onTaskClick: (task: Task) => void;
  moveTask: (taskId: string, sourceBoardId: string, targetBoardId: string) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ board, onAddTask, onTaskClick, moveTask }) => {
  const [, drop] = useDrop({
    accept: 'TASK',
    drop: (item: any) => {
      if (item.boardId !== board.id) {
        moveTask(item.id, item.boardId, board.id);
      }
    },
  });

  return (
    <div ref={drop} className="kanban-column">
      <div className="kanban-title">
        {board.title}
        <span className="kanban-badge">{board.tasks.length}</span>
      </div>
      
      {board.tasks.map((task) => (
        <TaskCard 
          key={task.id} 
          task={task} 
          boardId={board.id} 
          onTaskClick={onTaskClick} 
        />
      ))}
      
      <Button 
        onClick={() => onAddTask(board.id)} 
        variant="outline" 
        className="w-full mt-3 justify-start gap-2"
      >
        <Plus className="w-4 h-4" />
        Add Task
      </Button>
    </div>
  );
};

export default KanbanColumn;
