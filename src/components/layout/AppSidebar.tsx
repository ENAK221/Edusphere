import { 
  LayoutDashboard, 
  Building2, 
  Settings, 
  Users, 
  Users2,
  GraduationCap,
  BookOpen,
  Calendar,
  FileText,
  MessageSquare,
  Bell,
  CreditCard,
  BarChart3,
  Shield,
  Puzzle,
  School,
  UserCog,
  ClipboardList,
  Award,
  Home,
  LogOut,
  ChevronLeft,
  User
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole, roleLabels } from '@/types/auth';
import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface NavItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navigationByRole: Record<UserRole, NavGroup[]> = {
  super_admin: [
    {
      label: 'Tableau de bord',
      items: [
        { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      label: 'Gestion',
      items: [
        { title: 'Écoles', url: '/schools', icon: Building2 },
        { title: 'Modules', url: '/modules', icon: Puzzle },
        { title: 'Admins École', url: '/school-admins', icon: UserCog },
      ],
    },
    {
      label: 'Analyse',
      items: [
        { title: 'Statistiques', url: '/stats', icon: BarChart3 },
        { title: 'Rapports', url: '/reports', icon: FileText },
      ],
    },
    {
      label: 'Système',
      items: [
        { title: 'Sécurité', url: '/logs', icon: Shield },
        { title: 'Paramètres', url: '/platform-settings', icon: Settings },
      ],
    },
  ],
  school_admin: [
    {
      label: 'Tableau de bord',
      items: [
        { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      label: 'Académique',
      items: [
        { title: 'Années scolaires', url: '/academic-years', icon: Calendar },
        { title: 'Classes', url: '/classes', icon: School },
        { title: 'Matières', url: '/subjects', icon: BookOpen },
        { title: 'Bulletins', url: '/bulletins', icon: Award },
      ],
    },
    {
      label: 'Utilisateurs',
      items: [
        { title: 'Enseignants', url: '/teachers', icon: Users },
        { title: 'Élèves', url: '/students', icon: GraduationCap },
        { title: 'Parents', url: '/parents', icon: Home },
      ],
    },
    {
      label: 'Administration',
      items: [
        { title: 'Rapports', url: '/reports', icon: FileText },
        { title: 'Paramètres', url: '/settings', icon: Settings },
      ],
    },
  ],
  director: [
    {
      label: 'Tableau de bord',
      items: [
        { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      label: 'Pédagogie',
      items: [
        { title: 'Classes', url: '/classes', icon: School },
        { title: 'Enseignants', url: '/teachers', icon: Users },
        { title: 'Bulletins', url: '/bulletins', icon: Award },
      ],
    },
    {
      label: 'Suivi',
      items: [
        { title: 'Statistiques', url: '/stats', icon: BarChart3 },
        { title: 'Discipline', url: '/discipline', icon: ClipboardList },
      ],
    },
  ],
  teacher: [
    {
      label: 'Tableau de bord',
      items: [
        { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      label: 'Enseignement',
      items: [
        { title: 'Mes classes', url: '/my-classes', icon: School },
        { title: 'Devoirs', url: '/assignments', icon: ClipboardList },
        { title: 'Compositions', url: '/exams', icon: FileText },
        { title: 'Notes', url: '/grades', icon: Award },
      ],
    },
    {
      label: 'Communication',
      items: [
        { title: 'Messagerie', url: '/messages', icon: MessageSquare },
      ],
    },
  ],
  student: [
    {
      label: 'Tableau de bord',
      items: [
        { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      label: 'Scolarité',
      items: [
        { title: 'Devoirs', url: '/my-assignments', icon: ClipboardList },
        { title: 'Mes Notes', url: '/my-grades', icon: Award },
        { title: 'Bulletins', url: '/my-bulletins', icon: FileText },
        { title: 'Emploi du Temps', url: '/timetable', icon: Calendar },
      ],
    },
    {
      label: 'Communication',
      items: [
        { title: 'Notifications', url: '/notifications', icon: Bell },
        { title: 'Profil', url: '/profile', icon: User },
      ],
    },
  ],
  parent: [
    {
      label: 'Tableau de bord',
      items: [
        { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      label: 'Mes Enfants',
      items: [
        { title: 'Mes Enfants', url: '/children', icon: Users2 },
        { title: 'Notes', url: '/children-grades', icon: Award },
        { title: 'Bulletins', url: '/children-bulletins', icon: FileText },
        { title: 'Emploi du Temps', url: '/children-timetable', icon: Calendar },
      ],
    },
    {
      label: 'Services',
      items: [
        { title: 'Paiements', url: '/payments', icon: CreditCard },
        { title: 'Notifications', url: '/parent-notifications', icon: Bell },
        { title: 'Profil', url: '/parent-profile', icon: User },
      ],
    },
  ],
  accountant: [
    {
      label: 'Tableau de bord',
      items: [
        { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      label: 'Finances',
      items: [
        { title: 'Paiements', url: '/payments', icon: CreditCard },
        { title: 'Scolarité', url: '/tuition', icon: FileText },
        { title: 'Rapports', url: '/financial-reports', icon: BarChart3 },
      ],
    },
  ],
};

export function AppSidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === 'collapsed';

  if (!user) return null;

  const navigation = navigationByRole[user.role] || [];
  const initials = `${user.firstName[0]}${user.lastName[0]}`;

  const handleNavigation = (url: string) => {
    navigate(url);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Sidebar className="border-r-0" collapsible="icon">
      <SidebarHeader className="p-4">
        <div className={cn(
          "flex items-center gap-3",
          isCollapsed && "justify-center"
        )}>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary">
            <span className="text-lg font-bold text-sidebar-primary-foreground">E</span>
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-lg font-bold text-sidebar-foreground">EduSphere</span>
              <span className="text-xs text-sidebar-muted">{roleLabels[user.role]}</span>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute right-2 top-4 text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={toggleSidebar}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        )}
      </SidebarHeader>

      <SidebarContent className="px-2">
        {navigation.map((group, index) => (
          <SidebarGroup key={index}>
            {!isCollapsed && (
              <SidebarGroupLabel className="text-sidebar-muted text-xs uppercase tracking-wider">
                {group.label}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = location.pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton
                        onClick={() => handleNavigation(item.url)}
                        className={cn(
                          "w-full transition-all duration-200",
                          isActive 
                            ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary" 
                            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        )}
                        tooltip={isCollapsed ? item.title : undefined}
                      >
                        <item.icon className="h-4 w-4" />
                        {!isCollapsed && <span>{item.title}</span>}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-4">
        <Separator className="mb-4 bg-sidebar-border" />
        <div className={cn(
          "flex items-center gap-3",
          isCollapsed && "flex-col"
        )}>
          <Avatar className="h-9 w-9 border-2 border-sidebar-accent">
            <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground text-sm font-medium">
              {initials}
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-sidebar-muted truncate">{user.email}</p>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            title="Déconnexion"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
