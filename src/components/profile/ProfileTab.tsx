
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Pencil, 
  Upload, 
  Trash2, 
  UserCheck, 
  Lock, 
  Mail, 
  Bell 
} from 'lucide-react';

const ProfileTab = () => {
  const [isAdmin] = useState(true);

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="p-6 bg-crm-dark-gray text-white">
        <h2 className="text-xl font-semibold mb-6 flex items-center justify-between">
          Профиль
          <Button 
            variant="destructive" 
            size="sm" 
            className="bg-red-600 hover:bg-red-700"
          >
            <span className="text-sm">Выход из аккаунта</span>
          </Button>
        </h2>
        
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-crm-light-gray flex items-center justify-center text-4xl font-bold text-crm-dark-gray overflow-hidden border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=150&h=150&auto=format&fit=crop&q=80" 
                  alt="User Profile" 
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <Button variant="secondary" size="sm" className="text-xs px-2 py-1 h-auto flex gap-1 items-center">
                <Upload className="w-3 h-3" />
                Загрузить фото
              </Button>
              <Button variant="destructive" size="sm" className="text-xs px-2 py-1 h-auto flex gap-1 items-center">
                <Trash2 className="w-3 h-3" />
                Удалить фото
              </Button>
            </div>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Input 
                type="text" 
                placeholder="Имя пользователя" 
                defaultValue="John Doe" 
                className="max-w-xs"
              />
              {isAdmin && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  <UserCheck className="w-3 h-3 mr-1" />
                  Администратор
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div>
            <label className="text-sm font-medium text-crm-gray">Email</label>
            <Input type="email" defaultValue="user@example.com" className="mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium text-crm-gray">Телефон</label>
            <Input type="tel" defaultValue="+1 (555) 123-4567" className="mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium text-crm-gray">Департамент</label>
            <Input type="text" defaultValue="IT" className="mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium text-crm-gray">Корпус</label>
            <Input type="text" defaultValue="A" className="mt-1" />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-crm-gray">Кафедра</label>
            <Input type="text" defaultValue="Computer Science" className="mt-1" />
          </div>
        </div>
        
        <Button className="w-full bg-crm-red hover:bg-crm-red/90 text-white flex items-center justify-center gap-2 mb-6">
          <Pencil className="w-4 h-4" />
          Редактировать данные профиля
        </Button>
        
        <div className="space-y-4">
          <Button variant="outline" className="w-full flex items-center justify-center gap-2">
            <Lock className="w-4 h-4" />
            Сменить пароль
          </Button>
          <Button variant="outline" className="w-full flex items-center justify-center gap-2">
            <Mail className="w-4 h-4" />
            Сменить e-mail
          </Button>
          <Button variant="outline" className="w-full flex items-center justify-center gap-2">
            <Bell className="w-4 h-4" />
            Настройки оповещений
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;
