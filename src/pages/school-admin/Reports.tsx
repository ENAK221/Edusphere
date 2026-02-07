import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  FileText,
  Download,
  Calendar,
  FileBarChart
} from 'lucide-react';

interface Report {
  id: string;
  name: string;
  type: string;
  date: string;
  status: string;
}

const reports: Report[] = [
  { id: '1', name: 'Rapport Trimestriel - T1', type: 'Académique', date: '15/01/2025', status: 'completed' },
  { id: '2', name: 'Statistiques Élèves', type: 'Statistiques', date: '10/01/2025', status: 'completed' },
  { id: '3', name: 'Bulletins S1', type: 'Bulletins', date: '05/01/2025', status: 'completed' },
  { id: '4', name: 'Rapport Présence', type: 'Présence', date: '01/01/2025', status: 'pending' },
  { id: '5', name: 'Rapport Financier', type: 'Financier', date: '20/12/2024', status: 'completed' },
  { id: '6', name: 'Analyse Résultats', type: 'Statistiques', date: '15/12/2024', status: 'completed' },
];

export default function SchoolReports() {
  const columns: Column<Report>[] = [
    {
      key: 'name',
      label: 'Rapport',
      sortable: true,
      render: (report) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <FileBarChart className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{report.name}</p>
            <p className="text-xs text-muted-foreground">{report.type}</p>
          </div>
        </div>
      )
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (report) => (
        <span className="flex items-center gap-1 text-sm">
          <Calendar className="h-3 w-3" />
          {report.date}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (report) => (
        <Badge variant={report.status === 'completed' ? 'secondary' : 'outline'}>
          {report.status === 'completed' ? 'Terminé' : 'En attente'}
        </Badge>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'completed', label: 'Terminé' },
        { value: 'pending', label: 'En attente' },
      ]
    },
    {
      key: 'type',
      label: 'Type',
      options: [
        { value: 'Académique', label: 'Académique' },
        { value: 'Statistiques', label: 'Statistiques' },
        { value: 'Bulletins', label: 'Bulletins' },
        { value: 'Présence', label: 'Présence' },
        { value: 'Financier', label: 'Financier' },
      ]
    }
  ];

  const gridItem = (report: Report) => (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
          <FileBarChart className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{report.name}</h3>
          <Badge variant={report.status === 'completed' ? 'secondary' : 'outline'}>
            {report.status === 'completed' ? 'Terminé' : 'En attente'}
          </Badge>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {report.date}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <FileText className="h-3 w-3" />
          {report.type}
        </span>
      </div>
      <Button variant="outline" size="sm" className="w-full gap-2">
        <Download className="h-3 w-3" />
        Télécharger
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Rapports</h1>
          <p className="text-muted-foreground">
            Générez et téléchargez des rapports
          </p>
        </div>
        <Button className="gap-2">
          <FileText className="h-4 w-4" />
          Nouveau Rapport
        </Button>
      </div>

      <DataList
        data={reports}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher un rapport..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucun rapport trouvé"
        itemsPerPage={6}
      />
    </div>
  );
}
