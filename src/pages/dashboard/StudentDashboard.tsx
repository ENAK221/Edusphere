import { useAuth } from '@/contexts/AuthContext';
import { StatsCard, StatsGrid } from '@/components/dashboard/StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BookOpen,
  Award,
  ClipboardList,
  Calendar
} from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();

  const recentGrades = [
    { subject: 'Mathématiques', grade: 15, max: 20, type: 'Devoir' },
    { subject: 'Français', grade: 14, max: 20, type: 'Composition' },
    { subject: 'Physique', grade: 16, max: 20, type: 'Devoir' },
    { subject: 'Anglais', grade: 17, max: 20, type: 'Oral' },
  ];

  const upcomingAssignments = [
    { subject: 'Mathématiques', title: 'Exercices Chapitre 5', due: 'Lundi' },
    { subject: 'Français', title: 'Dissertation', due: 'Mercredi' },
    { subject: 'Histoire', title: 'Exposé', due: 'Vendredi' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Salut, {user?.firstName} 👋
        </h1>
        <p className="text-muted-foreground">
          Bienvenue dans ton espace élève
        </p>
      </div>

      <StatsGrid columns={4}>
        <StatsCard
          title="Moyenne Générale"
          value="14.5/20"
          icon={Award}
          variant="primary"
        />
        <StatsCard
          title="Classement"
          value="5ème/35"
          icon={Award}
          variant="success"
        />
        <StatsCard
          title="Devoirs à faire"
          value={3}
          icon={ClipboardList}
          variant="default"
        />
        <StatsCard
          title="Matières"
          value={8}
          icon={BookOpen}
          variant="default"
        />
      </StatsGrid>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Award className="h-5 w-5" />
              Notes Récentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentGrades.map((grade, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 rounded-lg border"
                >
                  <div>
                    <p className="font-medium">{grade.subject}</p>
                    <p className="text-xs text-muted-foreground">{grade.type}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-bold ${grade.grade >= 14 ? 'text-success' : grade.grade >= 10 ? 'text-warning' : 'text-destructive'}`}>
                      {grade.grade}
                    </span>
                    <span className="text-muted-foreground">/{grade.max}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Devoirs à Venir
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingAssignments.map((assignment, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div>
                    <p className="font-medium">{assignment.title}</p>
                    <p className="text-xs text-muted-foreground">{assignment.subject}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-xs font-medium">
                    {assignment.due}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
