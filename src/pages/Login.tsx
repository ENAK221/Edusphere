import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole, roleLabels } from '@/types/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  GraduationCap, 
  Building2, 
  Users, 
  BookOpen, 
  Home,
  Calculator,
  Shield
} from 'lucide-react';
import { cn } from '@/lib/utils';

const roleIcons: Record<UserRole, React.ComponentType<{ className?: string }>> = {
  super_admin: Shield,
  school_admin: Building2,
  director: GraduationCap,
  teacher: BookOpen,
  student: Users,
  parent: Home,
  accountant: Calculator,
};

const demoRoles: UserRole[] = [
  'super_admin',
  'school_admin', 
  'accountant',
  'teacher',
  'student',
  'parent',
];

export default function Login() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('super_admin');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password, selectedRole);
    navigate('/dashboard');
  };

  const handleQuickLogin = async (role: UserRole) => {
    setSelectedRole(role);
    await login('demo@edusphere.com', 'demo', role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAzMHYySDI0di0yaDEyek0zNiAyNnYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        
        <div className="relative z-10 flex flex-col justify-center p-12 text-white">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 backdrop-blur">
              <span className="text-2xl font-bold text-accent">E</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">EduSphere</h1>
              <p className="text-sm text-white/70">Plateforme EdTech Multi-Écoles</p>
            </div>
          </div>

          <div className="space-y-6 max-w-md">
            <h2 className="text-4xl font-bold leading-tight">
              Gérez votre établissement avec simplicité
            </h2>
            <p className="text-lg text-white/80">
              Une solution complète pour la gestion administrative, pédagogique et financière 
              de vos écoles, collèges, lycées et universités.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              {[
                { icon: Building2, label: '7+ Écoles', desc: 'Connectées' },
                { icon: Users, label: '8,280+', desc: 'Élèves' },
                { icon: BookOpen, label: '420+', desc: 'Enseignants' },
                { icon: GraduationCap, label: '98%', desc: 'Satisfaction' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg bg-white/10 p-4 backdrop-blur">
                  <stat.icon className="h-8 w-8 text-accent" />
                  <div>
                    <p className="text-lg font-bold">{stat.label}</p>
                    <p className="text-sm text-white/70">{stat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex flex-1 items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="flex items-center justify-center gap-3 lg:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <span className="text-xl font-bold text-primary-foreground">E</span>
            </div>
            <h1 className="text-2xl font-bold text-primary">EduSphere</h1>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-2xl font-bold text-foreground">Connexion</h2>
            <p className="mt-2 text-muted-foreground">
              Accédez à votre espace de gestion scolaire
            </p>
          </div>

          {/* Quick Demo Access */}
          <Card className="border-accent/30 bg-accent/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-accent-foreground">
                🎯 Accès Démo Rapide
              </CardTitle>
              <CardDescription className="text-xs">
                Cliquez pour explorer avec un rôle
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {demoRoles.map((role) => {
                const Icon = roleIcons[role];
                return (
                  <Button
                    key={role}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickLogin(role)}
                    disabled={isLoading}
                    className={cn(
                      "flex flex-col h-auto py-3 gap-1 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all",
                      selectedRole === role && "border-primary bg-primary/10"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-[10px] leading-tight text-center">
                      {roleLabels[role].split(' ')[0]}
                    </span>
                  </Button>
                );
              })}
            </CardContent>
          </Card>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Ou connectez-vous
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@edusphere.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-muted-foreground">Se souvenir de moi</span>
              </label>
              <a href="#" className="text-primary hover:underline">
                Mot de passe oublié ?
              </a>
            </div>

            <Button 
              type="submit" 
              className="w-full h-11 bg-gradient-primary hover:opacity-90 transition-opacity"
              disabled={isLoading}
            >
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Besoin d&apos;aide ?{' '}
            <a href="#" className="text-primary hover:underline">
              Contacter le support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
