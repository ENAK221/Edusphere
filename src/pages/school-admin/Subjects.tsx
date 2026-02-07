import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Clock,
  Calculator
} from 'lucide-react';

interface Subject {
  id: string;
  name: string;
  code: string;
  teachers: number;
  hours: number;
  coefficient: number;
}

const subjects: Subject[] = [
  { id: '1', name: 'Mathématiques', code: 'MAT', teachers: 5, hours: 6, coefficient: 4 },
  { id: '2', name: 'Français', code: 'FRA', teachers: 4, hours: 5, coefficient: 4 },
  { id: '3', name: 'Physique', code: 'PHY', teachers: 3, hours: 4, coefficient: 3 },
  { id: '4', name: 'Anglais', code: 'ANG', teachers: 3, hours: 3, coefficient: 2 },
  { id: '5', name: 'Histoire-Géo', code: 'HG', teachers: 2, hours: 3, coefficient: 2 },
  { id: '6', name: 'Philosophie', code: 'PHI', teachers: 2, hours: 2, coefficient: 2 },
  { id: '7', name: 'SVT', code: 'SVT', teachers: 2, hours: 3, coefficient: 2 },
  { id: '8', name: 'EPS', code: 'EPS', teachers: 2, hours: 2, coefficient: 1 },
];

export default function Subjects() {
  const columns: Column<Subject>[] = [
    {
      key: 'name',
      label: 'Matière',
      sortable: true,
      render: (subject) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{subject.name}</p>
            <Badge variant="outline" className="text-xs">{subject.code}</Badge>
          </div>
        </div>
      )
    },
    {
      key: 'teachers',
      label: 'Enseignants',
      sortable: true,
      render: (subject) => <span>{subject.teachers}</span>
    },
    {
      key: 'hours',
      label: 'Heures',
      sortable: true,
      render: (subject) => (
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {subject.hours}h
        </span>
      )
    },
    {
      key: 'coefficient',
      label: 'Coefficient',
      sortable: true,
      render: (subject) => (
        <span className="flex items-center gap-1 font-medium">
          <Calculator className="h-3 w-3" />
          {subject.coefficient}
        </span>
      )
    },
  ];

  const filterOptions = [];

  const gridItem = (subject: Subject) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{subject.name}</h3>
            <Badge variant="outline">{subject.code}</Badge>
          </div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          {subject.teachers} enseignants
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Clock className="h-3 w-3" />
          {subject.hours}h / semaine
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calculator className="h-3 w-3" />
          Coefficient: {subject.coefficient}
        </span>
      </div>
      <div className="flex gap-2 pt-2">
        <Button variant="outline" size="sm" className="gap-1 flex-1">
          <Edit className="h-3 w-3" />
          Modifier
        </Button>
        <Button variant="ghost" size="sm" className="text-destructive">
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Matières</h1>
          <p className="text-muted-foreground">
            Gérez les matières enseignées
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvelle Matière
        </Button>
      </div>

      <DataList
        data={subjects}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher une matière..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucune matière trouvée"
        itemsPerPage={6}
      />
    </div>
  );
}
