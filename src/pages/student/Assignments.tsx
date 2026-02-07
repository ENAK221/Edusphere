import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ClipboardList, 
  Calendar,
  Clock,
  CheckCircle
} from 'lucide-react';

const assignments = [
  { id: '1', title: 'Exercices Chapitre 5', subject: 'Mathématiques', dueDate: '10/02/2025', status: 'pending' },
  { id: '2', title: 'Dissertation', subject: 'Français', dueDate: '12/02/2025', status: 'pending' },
  { id: '3', title: 'Exposé', subject: 'Histoire', dueDate: '15/02/2025', status: 'pending' },
];

export default function StudentAssignments() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Mes Devoirs</h1>
        <p className="text-sm text-muted-foreground">
          Vos devoirs à faire
        </p>
      </div>

      <div className="grid gap-3">
        {assignments.map((assignment) => (
          <Card key={assignment.id} className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <ClipboardList className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{assignment.title}</h3>
                    <p className="text-sm text-muted-foreground">{assignment.subject}</p>
                    <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>À rendre: {assignment.dueDate}</span>
                    </div>
                  </div>
                </div>
                <Badge variant="outline" className="shrink-0">
                  {assignment.status === 'pending' ? 'À faire' : 'Terminé'}
                </Badge>
              </div>
              <Button size="sm" className="w-full mt-3">
                <CheckCircle className="h-4 w-4 mr-2" />
                Marquer comme fait
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
