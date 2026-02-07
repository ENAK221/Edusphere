import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  Calendar,
  Plus,
  Edit,
  Trash2,
  Check,
  Users
} from 'lucide-react';

interface AcademicYear {
  id: string;
  name: string;
  status: string;
  startDate: string;
  endDate: string;
  students: number;
}

const academicYears: AcademicYear[] = [
  { id: '1', name: '2024-2025', status: 'active', startDate: '01/10/2024', endDate: '30/06/2025', students: 1250 },
  { id: '2', name: '2023-2024', status: 'completed', startDate: '01/10/2023', endDate: '30/06/2024', students: 1180 },
  { id: '3', name: '2025-2026', status: 'draft', startDate: '01/10/2025', endDate: '30/06/2026', students: 0 },
  { id: '4', name: '2022-2023', status: 'completed', startDate: '01/10/2022', endDate: '30/06/2023', students: 1100 },
];

export default function AcademicYears() {
  const columns: Column<AcademicYear>[] = [
    {
      key: 'name',
      label: 'Année',
      sortable: true,
      render: (year) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Calendar className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{year.name}</p>
            <p className="text-xs text-muted-foreground">{year.startDate} - {year.endDate}</p>
          </div>
        </div>
      )
    },
    {
      key: 'students',
      label: 'Élèves',
      sortable: true,
      render: (year) => (
        <span className="flex items-center gap-1">
          <Users className="h-3 w-3" />
          {year.students.toLocaleString()}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (year) => (
        <Badge variant={year.status === 'active' ? 'default' : year.status === 'completed' ? 'secondary' : 'outline'}>
          {year.status === 'active' ? 'Active' : year.status === 'completed' ? 'Terminée' : 'Brouillon'}
        </Badge>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'active', label: 'Active' },
        { value: 'completed', label: 'Terminée' },
        { value: 'draft', label: 'Brouillon' },
      ]
    }
  ];

  const gridItem = (year: AcademicYear) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Calendar className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{year.name}</h3>
            <Badge variant={year.status === 'active' ? 'default' : year.status === 'completed' ? 'secondary' : 'outline'}>
              {year.status === 'active' ? 'Active' : year.status === 'completed' ? 'Terminée' : 'Brouillon'}
            </Badge>
          </div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {year.startDate} - {year.endDate}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-3 w-3" />
          {year.students.toLocaleString()} élèves
        </span>
      </div>
      <div className="flex gap-2 pt-2">
        {year.status === 'draft' && (
          <Button variant="outline" size="sm" className="gap-1 flex-1">
            <Check className="h-3 w-3" />
            Activer
          </Button>
        )}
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
          <h1 className="text-2xl font-bold tracking-tight">Années Scolaires</h1>
          <p className="text-muted-foreground">
            Gérez les années académiques de l'école
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvelle Année
        </Button>
      </div>

      <DataList
        data={academicYears}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher une année..."
        filterOptions={filterOptions}
        defaultView="list"
        gridItem={gridItem}
        emptyMessage="Aucune année trouvée"
        itemsPerPage={5}
      />
    </div>
  );
}
