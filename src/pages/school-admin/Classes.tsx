import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  School,
  Plus,
  Users,
  BookOpen,
  Edit,
  Trash2
} from 'lucide-react';

interface Class {
  id: string;
  name: string;
  level: string;
  students: number;
  teacher: string;
  capacity: number;
}

const classes: Class[] = [
  { id: '1', name: 'Terminale S1', level: 'Terminale', students: 35, teacher: 'M. Diop', capacity: 40 },
  { id: '2', name: 'Terminale S2', level: 'Terminale', students: 32, teacher: 'Mme Ba', capacity: 40 },
  { id: '3', name: '1ère S1', level: 'Première', students: 38, teacher: 'M. Ndiaye', capacity: 40 },
  { id: '4', name: '2nde A', level: 'Seconde', students: 40, teacher: 'Mme Sow', capacity: 40 },
  { id: '5', name: '3ème A', level: 'Troisième', students: 36, teacher: 'M. Fall', capacity: 40 },
  { id: '6', name: '4ème B', level: 'Quatrième', students: 39, teacher: 'Mme Diop', capacity: 40 },
];

export default function Classes() {
  const columns: Column<Class>[] = [
    {
      key: 'name',
      label: 'Classe',
      sortable: true,
      render: (cls) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <School className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{cls.name}</p>
            <p className="text-xs text-muted-foreground">Capacité: {cls.capacity}</p>
          </div>
        </div>
      )
    },
    {
      key: 'level',
      label: 'Niveau',
      sortable: true,
      render: (cls) => <Badge variant="outline">{cls.level}</Badge>
    },
    {
      key: 'students',
      label: 'Élèves',
      sortable: true,
      render: (cls) => (
        <span className="flex items-center gap-1">
          <Users className="h-3 w-3" />
          {cls.students}/{cls.capacity}
        </span>
      )
    },
    {
      key: 'teacher',
      label: 'Professeur Principal',
      render: (cls) => (
        <span className="flex items-center gap-1">
          <BookOpen className="h-3 w-3" />
          {cls.teacher}
        </span>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'level',
      label: 'Niveau',
      options: [
        { value: 'Terminale', label: 'Terminale' },
        { value: 'Première', label: 'Première' },
        { value: 'Seconde', label: 'Seconde' },
        { value: 'Troisième', label: 'Troisième' },
        { value: 'Quatrième', label: 'Quatrième' },
        { value: 'Cinquième', label: 'Cinquième' },
        { value: 'Sixième', label: 'Sixième' },
      ]
    }
  ];

  const gridItem = (cls: Class) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <School className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{cls.name}</h3>
            <Badge variant="outline">{cls.level}</Badge>
          </div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-3 w-3" />
          {cls.students} élèves inscrits sur {cls.capacity}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          Prof. Principal: {cls.teacher}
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
          <h1 className="text-2xl font-bold tracking-tight">Classes</h1>
          <p className="text-muted-foreground">
            Gérez les classes de l'école
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvelle Classe
        </Button>
      </div>

      <DataList
        data={classes}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher une classe..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucune classe trouvée"
        itemsPerPage={6}
      />
    </div>
  );
}
