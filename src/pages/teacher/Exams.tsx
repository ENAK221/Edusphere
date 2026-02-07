import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  FileText,
  Plus,
  Calendar,
  Clock,
  FileEdit
} from 'lucide-react';

interface Exam {
  id: string;
  title: string;
  class: string;
  subject: string;
  date: string;
  duration: string;
  status: string;
}

const exams: Exam[] = [
  { id: '1', title: 'Composition 1 - Algèbre', class: 'Terminale S1', subject: 'Mathématiques', date: '20/02/2025', duration: '2h', status: 'scheduled' },
  { id: '2', title: 'Composition 1 - Géométrie', class: 'Terminale S2', subject: 'Mathématiques', date: '22/02/2025', duration: '2h', status: 'scheduled' },
  { id: '3', title: 'Composition 1', class: '1ère S1', subject: 'Mathématiques', date: '25/02/2025', duration: '1h30', status: 'draft' },
  { id: '4', title: 'Devoir Surveillé', class: 'Terminale S1', subject: 'Mathématiques', date: '01/03/2025', duration: '1h', status: 'scheduled' },
  { id: '5', title: 'Composition 2', class: '2nde A', subject: 'Mathématiques', date: '10/03/2025', duration: '2h', status: 'draft' },
];

export default function Exams() {
  const columns: Column<Exam>[] = [
    {
      key: 'title',
      label: 'Composition',
      sortable: true,
      render: (exam) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{exam.title}</p>
            <p className="text-xs text-muted-foreground">{exam.class}</p>
          </div>
        </div>
      )
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (exam) => (
        <span className="flex items-center gap-1 text-sm">
          <Calendar className="h-3 w-3" />
          {exam.date}
        </span>
      )
    },
    {
      key: 'duration',
      label: 'Durée',
      render: (exam) => (
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {exam.duration}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (exam) => (
        <Badge variant={exam.status === 'scheduled' ? 'default' : 'outline'}>
          {exam.status === 'scheduled' ? 'Programmée' : 'Brouillon'}
        </Badge>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'scheduled', label: 'Programmée' },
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
        { value: '2nde A', label: '2nde A' },
      ]
    }
  ];

  const gridItem = (exam: Exam) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{exam.title}</h3>
            <Badge variant={exam.status === 'scheduled' ? 'default' : 'outline'}>
              {exam.status === 'scheduled' ? 'Programmée' : 'Brouillon'}
            </Badge>
          </div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <FileEdit className="h-3 w-3" />
          {exam.class} - {exam.subject}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {exam.date}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Clock className="h-3 w-3" />
          Durée: {exam.duration}
        </span>
      </div>
      <Button variant="outline" size="sm" className="w-full gap-2">
        <FileEdit className="h-3 w-3" />
        Gérer la composition
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Compositions</h1>
          <p className="text-muted-foreground">
            Gérez vos compositions et examens
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvelle Composition
        </Button>
      </div>

      <DataList
        data={exams}
        columns={columns}
        searchKey="title"
        searchPlaceholder="Rechercher une composition..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucune composition trouvée"
        itemsPerPage={6}
      />
    </div>
  );
}
