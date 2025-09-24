import React from 'react';
import { Bell, Globe, User, Settings, LogOut, Moon, Sun, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/enhanced-button';
import { Badge } from '@/components/ui/badge-enhanced';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import NotificationBell from '@/components/notifications/NotificationBell';
import LanguageSelector from '@/components/language/LanguageSelector';
import { mockNotifications } from '@/data/mockData';
import blueSentinelLogo from '@/assets/blue-sentinel-logo.png';

interface HeaderProps {
  userRole?: string;
  userName?: string;
  notifications?: number;
  onRoleChange?: (role: string) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  userRole = 'citizen', 
  userName = 'Guest User',
  notifications = 3,
  onRoleChange 
}) => {
  const [isDark, setIsDark] = React.useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'citizen': return 'info';
      case 'volunteer': return 'success';
      case 'authority': return 'warning';
      
      default: return 'default';
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <img 
              src={blueSentinelLogo} 
              alt="Blue Sentinel" 
              className="h-10 w-10 float-animation"
            />
            <div>
              <h1 className="text-xl font-bold bg-gradient-ocean bg-clip-text text-transparent">
                Blue Sentinel
              </h1>
              <p className="text-xs text-muted-foreground">Ocean Hazard Intelligence</p>
            </div>
          </div>
          
          {/* Role Indicator */}
          <Badge variant={getRoleColor(userRole)} size="sm" className="capitalize">
            {userRole}
          </Badge>
        </div>

        {/* Navigation and Actions */}
        <div className="flex items-center space-x-4">
          {/* Social Media Feed Link */}
          {userRole && (
            <Button 
              variant="ghost" 
              className="hidden md:flex items-center space-x-2"
              onClick={() => {
                // Navigate to social media tab
                const event = new CustomEvent('navigate-social-media');
                window.dispatchEvent(event);
              }}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Social Feed</span>
              <Badge variant="danger" size="sm" className="ml-1">
                {Math.floor(Math.random() * 10) + 1}
              </Badge>
            </Button>
          )}

          {/* Language Selector */}
          <LanguageSelector />

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          {/* Notifications */}
          <NotificationBell 
            notifications={mockNotifications}
            onMarkAsRead={(id) => console.log('Mark as read:', id)}
            onMarkAllAsRead={() => console.log('Mark all as read')}
            onNotificationClick={(notification) => console.log('Clicked:', notification)}
          />

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span className="hidden md:inline-block">{userName}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              
              {/* Role Switching */}
              <DropdownMenuLabel>Switch Role</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => onRoleChange?.('citizen')}>
                👥 Citizen
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onRoleChange?.('volunteer')}>
                🤝 Volunteer
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onRoleChange?.('authority')}>
                🏛️ Authority
              </DropdownMenuItem>
              
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;