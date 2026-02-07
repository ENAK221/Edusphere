import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  ClipboardList,
  Plus,
  Calendar,
  CheckCircle,
  Clock,
  FileText
} from 'lucide-react';

interface Assignment {
  id: string;
  title: string;
  class: string;
  subject: string;
  dueDate: string;
  status: string;
  submissions: number;
}

const assignments: Assignment[] = [
  { id: '1', title: 'Exercices Chapitre 5', class: 'Terminale S1', subject: 'Mathématiques', dueDate: '10/02/2025', status: 'active', submissions: 20 },
  { id: '2', title: 'Problèmes Corrigés', class: 'Terminale S2', subject: 'Mathématiques', dueDate: '12/02/2025', status: 'draft', submissions: 0 },
  { id: '3', title: 'Devoir Maison', class: '1ère S1', subject: 'Mathématiques', dueDate: '15/02/2025', status: 'active', submissions: 15 },
  { id: '4', title: 'Examen de Passage', class: 'Terminale S1', subject: 'Mathématiques', dueDate: '20/02/2025', status: 'active', submissions: 28 },
  { id: '5', title: 'TP Géométrie', class: '1ère S1', subject: 'Mathématiques', dueDate: '25/02/2025', status: 'draft', submissions: 0 },
];

export default function Assignments() {
  const columns: Column<Assignment>[] = [
    {
      key: 'title',
      label: 'Devoir',
      sortable: true,
      render: (assignment) => (
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            assignment.status === 'active' ? 'bg-primary/10' : 'bg-muted'
          }`}>
            <ClipboardList className={`h-5 w-5 ${assignment.status === 'active' ? 'text-primary' : 'text-muted-foreground'}`} />
          </div>
          <div>
            <p className="font-medium">{assignment.title}</p>
            <p className="text-xs text-muted-foreground">{assignment.class}</p>
          </div>
        </div>
      )
    },
    {
      key: 'dueDate',
      label: 'Échéance',
      sortable: true,
      render: (assignment) => (
        <span className="flex items-center gap-1 text-sm">
          <Calendar className="h-3 w-3" />
          {assignment.dueDate}
        </span>
      )
    },
    {
      key: 'submissions',
      label: 'Rendus',
      sortable: true,
      render: (assignment) => (
        <span className="flex items-center gap-1">
          <CheckCircle className="h-3 w-3" />
          {assignment.submissions}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (assignment) => (
        <Badge variant={assignment.status === 'active' ? 'default' : 'outline'}>
          {assignment.status === 'active' ? 'Actif' : 'Brouillon'}
        </Badge>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'active', label: 'Actif' },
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

  const gridItem = (assignment: Assignment) => (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${
          assignment.status === 'active' ? 'bg-primary/10' : 'bg-muted'
        }`}>
          <ClipboardList className={`h-6 w-6 ${assignment.status === 'active' ? 'text-primary' : 'text-muted-foreground'}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{assignment.title}</h3>
          <Badge variant={assignment.status === 'active' ? 'default' : 'outline'}>
            {assignment.status === 'active' ? 'Actif' : 'Brouillon'}
          </Badge>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <FileText className="h-3 w-3" />
          {assignment.class} - {assignment.subject}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          Échéance: {assignment.dueDate}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <CheckCircle className="h-3 w-3" />
          {assignment.submissions} rendus sur {assignment.submissions}
        </span>
      </div>
      <Button variant="outline" size="sm" className="w-full gap-2">
        <Clock className="h-3 w-3" />
        Gérer
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Devoirs</h1>
          <p className="text-muted-foreground">
            Gérez vos devoirs et exercices
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouveau Devoir
        </Button>
      </div>

      <DataList
        data={assignments}
        columns={columns}
        searchKey="title"
        searchPlaceholder="Rechercher un devoir..."
        filterOptions={filterOptions}
        defaultView="list"
        gridItem={gridItem}
        emptyMessage="Aucun devoir trouvé"
        itemsPerPage={5}
      />
    </div>
  );
}
