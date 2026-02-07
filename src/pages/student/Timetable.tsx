import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  CalendarDays,
  Clock
} from 'lucide-react';

const schedule = [
  { day: 'Lundi', periods: [
    { time: '08:00 - 09:00', subject: 'Mathématiques', room: 'Salle 101' },
    { time: '09:00 - 10:00', subject: 'Français', room: 'Salle 102' },
    { time: '10:00 - 11:00', subject: 'Physique', room: 'Salle 103' },
    { time: '11:00 - 12:00', subject: 'Anglais', room: 'Salle 104' },
  ]},
  { day: 'Mardi', periods: [
    { time: '08:00 - 09:00', subject: 'Histoire', room: 'Salle 101' },
    { time: '09:00 - 10:00', subject: 'Mathématiques', room: 'Salle 102' },
    { time: '10:00 - 11:00', subject: 'Géographie', room: 'Salle 103' },
  ]},
  { day: 'Mercredi', periods: [
    { time: '08:00 - 09:00', subject: 'Français', room: 'Salle 101' },
    { time: '09:00 - 10:00', subject: 'Anglais', room: 'Salle 102' },
    { time: '10:00 - 11:00', subject: 'Mathématiques', room: 'Salle 103' },
  ]},
];

export default function StudentTimetable() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Emploi du Temps</h1>
        <p className="text-sm text-muted-foreground">
          Votre emploi du temps de la semaine
        </p>
      </div>

      <div className="space-y-4">
        {schedule.map((day) => (
          <Card key={day.day} className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                {day.day}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {day.periods.map((period, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{period.subject}</span>
                    </div>
                    <Badge variant="outline">{period.room}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
