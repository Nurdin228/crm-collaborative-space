
import React from 'react';
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import TaskDetails from './TaskDetails';
import { Board, Task } from '@/types/kanban';

interface TaskDialogProps {
  showTaskDetailsModal: boolean;
  setShowTaskDetailsModal: (show: boolean) => void;
  selectedTask: Task | null;
  boardData: Board[];
  handleUpdateTask: (boardId: string, updatedTask: Task) => void;
  handleSaveTask: (boardId: string, task: Task) => void;
  handleDeleteTask: (boardId: string, taskId: string) => void;
}

const TaskDialog: React.FC<TaskDialogProps> = ({
  showTaskDetailsModal,
  setShowTaskDetailsModal,
  selectedTask,
  boardData,
  handleUpdateTask,
  handleSaveTask,
  handleDeleteTask
}) => {
  return (
    <Dialog 
      open={showTaskDetailsModal && selectedTask !== null} 
      onOpenChange={() => setShowTaskDetailsModal(false)}
    >
      <DialogContent className="sm:max-w-[425px]">
        <TaskDetails
          task={selectedTask || { id: '', title: '', description: '' }}
          onSave={(task) => {
            if (selectedTask?.id) {
              // Update existing task
              const boardId = boardData.find(board => 
                board.tasks.some(t => t.id === selectedTask.id))?.id;
              
              if (boardId) {
                handleUpdateTask(boardId, task);
              }
            } else {
              // Save new task - find the right board
              const boardId = boardData[0]?.id; // Default to first board for new tasks
              if (boardId) {
                handleSaveTask(boardId, task);
              }
            }
          }}
          onDelete={(taskId) => {
            if (selectedTask?.id) {
              const boardId = boardData.find(board => 
                board.tasks.some(t => t.id === selectedTask.id))?.id;
              
              if (boardId) {
                handleDeleteTask(boardId, taskId);
              }
            }
          }}
          onCancel={() => setShowTaskDetailsModal(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default TaskDialog;
