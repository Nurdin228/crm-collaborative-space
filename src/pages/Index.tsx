
import React, { useState, useCallback } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Dialog } from "@/components/ui/dialog";
import { useNotifications } from '@/context/NotificationContext';
import TopNavbar from '../components/TopNavbar';
import Sidebar from '../components/Sidebar';
import KanbanBoard from '../components/kanban/KanbanBoard';
import CreateBoardDialog from '../components/kanban/CreateBoardDialog';
import TaskDialog from '../components/kanban/TaskDialog';
import { Board, Task } from '@/types/kanban';

const Index: React.FC = () => {
  // State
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
  
  // Hooks
  const { addNotification } = useNotifications();

  // Event handlers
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
    
    const newBoard = {
      id: `board-${Date.now()}`,
      title: newBoardTitle,
      tasks: []
    };
    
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
            <KanbanBoard 
              boardData={boardData}
              handleAddTask={handleAddTask}
              handleTaskClick={handleTaskClick}
              moveTask={moveTask}
              setShowCreateModal={setShowCreateModal}
            />
          </main>
        </div>

        {/* Create Board Modal */}
        <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
          <CreateBoardDialog 
            newBoardTitle={newBoardTitle}
            setNewBoardTitle={setNewBoardTitle}
            handleAddBoard={handleAddBoard}
            setShowCreateModal={setShowCreateModal}
          />
        </Dialog>

        {/* Task Details Modal */}
        <TaskDialog 
          showTaskDetailsModal={showTaskDetailsModal}
          setShowTaskDetailsModal={setShowTaskDetailsModal}
          selectedTask={selectedTask}
          boardData={boardData}
          handleUpdateTask={handleUpdateTask}
          handleSaveTask={handleSaveTask}
          handleDeleteTask={handleDeleteTask}
        />
      </div>
    </DndProvider>
  );
};

export default Index;
