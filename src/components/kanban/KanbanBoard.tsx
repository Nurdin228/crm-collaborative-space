
import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from "@/components/ui/button";
import KanbanColumn from './KanbanColumn';
import { Board, Task } from '@/types/kanban';

interface KanbanBoardProps {
  boardData: Board[];
  handleAddTask: (boardId: string) => void;
  handleTaskClick: (task: Task) => void;
  moveTask: (taskId: string, sourceBoardId: string, targetBoardId: string) => void;
  setShowCreateModal: (show: boolean) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ 
  boardData, 
  handleAddTask, 
  handleTaskClick, 
  moveTask, 
  setShowCreateModal 
}) => {
  return (
    <>
      <div className="md:flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-foreground">Kanban Board</h1>
        <Button 
          onClick={() => setShowCreateModal(true)} 
          className="bg-crm-red hover:bg-crm-red/90 text-white flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Board
        </Button>
      </div>
      
      <div className="flex space-x-4 overflow-x-auto pb-4">
        {boardData.map((board) => (
          <KanbanColumn
            key={board.id}
            board={board}
            onAddTask={handleAddTask}
            onTaskClick={handleTaskClick}
            moveTask={moveTask}
          />
        ))}
      </div>
    </>
  );
};

export default KanbanBoard;
