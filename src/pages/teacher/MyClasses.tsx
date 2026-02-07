import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  School,
  Users,
  BookOpen,
  ArrowRight,
  TrendingUp
} from 'lucide-react';

interface MyClass {
  id: string;
  name: string;
  subject: string;
  students: number;
  average: number;
}

const myClasses: MyClass[] = [
  { id: '1', name: 'Terminale S1', subject: 'Mathématiques', students: 35, average: 12.5 },
  { id: '2', name: 'Terminale S2', subject: 'Mathématiques', students: 32, average: 13.2 },
  { id: '3', name: '1ère S1', subject: 'Mathématiques', students: 38, average: 11.8 },
  { id: '4', name: '2nde A', subject: 'Mathématiques', students: 40, average: 14.1 },
];

export default function MyClasses() {
  const columns: Column<MyClass>[] = [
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
            <Badge variant="outline" className="text-xs">{cls.subject}</Badge>
          </div>
        </div>
      )
    },
    {
      key: 'students',
      label: 'Élèves',
      sortable: true,
      render: (cls) => (
        <span className="flex items-center gap-1">
          <Users className="h-3 w-3" />
          {cls.students}
        </span>
      )
    },
    {
      key: 'average',
      label: 'Moyenne',
      sortable: true,
      render: (cls) => (
        <span className="flex items-center gap-1 font-medium">
          <TrendingUp className="h-3 w-3" />
          {cls.average}/20
        </span>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'subject',
      label: 'Matière',
      options: [
        { value: 'Mathématiques', label: 'Mathématiques' },
        { value: 'Français', label: 'Français' },
        { value: 'Physique', label: 'Physique' },
      ]
    }
  ];

  const gridItem = (cls: MyClass) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <School className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{cls.name}</h3>
            <Badge variant="outline">{cls.subject}</Badge>
          </div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-3 w-3" />
          {cls.students} élèves
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <TrendingUp className="h-3 w-3" />
          Moyenne: {cls.average}/20
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          Année 2024-2025
        </span>
      </div>
      <Button variant="outline" className="w-full gap-2">
        Voir les détails
        <ArrowRight className="h-3 w-3" />
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mes Classes</h1>
        <p className="text-muted-foreground">
          Gérez vos classes et suivez les performances
        </p>
      </div>

      <DataList
        data={myClasses}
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
