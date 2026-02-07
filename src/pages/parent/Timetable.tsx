import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  CalendarDays,
  Clock,
  ChevronDown
} from 'lucide-react';

const children = [
  { id: '1', name: 'Oumar Fall' },
  { id: '2', name: 'Aïssatou Fall' },
];

const schedule = [
  { day: 'Lundi', periods: [
    { time: '08:00 - 09:00', subject: 'Mathématiques' },
    { time: '09:00 - 10:00', subject: 'Français' },
    { time: '10:00 - 11:00', subject: 'Physique' },
  ]},
  { day: 'Mardi', periods: [
    { time: '08:00 - 09:00', subject: 'Histoire' },
    { time: '09:00 - 10:00', subject: 'Mathématiques' },
  ]},
];

export default function ChildrenTimetable() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Emploi du Temps</h1>
        <p className="text-sm text-muted-foreground">
          Consultez les emplois du temps de vos enfants
        </p>
      </div>

      <Select defaultValue="1">
        <SelectTrigger className="bg-secondary border-0">
          <SelectValue placeholder="Choisir un enfant" />
        </SelectTrigger>
        <SelectContent>
          {children.map((child) => (
            <SelectItem key={child.id} value={child.id}>{child.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>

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
                    <Badge variant="outline">{period.time}</Badge>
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
