import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Download,
  CheckCircle
} from 'lucide-react';

const bulletins = [
  { id: '1', semester: 'Semestre 1', academicYear: '2024-2025', average: 14.5, status: 'available', date: '05/02/2025' },
  { id: '2', semester: 'Semestre 2', academicYear: '2023-2024', average: 13.8, status: 'archived', date: '30/06/2024' },
];

export default function StudentBulletins() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Mes Bulletins</h1>
        <p className="text-sm text-muted-foreground">
          Téléchargez vos bulletins de notes
        </p>
      </div>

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
                    <p className="text-sm text-muted-foreground">{bulletin.academicYear}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-lg font-bold">{bulletin.average}/20</p>
                    <Badge variant={bulletin.status === 'available' ? 'default' : 'secondary'}>
                      {bulletin.status === 'available' ? 'Disponible' : 'Archivé'}
                    </Badge>
                  </div>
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
