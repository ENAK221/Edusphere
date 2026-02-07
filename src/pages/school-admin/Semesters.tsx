import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  Clock,
  Plus,
  Edit,
  Check,
  Calendar,
  TrendingUp
} from 'lucide-react';

interface Semester {
  id: string;
  name: string;
  academicYear: string;
  startDate: string;
  endDate: string;
  status: string;
  average: number | null;
}

const semesters: Semester[] = [
  { id: '1', name: 'Semestre 1', academicYear: '2024-2025', startDate: '01/10/2024', endDate: '28/02/2025', status: 'completed', average: 12.5 },
  { id: '2', name: 'Semestre 2', academicYear: '2024-2025', startDate: '01/03/2025', endDate: '30/06/2025', status: 'active', average: null },
  { id: '3', name: 'Semestre 1', academicYear: '2023-2024', startDate: '01/10/2023', endDate: '28/02/2024', status: 'completed', average: 11.8 },
  { id: '4', name: 'Semestre 2', academicYear: '2023-2024', startDate: '01/03/2024', endDate: '30/06/2024', status: 'completed', average: 12.2 },
];

export default function Semesters() {
  const columns: Column<Semester>[] = [
    {
      key: 'name',
      label: 'Semestre',
      sortable: true,
      render: (semester) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Clock className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{semester.name}</p>
            <p className="text-xs text-muted-foreground">{semester.academicYear}</p>
          </div>
        </div>
      )
    },
    {
      key: 'dates',
      label: 'Dates',
      render: (semester) => (
        <span className="flex items-center gap-1 text-sm">
          <Calendar className="h-3 w-3" />
          {semester.startDate} - {semester.endDate}
        </span>
      )
    },
    {
      key: 'average',
      label: 'Moyenne',
      sortable: true,
      render: (semester) => (
        <span className="flex items-center gap-1 font-medium">
          <TrendingUp className="h-3 w-3" />
          {semester.average ? `${semester.average}/20` : 'En cours'}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (semester) => (
        <Badge variant={semester.status === 'active' ? 'default' : 'secondary'}>
          {semester.status === 'active' ? 'En cours' : 'Terminé'}
        </Badge>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'active', label: 'En cours' },
        { value: 'completed', label: 'Terminé' },
      ]
    },
    {
      key: 'academicYear',
      label: 'Année',
      options: [
        { value: '2024-2025', label: '2024-2025' },
        { value: '2023-2024', label: '2023-2024' },
      ]
    }
  ];

  const gridItem = (semester: Semester) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Clock className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{semester.name}</h3>
            <p className="text-sm text-muted-foreground">{semester.academicYear}</p>
          </div>
        </div>
        <Badge variant={semester.status === 'active' ? 'default' : 'secondary'}>
          {semester.status === 'active' ? 'En cours' : 'Terminé'}
        </Badge>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {semester.startDate} - {semester.endDate}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <TrendingUp className="h-3 w-3" />
          Moyenne: {semester.average ? `${semester.average}/20` : 'En cours'}
        </span>
      </div>
      <div className="flex gap-2 pt-2">
        <Button variant="outline" size="sm" className="gap-1 flex-1">
          <Edit className="h-3 w-3" />
          Modifier
        </Button>
        {semester.status === 'completed' && (
          <Button variant="outline" size="sm" className="gap-1 flex-1">
            <Check className="h-3 w-3" />
            Clôturer
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Semestres</h1>
          <p className="text-muted-foreground">
            Gérez les semestres de l'année en cours
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouveau Semestre
        </Button>
      </div>

      <DataList
        data={semesters}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher un semestre..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucun semestre trouvé"
        itemsPerPage={4}
      />
    </div>
  );
}
