import { useAuth } from '@/contexts/AuthContext';
import { StatsCard, StatsGrid } from '@/components/dashboard/StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  GraduationCap,
  Award,
  FileText,
  Bell
} from 'lucide-react';

export default function ParentDashboard() {
  const { user } = useAuth();

  const children = [
    { 
      name: 'Oumar Fall', 
      class: 'Terminale S1', 
      average: 14.5,
      rank: 5,
      totalStudents: 35
    },
    { 
      name: 'Aïssatou Fall', 
      class: '3ème A', 
      average: 16.2,
      rank: 2,
      totalStudents: 40
    },
  ];

  const notifications = [
    { id: 1, message: 'Réunion parents-professeurs le 15 janvier', time: 'Il y a 2h' },
    { id: 2, message: 'Bulletin du 1er semestre disponible', time: 'Hier' },
    { id: 3, message: 'Échéance paiement scolarité', time: 'Il y a 3 jours' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Bienvenue, {user?.firstName} 👋
        </h1>
        <p className="text-muted-foreground">
          Suivez la scolarité de vos enfants
        </p>
      </div>

      <StatsGrid columns={3}>
        <StatsCard
          title="Enfants Inscrits"
          value={2}
          icon={GraduationCap}
          variant="primary"
        />
        <StatsCard
          title="Moyenne Famille"
          value="15.3/20"
          icon={Award}
          variant="success"
        />
        <StatsCard
          title="Notifications"
          value={3}
          icon={Bell}
          variant="accent"
        />
      </StatsGrid>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              Mes Enfants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {children.map((child, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg border hover:shadow-card-hover transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                        {child.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{child.name}</p>
                        <p className="text-sm text-muted-foreground">{child.class}</p>
                      </div>
                    </div>
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t">
                    <div>
                      <p className="text-xs text-muted-foreground">Moyenne</p>
                      <p className="text-lg font-bold text-success">{child.average}/20</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Classement</p>
                      <p className="text-lg font-bold">{child.rank}<sup>ème</sup>/{child.totalStudents}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className="flex items-start gap-3 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20">
                    <Bell className="h-4 w-4 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{notif.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
