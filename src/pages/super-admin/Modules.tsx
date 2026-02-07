import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import { 
  Puzzle, 
  Plus, 
  Check, 
  X,
  Edit,
  Trash2,
  FileText,
  DollarSign
} from 'lucide-react';

interface Module {
  id: string;
  name: string;
  description: string;
  price: string;
  enabled: boolean;
  category: string;
}

const availableModules: Module[] = [
  { id: '1', name: 'Gestion des Notes', description: 'Saisie et suivi des évaluations', price: 'Inclus', enabled: true, category: 'Académique' },
  { id: '2', name: 'Bulletins Automatiques', description: 'Génération PDF des bulletins', price: '5,000 CFA', enabled: true, category: 'Académique' },
  { id: '3', name: 'Messagerie Parents', description: 'Communication école-parents', price: 'Inclus', enabled: true, category: 'Communication' },
  { id: '4', name: 'Emploi du Temps', description: 'Planification des cours', price: '3,000 CFA', enabled: false, category: 'Académique' },
  { id: '5', name: 'Gestion Financière', description: 'Suivi des paiements', price: '10,000 CFA', enabled: false, category: 'Finance' },
  { id: '6', name: 'Absences', description: 'Suivi des présences', price: 'Inclus', enabled: true, category: 'Académique' },
  { id: '7', name: 'Bibliothèque', description: 'Gestion des emprunts', price: '2,000 CFA', enabled: false, category: 'Administration' },
  { id: '8', name: 'Transport', description: 'Suivi des bus scolaires', price: '5,000 CFA', enabled: false, category: 'Administration' },
  { id: '9', name: 'Rapports Analytics', description: 'Statistiques et rapports', price: '3,000 CFA', enabled: true, category: 'Administration' },
  { id: '10', name: 'Cantine', description: 'Gestion des repas', price: '2,500 CFA', enabled: false, category: 'Administration' },
];

export default function Modules() {
  const columns: Column<Module>[] = [
    { 
      key: 'name', 
      label: 'Module', 
      sortable: true,
      render: (module) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Puzzle className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{module.name}</p>
            <p className="text-xs text-muted-foreground">{module.description}</p>
          </div>
        </div>
      )
    },
    { 
      key: 'category', 
      label: 'Catégorie', 
      sortable: true,
      render: (module) => <span className="text-sm">{module.category}</span>
    },
    { 
      key: 'price', 
      label: 'Prix', 
      sortable: true,
      render: (module) => (
        <span className="flex items-center gap-1 font-medium">
          <DollarSign className="h-3 w-3" />
          {module.price}
        </span>
      )
    },
    { 
      key: 'enabled', 
      label: 'Statut', 
      render: (module) => (
        <Badge variant={module.enabled ? 'default' : 'secondary'}>
          {module.enabled ? (
            <span className="flex items-center gap-1"><Check className="h-3 w-3" /> Actif</span>
          ) : (
            <span className="flex items-center gap-1"><X className="h-3 w-3" /> Inactif</span>
          )}
        </Badge>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'category',
      label: 'Catégorie',
      options: [
        { value: 'Académique', label: 'Académique' },
        { value: 'Communication', label: 'Communication' },
        { value: 'Finance', label: 'Finance' },
        { value: 'Administration', label: 'Administration' },
      ]
    },
    {
      key: 'enabled',
      label: 'Statut',
      options: [
        { value: 'true', label: 'Actif' },
        { value: 'false', label: 'Inactif' },
      ]
    }
  ];

  const gridItem = (module: Module) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Puzzle className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{module.name}</h3>
            <p className="text-sm text-muted-foreground">{module.category}</p>
          </div>
        </div>
        <Badge variant={module.enabled ? 'default' : 'secondary'}>
          {module.enabled ? 'Actif' : 'Inactif'}
        </Badge>
      </div>
      <p className="text-sm text-muted-foreground">{module.description}</p>
      <div className="flex items-center justify-between pt-2">
        <span className="flex items-center gap-1 font-medium">
          <DollarSign className="h-4 w-4" />
          {module.price}
        </span>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon">
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-destructive">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Modules & Abonnements</h1>
          <p className="text-muted-foreground">
            Gérez les modules disponibles pour chaque école
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouveau Module
        </Button>
      </div>

      <DataList
        data={availableModules}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher un module..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucun module trouvé"
        itemsPerPage={6}
      />
    </div>
  );
}
