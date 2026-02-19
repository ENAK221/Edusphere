import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Calendar,
  Plus,
  Edit,
  Trash2,
  Check,
  Users,
  Lock,
  Unlock
} from 'lucide-react';

interface AcademicYear {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'draft';
  startDate: string;
  endDate: string;
  students: number;
}

const initialAcademicYears: AcademicYear[] = [
  { id: '1', name: '2024-2025', status: 'active', startDate: '01/10/2024', endDate: '30/06/2025', students: 1250 },
  { id: '2', name: '2023-2024', status: 'completed', startDate: '01/10/2023', endDate: '30/06/2024', students: 1180 },
  { id: '3', name: '2025-2026', status: 'draft', startDate: '01/10/2025', endDate: '30/06/2026', students: 0 },
  { id: '4', name: '2022-2023', status: 'completed', startDate: '01/10/2022', endDate: '30/06/2023', students: 1100 },
];

export default function AcademicYears() {
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>(initialAcademicYears);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<AcademicYear | null>(null);
  const [yearToDelete, setYearToDelete] = useState<AcademicYear | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
  });

  const handleAddYear = () => {
    const newYear: AcademicYear = {
      id: Date.now().toString(),
      name: formData.name,
      status: 'draft',
      startDate: formData.startDate,
      endDate: formData.endDate,
      students: 0,
    };
    setAcademicYears([...academicYears, newYear]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditYear = () => {
    if (!selectedYear) return;
    const updatedYears = academicYears.map(y => 
      y.id === selectedYear.id 
        ? {
            ...y,
            name: formData.name,
            startDate: formData.startDate,
            endDate: formData.endDate,
          }
        : y
    );
    setAcademicYears(updatedYears);
    setIsEditDialogOpen(false);
    setSelectedYear(null);
    resetForm();
  };

  const handleDeleteYear = () => {
    if (!yearToDelete) return;
    setAcademicYears(academicYears.filter(y => y.id !== yearToDelete.id));
    setYearToDelete(null);
  };

  const handleActivateYear = (year: AcademicYear) => {
    // Deactivate all other years
    const updatedYears = academicYears.map(y => ({
      ...y,
      status: y.id === year.id ? 'active' as const : (y.status === 'active' ? 'draft' as const : y.status)
    }));
    setAcademicYears(updatedYears);
  };

  const handleDeactivateYear = (year: AcademicYear) => {
    const updatedYears = academicYears.map(y => 
      y.id === year.id ? { ...y, status: 'draft' as const } : y
    );
    setAcademicYears(updatedYears);
  };

  const openEditDialog = (year: AcademicYear) => {
    setSelectedYear(year);
    setFormData({
      name: year.name,
      startDate: year.startDate,
      endDate: year.endDate,
    });
    setIsEditDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      startDate: '',
      endDate: '',
    });
  };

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
          <Button variant="default" size="sm" className="gap-1 flex-1" onClick={() => handleActivateYear(year)}>
            <Check className="h-3 w-3" />
            Activer
          </Button>
        )}
        {year.status === 'active' && (
          <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => handleDeactivateYear(year)}>
            <Lock className="h-3 w-3" />
            Désactiver
          </Button>
        )}
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openEditDialog(year)}>
          <Edit className="h-3 w-3" />
          Modifier
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setYearToDelete(year)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer l'année académique</AlertDialogTitle>
              <AlertDialogDescription>
                Êtes-vous sûr de vouloir supprimer l'année {year.name} ? Cette action est irréversible.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteYear} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Supprimer
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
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
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="h-4 w-4" />
              Nouvelle Année
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Créer une nouvelle année académique</DialogTitle>
              <DialogDescription>
                Définissez les dates de l'année scolaire
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom de l'année</Label>
                <Input 
                  id="name" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Ex: 2025-2026"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Date de début</Label>
                  <Input 
                    id="startDate" 
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    placeholder="01/10/2025"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">Date de fin</Label>
                  <Input 
                    id="endDate" 
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    placeholder="30/06/2026"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleAddYear} disabled={!formData.name || !formData.startDate || !formData.endDate}>
                Créer l'année
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Modifier l'année académique</DialogTitle>
              <DialogDescription>
                Modifiez les dates de l'année scolaire
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="editName">Nom de l'année</Label>
                <Input 
                  id="editName" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editStartDate">Date de début</Label>
                  <Input 
                    id="editStartDate" 
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editEndDate">Date de fin</Label>
                  <Input 
                    id="editEndDate" 
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleEditYear} disabled={!formData.name || !formData.startDate || !formData.endDate}>
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <DataList
        data={academicYears}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher une année..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucune année trouvée"
        itemsPerPage={5}
      />
    </div>
  );
}

