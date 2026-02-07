import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Award,
  TrendingUp,
  ChevronDown
} from 'lucide-react';

const grades = [
  { childName: 'Oumar Fall', grades: [
    { subject: 'Mathématiques', grade: 15, max: 20, type: 'Devoir' },
    { subject: 'Français', grade: 14, max: 20, type: 'Composition' },
    { subject: 'Physique', grade: 16, max: 20, type: 'Devoir' },
  ]},
];

const children = [
  { id: '1', name: 'Oumar Fall' },
  { id: '2', name: 'Aïssatou Fall' },
];

const getGradeColor = (grade: number) => {
  if (grade >= 14) return 'text-success';
  if (grade >= 10) return 'text-warning';
  return 'text-destructive';
};

export default function ChildrenGrades() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Notes des Enfants</h1>
        <p className="text-sm text-muted-foreground">
          Suivez les résultats scolaires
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

      <Card className="shadow-sm">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">OF</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-semibold">Oumar Fall</p>
              <p className="text-sm text-muted-foreground">Terminale S1</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Moyenne</p>
              <p className="text-xl font-bold text-success">14.5/20</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3">
        {grades[0].grades.map((grade, index) => (
          <Card key={index} className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{grade.subject}</h3>
                  <p className="text-sm text-muted-foreground">{grade.type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-2xl font-bold ${getGradeColor(grade.grade)}`}>
                    {grade.grade}
                  </span>
                  <span className="text-muted-foreground">/20</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
