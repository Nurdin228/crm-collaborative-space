
import React from 'react';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface CreateBoardDialogProps {
  newBoardTitle: string;
  setNewBoardTitle: (title: string) => void;
  handleAddBoard: () => void;
  setShowCreateModal: (show: boolean) => void;
}

const CreateBoardDialog: React.FC<CreateBoardDialogProps> = ({ 
  newBoardTitle, 
  setNewBoardTitle, 
  handleAddBoard, 
  setShowCreateModal 
}) => {
  return (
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
          <Input 
            id="title" 
            value={newBoardTitle} 
            onChange={(e) => setNewBoardTitle(e.target.value)} 
            className="col-span-3" 
          />
        </div>
      </div>
      
      <div className="flex justify-end space-x-2">
        <Button 
          type="button" 
          variant="secondary" 
          onClick={() => setShowCreateModal(false)}
        >
          Cancel
        </Button>
        <Button type="submit" onClick={handleAddBoard}>
          Create
        </Button>
      </div>
    </DialogContent>
  );
};

export default CreateBoardDialog;
