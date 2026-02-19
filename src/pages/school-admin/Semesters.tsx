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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Clock,
  Plus,
  Edit,
  Trash2,
  Check,
  Calendar,
  TrendingUp,
  Lock,
  Unlock
} from 'lucide-react';

interface Semester {
  id: string;
  name: string;
  academicYear: string;
  academicYearId: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'locked';
  average: number | null;
}

const initialSemesters: Semester[] = [
  { id: '1', name: 'Semestre 1', academicYear: '2024-2025', academicYearId: '1', startDate: '01/10/2024', endDate: '28/02/2025', status: 'completed', average: 12.5 },
  { id: '2', name: 'Semestre 2', academicYear: '2024-2025', academicYearId: '1', startDate: '01/03/2025', endDate: '30/06/2025', status: 'active', average: null },
  { id: '3', name: 'Semestre 1', academicYear: '2023-2024', academicYearId: '2', startDate: '01/10/2023', endDate: '28/02/2024', status: 'completed', average: 11.8 },
  { id: '4', name: 'Semestre 2', academicYear: '2023-2024', academicYearId: '2', startDate: '01/03/2024', endDate: '30/06/2024', status: 'completed', average: 12.2 },
];

const academicYears = [
  { id: '1', name: '2024-2025' },
  { id: '2', name: '2023-2024' },
  { id: '3', name: '2025-2026' },
];

export default function Semesters() {
  const [semesters, setSemesters] = useState<Semester[]>(initialSemesters);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedSemester, setSelectedSemester] = useState<Semester | null>(null);
  const [semesterToDelete, setSemesterToDelete] = useState<Semester | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    academicYearId: '',
    startDate: '',
    endDate: '',
  });

  const handleAddSemester = () => {
    const year = academicYears.find(y => y.id === formData.academicYearId);
    const newSemester: Semester = {
      id: Date.now().toString(),
      name: formData.name,
      academicYear: year?.name || '',
      academicYearId: formData.academicYearId,
      startDate: formData.startDate,
      endDate: formData.endDate,
      status: 'active',
      average: null,
    };
    setSemesters([...semesters, newSemester]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditSemester = () => {
    if (!selectedSemester) return;
    const year = academicYears.find(y => y.id === formData.academicYearId);
    const updatedSemesters = semesters.map(s => 
      s.id === selectedSemester.id 
        ? {
            ...s,
            name: formData.name,
            academicYear: year?.name || s.academicYear,
            academicYearId: formData.academicYearId,
            startDate: formData.startDate,
            endDate: formData.endDate,
          }
        : s
    );
    setSemesters(updatedSemesters);
    setIsEditDialogOpen(false);
    setSelectedSemester(null);
    resetForm();
  };

  const handleDeleteSemester = () => {
    if (!semesterToDelete) return;
    setSemesters(semesters.filter(s => s.id !== semesterToDelete.id));
    setSemesterToDelete(null);
  };

  const handleLockSemester = (semester: Semester) => {
    const updatedSemesters = semesters.map(s => 
      s.id === semester.id ? { ...s, status: 'locked' as const } : s
    );
    setSemesters(updatedSemesters);
  };

  const handleUnlockSemester = (semester: Semester) => {
    const updatedSemesters = semesters.map(s => 
      s.id === semester.id ? { ...s, status: 'active' as const } : s
    );
    setSemesters(updatedSemesters);
  };

  const openEditDialog = (semester: Semester) => {
    setSelectedSemester(semester);
    setFormData({
      name: semester.name,
      academicYearId: semester.academicYearId,
      startDate: semester.startDate,
      endDate: semester.endDate,
    });
    setIsEditDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      academicYearId: '',
      startDate: '',
      endDate: '',
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default">En cours</Badge>;
      case 'completed':
        return <Badge variant="secondary">Terminé</Badge>;
      case 'locked':
        return <Badge variant="outline" className="bg-yellow-50">Verrouillé</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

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
      render: (semester) => getStatusBadge(semester.status)
    },
  ];

  const filterOptions = [
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'active', label: 'En cours' },
        { value: 'completed', label: 'Terminé' },
        { value: 'locked', label: 'Verrouillé' },
      ]
    },
    {
      key: 'academicYearId',
      label: 'Année',
      options: academicYears.map(y => ({ value: y.id, label: y.name }))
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
        {getStatusBadge(semester.status)}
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
        {semester.status === 'active' && (
          <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => handleLockSemester(semester)}>
            <Lock className="h-3 w-3" />
            Verrouiller
          </Button>
        )}
        {semester.status === 'locked' && (
          <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => handleUnlockSemester(semester)}>
            <Unlock className="h-3 w-3" />
            Déverrouiller
          </Button>
        )}
        {semester.status === 'completed' && (
          <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => handleLockSemester(semester)}>
            <Lock className="h-3 w-3" />
            Verrouiller
          </Button>
        )}
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openEditDialog(semester)}>
          <Edit className="h-3 w-3" />
          Modifier
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setSemesterToDelete(semester)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer le semestre</AlertDialogTitle>
              <AlertDialogDescription>
                Êtes-vous sûr de vouloir supprimer le semestre {semester.name} de {semester.academicYear} ? Cette action est irréversible.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteSemester} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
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
          <h1 className="text-2xl font-bold tracking-tight">Semestres</h1>
          <p className="text-muted-foreground">
            Gérez les semestres de l'année en cours
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="h-4 w-4" />
              Nouveau Semestre
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Créer un nouveau semestre</DialogTitle>
              <DialogDescription>
                Définissez les dates du semestre
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom du semestre</Label>
                <Select value={formData.name} onValueChange={(value) => setFormData({...formData, name: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un semestre" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Semestre 1">Semestre 1</SelectItem>
                    <SelectItem value="Semestre 2">Semestre 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="academicYear">Année académique</Label>
                <Select value={formData.academicYearId} onValueChange={(value) => setFormData({...formData, academicYearId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une année" />
                  </SelectTrigger>
                  <SelectContent>
                    {academicYears.map((year) => (
                      <SelectItem key={year.id} value={year.id}>{year.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Date de début</Label>
                  <Input 
                    id="startDate" 
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    placeholder="01/10/2024"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">Date de fin</Label>
                  <Input 
                    id="endDate" 
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    placeholder="28/02/2025"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleAddSemester} disabled={!formData.name || !formData.academicYearId || !formData.startDate || !formData.endDate}>
                Créer le semestre
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Modifier le semestre</DialogTitle>
              <DialogDescription>
                Modifiez les dates du semestre
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="editName">Nom du semestre</Label>
                <Select value={formData.name} onValueChange={(value) => setFormData({...formData, name: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un semestre" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Semestre 1">Semestre 1</SelectItem>
                    <SelectItem value="Semestre 2">Semestre 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editAcademicYear">Année académique</Label>
                <Select value={formData.academicYearId} onValueChange={(value) => setFormData({...formData, academicYearId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une année" />
                  </SelectTrigger>
                  <SelectContent>
                    {academicYears.map((year) => (
                      <SelectItem key={year.id} value={year.id}>{year.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
              <Button onClick={handleEditSemester} disabled={!formData.name || !formData.academicYearId || !formData.startDate || !formData.endDate}>
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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

