
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Upload } from 'lucide-react';

const AppearanceTab = () => {
  const [theme, setTheme] = useState('light');
  const [selectedBackground, setSelectedBackground] = useState(0);
  
  // Sample backgrounds for Kanban board
  const backgrounds = [
    'linear-gradient(to right, #f9f9f9, #f3f3f3)',
    'https://images.unsplash.com/photo-1500673922987-e212871fec22?q=80&w=300',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=300',
    'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?q=80&w=300',
    'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?q=80&w=300',
    'https://images.unsplash.com/photo-1582562124811-c09040d0a901?q=80&w=300',
  ];

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="p-6 border-b border-crm-light-gray">
        <h2 className="text-xl font-semibold mb-6">Внешний вид системы</h2>
        
        <div>
          <h3 className="text-sm font-medium text-crm-gray mb-3">Выберите цветовую схему:</h3>
          <div className="flex gap-4">
            <Button
              variant={theme === 'light' ? 'default' : 'outline'} 
              className={`flex items-center gap-2 ${theme === 'light' ? 'bg-crm-red text-white' : ''}`}
              onClick={() => setTheme('light')}
            >
              <Sun className="h-5 w-5" />
              Светлая тема
            </Button>
            <Button 
              variant={theme === 'dark' ? 'default' : 'outline'}
              className={`flex items-center gap-2 ${theme === 'dark' ? 'bg-crm-red text-white' : ''}`}
              onClick={() => setTheme('dark')}
            >
              <Moon className="h-5 w-5" />
              Темная тема
            </Button>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-sm font-medium text-crm-gray mb-3">Выберите фон доски:</h3>
        <Button 
          variant="outline" 
          className="mb-4 w-full flex items-center justify-center gap-2 border-dashed"
        >
          <Upload className="h-4 w-4" />
          Загрузить свой фон
        </Button>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
          {backgrounds.map((bg, index) => (
            <div 
              key={index}
              className={`aspect-video rounded-md cursor-pointer overflow-hidden relative ${
                selectedBackground === index ? 'ring-2 ring-crm-red' : 'ring-1 ring-crm-light-gray'
              }`}
              onClick={() => setSelectedBackground(index)}
            >
              <div 
                className="w-full h-full"
                style={index === 0 ? { background: bg } : {}}
              >
                {index > 0 && (
                  <img 
                    src={bg} 
                    alt={`Background ${index}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              {selectedBackground === index && (
                <div className="absolute inset-0 bg-crm-red/10 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-crm-red"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppearanceTab;
