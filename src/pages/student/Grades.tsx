import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Award,
  TrendingUp,
  Minus,
  TrendingDown
} from 'lucide-react';

const grades = [
  { id: '1', subject: 'Mathématiques', grade: 15, max: 20, type: 'Devoir', date: '05/02/2025', coefficient: 4 },
  { id: '2', subject: 'Français', grade: 14, max: 20, type: 'Composition', date: '01/02/2025', coefficient: 4 },
  { id: '3', subject: 'Physique', grade: 16, max: 20, type: 'Devoir', date: '03/02/2025', coefficient: 3 },
  { id: '4', subject: 'Anglais', grade: 17, max: 20, type: 'Oral', date: '28/01/2025', coefficient: 2 },
  { id: '5', subject: 'Histoire', grade: 12, max: 20, type: 'Devoir', date: '25/01/2025', coefficient: 2 },
];

const getGradeColor = (grade: number) => {
  if (grade >= 14) return 'text-success';
  if (grade >= 10) return 'text-warning';
  return 'text-destructive';
};

const getTrendIcon = (grade: number) => {
  if (grade >= 14) return <TrendingUp className="h-4 w-4 text-success" />;
  if (grade >= 10) return <Minus className="h-4 w-4 text-warning" />;
  return <TrendingDown className="h-4 w-4 text-destructive" />;
};

export default function StudentGrades() {
  const average = grades.reduce((acc, g) => acc + (g.grade * g.coefficient), 0) / 
                  grades.reduce((acc, g) => acc + g.coefficient, 0);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Mes Notes</h1>
        <p className="text-sm text-muted-foreground">
          Moyenne générale: <span className="font-bold text-primary">{average.toFixed(1)}/20</span>
        </p>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Classement</p>
              <p className="text-2xl font-bold">5<sup>ème</sup>/35</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Award className="h-6 w-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3">
        {grades.map((grade) => (
          <Card key={grade.id} className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{grade.subject}</h3>
                  <p className="text-sm text-muted-foreground">{grade.type} • Coef: {grade.coefficient}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-2xl font-bold ${getGradeColor(grade.grade)}`}>
                    {grade.grade}
                  </span>
                  <span className="text-muted-foreground">/20</span>
                  {getTrendIcon(grade.grade)}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
