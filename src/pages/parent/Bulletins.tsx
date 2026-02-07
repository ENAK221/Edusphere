import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FileText, 
  Download,
  ChevronDown
} from 'lucide-react';

const children = [
  { id: '1', name: 'Oumar Fall' },
  { id: '2', name: 'Aïssatou Fall' },
];

const bulletins = [
  { id: '1', childName: 'Oumar Fall', semester: 'Semestre 1', average: 14.5, date: '05/02/2025' },
  { id: '2', childName: 'Oumar Fall', semester: 'Semestre 2', average: 13.8, date: '30/06/2024' },
];

export default function ChildrenBulletins() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Bulletins</h1>
        <p className="text-sm text-muted-foreground">
          Téléchargez les bulletins de vos enfants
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

      <div className="grid gap-3">
        {bulletins.map((bulletin) => (
          <Card key={bulletin.id} className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{bulletin.semester}</h3>
                    <p className="text-sm text-muted-foreground">{bulletin.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{bulletin.average}/20</p>
                  <Badge variant="outline">Disponible</Badge>
                </div>
              </div>
              <Button className="w-full mt-3 gap-2">
                <Download className="h-4 w-4" />
                Télécharger PDF
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
