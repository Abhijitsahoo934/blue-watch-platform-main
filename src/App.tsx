import React, { useState } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Header from "@/components/layout/Header";
import Landing from "@/pages/Landing";
import CitizenDashboard from "@/pages/CitizenDashboard";
import VolunteerDashboard from "@/pages/VolunteerDashboard";
import AuthorityDashboard from "@/pages/AuthorityDashboard";

const queryClient = new QueryClient();

const App = () => {
  const [currentUser, setCurrentUser] = useState<{
    role: string;
    name: string;
  } | null>(null);

  const handleRoleSelect = (role: string) => {
    // Simulate user selection with demo data
    const userData = {
      citizen: { role: 'citizen', name: 'Rajesh Kumar' },
      volunteer: { role: 'volunteer', name: 'Arjun Nair' },
      authority: { role: 'authority', name: 'Dr. Priya Sharma' },
      
    };
    
    setCurrentUser(userData[role as keyof typeof userData] || userData.citizen);
  };

  const handleRoleChange = (newRole: string) => {
    handleRoleSelect(newRole);
  };

  const renderDashboard = () => {
    if (!currentUser) {
      return <Landing onRoleSelect={handleRoleSelect} />;
    }

    switch (currentUser.role) {
      case 'citizen':
        return <CitizenDashboard />;
      case 'volunteer':
        return <VolunteerDashboard />;
      case 'authority':
        return <AuthorityDashboard />;
      default:
        return <Landing onRoleSelect={handleRoleSelect} />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          {currentUser && (
            <Header
              userRole={currentUser.role}
              userName={currentUser.name}
              notifications={3}
              onRoleChange={handleRoleChange}
            />
          )}
          {renderDashboard()}
        </div>
        <Toaster />
        <Sonner />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;