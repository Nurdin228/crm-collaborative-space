
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TopNavbar from '../components/TopNavbar';
import ProfileTab from '../components/profile/ProfileTab';
import AppearanceTab from '../components/profile/AppearanceTab';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="min-h-screen bg-background">
      <TopNavbar />
      
      <div className="container mx-auto pt-24 px-4 pb-10">
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="profile" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-foreground">User Settings</h1>
              <TabsList>
                <TabsTrigger value="profile" className="text-sm">Профиль</TabsTrigger>
                <TabsTrigger value="appearance" className="text-sm">Внешний вид системы</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="profile">
              <ProfileTab />
            </TabsContent>
            
            <TabsContent value="appearance">
              <AppearanceTab />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Profile;
