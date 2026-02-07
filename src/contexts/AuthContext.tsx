import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, UserRole, AuthState } from '@/types/auth';

interface AuthContextType extends AuthState {
  login: (email: string, password: string, role?: UserRole) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<UserRole, User> = {
  super_admin: {
    id: '1',
    email: 'admin@edusphere.com',
    firstName: 'Mohamed',
    lastName: 'Diallo',
    role: 'super_admin',
    avatar: undefined,
  },
  school_admin: {
    id: '2',
    email: 'admin@lycee-national.sn',
    firstName: 'Fatou',
    lastName: 'Sow',
    role: 'school_admin',
    schoolId: 'school-1',
    schoolName: 'Lycée National',
  },
  director: {
    id: '3',
    email: 'directeur@lycee-national.sn',
    firstName: 'Ibrahima',
    lastName: 'Ndiaye',
    role: 'director',
    schoolId: 'school-1',
    schoolName: 'Lycée National',
  },
  teacher: {
    id: '4',
    email: 'prof@lycee-national.sn',
    firstName: 'Aminata',
    lastName: 'Ba',
    role: 'teacher',
    schoolId: 'school-1',
    schoolName: 'Lycée National',
  },
  student: {
    id: '5',
    email: 'eleve@lycee-national.sn',
    firstName: 'Oumar',
    lastName: 'Fall',
    role: 'student',
    schoolId: 'school-1',
    schoolName: 'Lycée National',
  },
  parent: {
    id: '6',
    email: 'parent@email.com',
    firstName: 'Mariama',
    lastName: 'Diop',
    role: 'parent',
    schoolId: 'school-1',
    schoolName: 'Lycée National',
  },
  accountant: {
    id: '7',
    email: 'comptable@lycee-national.sn',
    firstName: 'Cheikh',
    lastName: 'Sy',
    role: 'accountant',
    schoolId: 'school-1',
    schoolName: 'Lycée National',
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  });

  const login = useCallback(async (_email: string, _password: string, role: UserRole = 'super_admin') => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const user = mockUsers[role];
    setState({
      user,
      isAuthenticated: true,
      isLoading: false,
    });
  }, []);

  const logout = useCallback(() => {
    setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    const user = mockUsers[role];
    setState(prev => ({
      ...prev,
      user,
    }));
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
