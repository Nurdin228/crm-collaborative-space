
import React, { useState, useEffect, useCallback } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useDrag, useDrop } from 'react-dnd';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { useNotifications } from '@/context/NotificationContext';
import TopNavbar from '../components/TopNavbar';
import Sidebar from '../components/Sidebar';

interface Task {
  id: string;
  title: string;
  description?: string;
}

interface Board {
  id: string;
  title: string;
  tasks: Task[];
}

const Index = () => {
  const [boardData, setBoardData] = useState<Board[]>([
    {
      id: 'board-1',
      title: 'To Do',
      tasks: [
        { id: 'task-1', title: 'Design CRM', description: 'Create wireframes and mockups for the CRM system.' },
        { id: 'task-2', title: 'Setup Database', description: 'Configure the database schema and establish connections.' },
      ],
    },
    {
      id: 'board-2',
      title: 'In Progress',
      tasks: [
        { id: 'task-3', title: 'Develop API', description: 'Implement RESTful API endpoints for data access.' },
      ],
    },
    {
      id: 'board-3',
      title: 'Done',
      tasks: [
        { id: 'task-4', title: 'Test Authentication', description: 'Ensure user authentication and authorization are working correctly.' },
      ],
    },
  ]);
  const [newBoardTitle, setNewBoardTitle] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showTaskDetailsModal, setShowTaskDetailsModal] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const { addNotification } = useNotifications();

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleAddTask = (boardId: string) => {
    setSelectedTask({ id: '', title: '', description: '' });
    setShowTaskDetailsModal(true);
  };

  const handleSaveTask = (boardId: string, task: Task) => {
    if (!task.title.trim()) return;

    const newTask = { ...task, id: task.id || `task-${Date.now()}` };

    setBoardData(prev =>
      prev.map(board =>
        board.id === boardId
          ? { ...board, tasks: [...board.tasks, newTask] }
          : board
      )
    );

    setShowTaskDetailsModal(false);
    addNotification({
      type: 'kanban',
      title: 'New Task Added',
      message: `Task "${newTask.title}" added to "${boardId}"`
    });
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setShowTaskDetailsModal(true);
  };

  const handleUpdateTask = (boardId: string, updatedTask: Task) => {
    setBoardData(prev =>
      prev.map(board =>
        board.id === boardId
          ? {
            ...board,
            tasks: board.tasks.map(task =>
              task.id === updatedTask.id ? updatedTask : task
            ),
          }
          : board
      )
    );
    setShowTaskDetailsModal(false);
    addNotification({
      type: 'kanban',
      title: 'Task Updated',
      message: `Task "${updatedTask.title}" in "${boardId}" was updated`
    });
  };

  const handleDeleteTask = (boardId: string, taskId: string) => {
    setBoardData(prev =>
      prev.map(board =>
        board.id === boardId
          ? { ...board, tasks: board.tasks.filter(task => task.id !== taskId) }
          : board
      )
    );
    setShowTaskDetailsModal(false);
    addNotification({
      type: 'kanban',
      title: 'Task Deleted',
      message: `Task "${taskId}" in "${boardId}" was deleted`
    });
  };

  const moveTask = useCallback((taskId: string, sourceBoardId: string, targetBoardId: string) => {
    setBoardData(prev => {
      const sourceBoard = prev.find(board => board.id === sourceBoardId);
      const targetBoard = prev.find(board => board.id === targetBoardId);

      if (!sourceBoard || !targetBoard) {
        return prev;
      }

      const taskToMove = sourceBoard.tasks.find(task => task.id === taskId);

      if (!taskToMove) {
        return prev;
      }

      const updatedSourceBoard = {
        ...sourceBoard,
        tasks: sourceBoard.tasks.filter(task => task.id !== taskId),
      };

      const updatedTargetBoard = {
        ...targetBoard,
        tasks: [...targetBoard.tasks, taskToMove],
      };

      return prev.map(board => {
        if (board.id === sourceBoardId) {
          return updatedSourceBoard;
        }
        if (board.id === targetBoardId) {
          return updatedTargetBoard;
        }
        return board;
      });
    });
  }, []);

  const handleAddBoard = () => {
    if (!newBoardTitle.trim()) return;
    
    // Make sure the new board adheres to the required type
    // by including all required properties with the correct types
    const newBoard = {
      id: `board-${Date.now()}`,
      title: newBoardTitle,
      tasks: [] // Make sure this matches the expected type of tasks
    };
    
    // Create a new array with the proper type to avoid type errors
    const updatedBoards = [...boardData, newBoard];
    setBoardData(updatedBoards);
    setNewBoardTitle('');
    setShowCreateModal(false);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-background">
        <TopNavbar />

        <div className="flex">
          <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />

          <main className={`board-container ${isSidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
            <div className="md:flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-foreground">Kanban Board</h1>
              <Button onClick={() => setShowCreateModal(true)} className="bg-crm-red hover:bg-crm-red/90 text-white flex items-center gap-2">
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
          </main>
        </div>

        {/* Create Board Modal */}
        <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Board</DialogTitle>
              <DialogDescription>
                Enter a title for the new board.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  Title
                </Label>
                <Input id="title" value={newBoardTitle} onChange={(e) => setNewBoardTitle(e.target.value)} className="col-span-3" />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button type="button" variant="secondary" onClick={() => setShowCreateModal(false)}>
                Cancel
              </Button>
              <Button type="submit" onClick={handleAddBoard}>Create</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Task Details Modal */}
        <Dialog open={showTaskDetailsModal && selectedTask !== null} onOpenChange={() => setShowTaskDetailsModal(false)}>
          <DialogContent className="sm:max-w-[425px]">
            <TaskDetails
              task={selectedTask || { id: '', title: '', description: '' }}
              onSave={(task) => {
                if (selectedTask?.id) {
                  // Update existing task
                  const boardId = boardData.find(board => board.tasks.some(t => t.id === selectedTask.id))?.id;
                  if (boardId) {
                    handleUpdateTask(boardId, task);
                  }
                } else {
                  // Save new task - find the right board
                  const boardId = boardData.find(board => board.tasks.some(t => t.id === selectedTask.id))?.id;
                  if (boardId) {
                    handleSaveTask(boardId, task);
                  }
                }
              }}
              onDelete={(taskId) => {
                if (selectedTask?.id) {
                  const boardId = boardData.find(board => board.tasks.some(t => t.id === selectedTask.id))?.id;
                  if (boardId) {
                    handleDeleteTask(boardId, taskId);
                  }
                }
              }}
              onCancel={() => setShowTaskDetailsModal(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
    </DndProvider>
  );
};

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
        <TaskCard key={task.id} task={task} boardId={board.id} onTaskClick={onTaskClick} />
      ))}
      <Button onClick={() => onAddTask(board.id)} variant="outline" className="w-full mt-3 justify-start gap-2">
        <Plus className="w-4 h-4" />
        Add Task
      </Button>
    </div>
  );
};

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

interface TaskDetailsProps {
  task: Task;
  onSave: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onCancel: () => void;
}

const TaskDetails: React.FC<TaskDetailsProps> = ({ task, onSave, onDelete, onCancel }) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');

  const handleSave = () => {
    onSave({ ...task, title, description });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>{task.id ? 'Edit Task' : 'Add New Task'}</DialogTitle>
        <DialogDescription>
          {task.id ? 'Update task details here.' : 'Enter task details here.'}
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="title" className="text-right">
            Title
          </Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3" />
        </div>
        <div className="grid grid-cols-4 items-start gap-4">
          <Label htmlFor="description" className="text-right mt-2">
            Description
          </Label>
          <div className="col-span-3">
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full resize-none"
            />
          </div>
        </div>
      </div>
      <DialogFooter>
        {task.id && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">Delete</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the task from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => onDelete(task.id)}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
        <div className="flex-grow"></div>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" onClick={handleSave}>
          Save
        </Button>
      </DialogFooter>
    </>
  );
};

export default Index;
