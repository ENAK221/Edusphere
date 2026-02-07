import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Users,
  Award,
  FileText,
  ChevronRight
} from 'lucide-react';

const children = [
  { id: '1', name: 'Oumar Fall', class: 'Terminale S1', average: 14.5, rank: 5, totalStudents: 35 },
  { id: '2', name: 'Aïssatou Fall', class: '3ème A', average: 16.2, rank: 2, totalStudents: 40 },
];

export default function Children() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Mes Enfants</h1>
        <p className="text-sm text-muted-foreground">
          Suivez la scolarité de vos enfants
        </p>
      </div>

      <div className="grid gap-3">
        {children.map((child) => (
          <Card key={child.id} className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {child.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{child.name}</h3>
                    <p className="text-sm text-muted-foreground">{child.class}</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t">
                <div>
                  <p className="text-xs text-muted-foreground">Moyenne</p>
                  <p className="text-lg font-bold text-success">{child.average}/20</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Classement</p>
                  <p className="text-lg font-bold">{child.rank}<sup>ème</sup>/{child.totalStudents}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1 gap-1">
                  <Award className="h-4 w-4" />
                  Notes
                </Button>
                <Button variant="outline" size="sm" className="flex-1 gap-1">
                  <FileText className="h-4 w-4" />
                  Bulletin
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
