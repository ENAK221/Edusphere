import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  Award,
  Download,
  Upload,
  Calendar,
  TrendingUp
} from 'lucide-react';

interface GradeEntry {
  id: string;
  title: string;
  class: string;
  subject: string;
  date: string;
  average: number | null;
  status: string;
}

const gradeEntries: GradeEntry[] = [
  { id: '1', title: 'Devoir Chapitre 5', class: 'Terminale S1', subject: 'Mathématiques', date: '05/02/2025', average: 12.5, status: 'published' },
  { id: '2', title: 'Composition 1', class: 'Terminale S1', subject: 'Mathématiques', date: '01/02/2025', average: 11.8, status: 'published' },
  { id: '3', title: 'Devoir Maison', class: 'Terminale S2', subject: 'Mathématiques', date: '08/02/2025', average: null, status: 'draft' },
  { id: '4', title: 'Examen Rapide', class: '1ère S1', subject: 'Mathématiques', date: '10/02/2025', average: 14.2, status: 'published' },
  { id: '5', title: 'TP Noté', class: 'Terminale S1', subject: 'Mathématiques', date: '15/02/2025', average: null, status: 'draft' },
];

export default function Grades() {
  const columns: Column<GradeEntry>[] = [
    {
      key: 'title',
      label: 'Évaluation',
      sortable: true,
      render: (entry) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Award className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{entry.title}</p>
            <p className="text-xs text-muted-foreground">{entry.class}</p>
          </div>
        </div>
      )
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (entry) => (
        <span className="flex items-center gap-1 text-sm">
          <Calendar className="h-3 w-3" />
          {entry.date}
        </span>
      )
    },
    {
      key: 'average',
      label: 'Moyenne',
      sortable: true,
      render: (entry) => (
        <span className="flex items-center gap-1 font-medium">
          <TrendingUp className="h-3 w-3" />
          {entry.average ? `${entry.average}/20` : 'En cours'}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (entry) => (
        <Badge variant={entry.status === 'published' ? 'default' : 'outline'}>
          {entry.status === 'published' ? 'Publiée' : 'Brouillon'}
        </Badge>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'published', label: 'Publiée' },
        { value: 'draft', label: 'Brouillon' },
      ]
    },
    {
      key: 'class',
      label: 'Classe',
      options: [
        { value: 'Terminale S1', label: 'Terminale S1' },
        { value: 'Terminale S2', label: 'Terminale S2' },
        { value: '1ère S1', label: '1ère S1' },
      ]
    }
  ];

  const gridItem = (entry: GradeEntry) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Award className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{entry.title}</h3>
            <Badge variant={entry.status === 'published' ? 'default' : 'outline'}>
              {entry.status === 'published' ? 'Publiée' : 'Brouillon'}
            </Badge>
          </div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {entry.date}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <TrendingUp className="h-3 w-3" />
          Moyenne: {entry.average ? `${entry.average}/20` : 'En cours'}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          {entry.class} - {entry.subject}
        </span>
      </div>
      <div className="flex gap-2 pt-2">
        {entry.status === 'draft' ? (
          <Button variant="outline" size="sm" className="gap-1 flex-1">
            <Upload className="h-3 w-3" />
            Saisir Notes
          </Button>
        ) : (
          <Button variant="outline" size="sm" className="gap-1 flex-1">
            <Download className="h-3 w-3" />
            Exporter
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Notes</h1>
        <p className="text-muted-foreground">
          Saisissez et gérez les notes de vos élèves
        </p>
      </div>

      <DataList
        data={gradeEntries}
        columns={columns}
        searchKey="title"
        searchPlaceholder="Rechercher une évaluation..."
        filterOptions={filterOptions}
        defaultView="list"
        gridItem={gridItem}
        emptyMessage="Aucune évaluation trouvée"
        itemsPerPage={5}
      />
    </div>
  );
}
