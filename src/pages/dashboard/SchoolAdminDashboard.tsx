import { useAuth } from '@/contexts/AuthContext';
import { StatsCard, StatsGrid } from '@/components/dashboard/StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  GraduationCap, 
  Users, 
  BookOpen,
  Calendar,
  FileText,
  TrendingUp
} from 'lucide-react';

export default function SchoolAdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Bienvenue, {user?.firstName} 👋
        </h1>
        <p className="text-muted-foreground">
          Tableau de bord - {user?.schoolName}
        </p>
      </div>

      <StatsGrid columns={4}>
        <StatsCard
          title="Total Élèves"
          value={1250}
          icon={GraduationCap}
          variant="primary"
        />
        <StatsCard
          title="Enseignants"
          value={85}
          icon={Users}
          variant="default"
        />
        <StatsCard
          title="Classes"
          value={42}
          icon={BookOpen}
          variant="default"
        />
        <StatsCard
          title="Moyenne Générale"
          value="13.5/20"
          icon={TrendingUp}
          variant="success"
        />
      </StatsGrid>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Année Scolaire
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 rounded-lg bg-primary/5">
                <div>
                  <p className="font-semibold">2024-2025</p>
                  <p className="text-sm text-muted-foreground">Année en cours</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-success/20 text-success text-sm font-medium">
                  Active
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border">
                  <p className="text-sm text-muted-foreground">Semestre 1</p>
                  <p className="font-medium">Oct - Fév</p>
                </div>
                <div className="p-4 rounded-lg border">
                  <p className="text-sm text-muted-foreground">Semestre 2</p>
                  <p className="font-medium">Mars - Juin</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Actions Rapides
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Nouvel Élève', icon: GraduationCap },
                { label: 'Nouvelle Classe', icon: BookOpen },
                { label: 'Ajouter Enseignant', icon: Users },
                { label: 'Générer Bulletins', icon: FileText },
              ].map((action, i) => (
                <button
                  key={i}
                  className="flex flex-col items-center gap-2 p-4 rounded-lg border hover:bg-primary/5 hover:border-primary transition-colors"
                >
                  <action.icon className="h-6 w-6 text-primary" />
                  <span className="text-sm font-medium">{action.label}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
