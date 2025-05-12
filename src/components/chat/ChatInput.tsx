
import React, { useState, useRef } from 'react';
import { Smile, Paperclip, Send, X, Image, File } from 'lucide-react';
import data from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { MessageAttachment } from './ChatMessage';

interface ChatInputProps {
  onSendMessage: (content: string, attachments: MessageAttachment[]) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage }) => {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [attachments, setAttachments] = useState<MessageAttachment[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleSendMessage = () => {
    if (message.trim() || attachments.length > 0) {
      onSendMessage(message, attachments);
      setMessage('');
      setAttachments([]);
    }
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  const addEmoji = (emoji: any) => {
    setMessage(prev => prev + emoji.native);
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const isImage = file.type.startsWith('image/');
      
      const reader = new FileReader();
      reader.onload = () => {
        const newAttachment: MessageAttachment = {
          id: Date.now() + i.toString(),
          type: isImage ? 'image' : 'file',
          url: reader.result as string,
          name: file.name,
          size: isImage ? undefined : `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        };
        
        setAttachments(prev => [...prev, newAttachment]);
      };
      reader.readAsDataURL(file);
    }
    
    // Reset input value to allow selecting the same file again
    if (fileInputRef.current) fileInputRef.current.value = '';
  };
  
  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(att => att.id !== id));
  };
  
  return (
    <div className="border-t border-gray-200 p-4 bg-white">
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {attachments.map(attachment => (
            <div key={attachment.id} className="relative">
              {attachment.type === 'image' ? (
                <div className="h-20 w-20 rounded overflow-hidden relative">
                  <img src={attachment.url} alt={attachment.name} className="h-full w-full object-cover" />
                  <button 
                    onClick={() => removeAttachment(attachment.id)}
                    className="absolute top-1 right-1 bg-black bg-opacity-50 rounded-full p-0.5 text-white hover:bg-opacity-70"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center bg-gray-100 rounded p-2 pr-8">
                  <File className="w-4 h-4 text-crm-gray mr-2" />
                  <div>
                    <div className="text-xs font-medium truncate max-w-[150px]">{attachment.name}</div>
                    <div className="text-xs text-crm-gray">{attachment.size}</div>
                  </div>
                  <button 
                    onClick={() => removeAttachment(attachment.id)}
                    className="absolute top-1 right-1 text-crm-gray hover:text-crm-red"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      
      <div className="flex items-end">
        <div className="relative">
          <button
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="p-2 text-crm-gray hover:text-crm-red transition-colors"
          >
            <Smile className="w-5 h-5" />
          </button>
          {showEmojiPicker && (
            <div className="absolute bottom-full left-0 mb-2 z-10">
              <div className="animate-scale-in origin-bottom-left">
                <Picker 
                  data={data} 
                  onEmojiSelect={addEmoji}
                  theme="light" 
                  previewPosition="none"
                />
              </div>
            </div>
          )}
        </div>
        
        <div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            multiple
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-crm-gray hover:text-crm-red transition-colors"
          >
            <Paperclip className="w-5 h-5" />
          </button>
        </div>
        
        <div>
          <button
            onClick={() => {
              if (fileInputRef.current) {
                fileInputRef.current.accept = 'image/*';
                fileInputRef.current.click();
              }
            }}
            className="p-2 text-crm-gray hover:text-crm-red transition-colors"
          >
            <Image className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 mx-2">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your message..."
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-crm-red focus:ring-1 focus:ring-crm-red resize-none"
            rows={1}
            style={{ minHeight: '40px', maxHeight: '120px' }}
          />
        </div>
        
        <button
          onClick={handleSendMessage}
          disabled={!message.trim() && attachments.length === 0}
          className="p-2 bg-crm-red text-white rounded-full disabled:bg-crm-gray/50"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ChatInput;
