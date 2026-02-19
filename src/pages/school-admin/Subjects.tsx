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
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Clock,
  Calculator,
  User
} from 'lucide-react';

interface Subject {
  id: string;
  name: string;
  code: string;
  teachers: number;
  hours: number;
  coefficient: number;
  teacherIds: string[];
  teacherNames: string[];
}

interface Teacher {
  id: string;
  name: string;
  firstName: string;
}

const initialSubjects: Subject[] = [
  { id: '1', name: 'Mathématiques', code: 'MAT', teachers: 5, hours: 6, coefficient: 4, teacherIds: ['1', '2'], teacherNames: ['M. Diop', 'Mme Ba'] },
  { id: '2', name: 'Français', code: 'FRA', teachers: 4, hours: 5, coefficient: 4, teacherIds: ['3'], teacherNames: ['M. Ndiaye'] },
  { id: '3', name: 'Physique', code: 'PHY', teachers: 3, hours: 4, coefficient: 3, teacherIds: ['4'], teacherNames: ['Mme Sow'] },
  { id: '4', name: 'Anglais', code: 'ANG', teachers: 3, hours: 3, coefficient: 2, teacherIds: ['5'], teacherNames: ['M. Fall'] },
  { id: '5', name: 'Histoire-Géo', code: 'HG', teachers: 2, hours: 3, coefficient: 2, teacherIds: ['6'], teacherNames: ['Mme Sy'] },
  { id: '6', name: 'Philosophie', code: 'PHI', teachers: 2, hours: 2, coefficient: 2, teacherIds: [], teacherNames: [] },
  { id: '7', name: 'SVT', code: 'SVT', teachers: 2, hours: 3, coefficient: 2, teacherIds: [], teacherNames: [] },
  { id: '8', name: 'EPS', code: 'EPS', teachers: 2, hours: 2, coefficient: 1, teacherIds: [], teacherNames: [] },
];

const teachers: Teacher[] = [
  { id: '1', name: 'Diop', firstName: 'Mamadou' },
  { id: '2', name: 'Ba', firstName: 'Fatou' },
  { id: '3', name: 'Ndiaye', firstName: 'Ibrahima' },
  { id: '4', name: 'Sow', firstName: 'Aïssatou' },
  { id: '5', name: 'Fall', firstName: 'Ousmane' },
  { id: '6', name: 'Sy', firstName: 'Mariam' },
];

export default function Subjects() {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isTeachersDialogOpen, setIsTeachersDialogOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [subjectToDelete, setSubjectToDelete] = useState<Subject | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    hours: '3',
    coefficient: '2',
  });
  const [selectedTeachers, setSelectedTeachers] = useState<string[]>([]);

  const handleAddSubject = () => {
    const newSubject: Subject = {
      id: Date.now().toString(),
      name: formData.name,
      code: formData.code.toUpperCase(),
      teachers: 0,
      hours: parseInt(formData.hours),
      coefficient: parseInt(formData.coefficient),
      teacherIds: [],
      teacherNames: [],
    };
    setSubjects([...subjects, newSubject]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditSubject = () => {
    if (!selectedSubject) return;
    const updatedSubjects = subjects.map(s => 
      s.id === selectedSubject.id 
        ? {
            ...s,
            name: formData.name,
            code: formData.code.toUpperCase(),
            hours: parseInt(formData.hours),
            coefficient: parseInt(formData.coefficient),
          }
        : s
    );
    setSubjects(updatedSubjects);
    setIsEditDialogOpen(false);
    setSelectedSubject(null);
    resetForm();
  };

  const handleDeleteSubject = () => {
    if (!subjectToDelete) return;
    setSubjects(subjects.filter(s => s.id !== subjectToDelete.id));
    setSubjectToDelete(null);
  };

  const openEditDialog = (subject: Subject) => {
    setSelectedSubject(subject);
    setFormData({
      name: subject.name,
      code: subject.code,
      hours: subject.hours.toString(),
      coefficient: subject.coefficient.toString(),
    });
    setIsEditDialogOpen(true);
  };

  const openTeachersDialog = (subject: Subject) => {
    setSelectedSubject(subject);
    setSelectedTeachers(subject.teacherIds);
    setIsTeachersDialogOpen(true);
  };

  const handleSaveTeachers = () => {
    if (!selectedSubject) return;
    const selectedTeacherNames = teachers
      .filter(t => selectedTeachers.includes(t.id))
      .map(t => `M. ${t.firstName} ${t.name}`);
    
    const updatedSubjects = subjects.map(s => 
      s.id === selectedSubject.id 
        ? { 
            ...s, 
            teacherIds: selectedTeachers,
            teacherNames: selectedTeacherNames,
            teachers: selectedTeachers.length,
          }
        : s
    );
    setSubjects(updatedSubjects);
    setIsTeachersDialogOpen(false);
    setSelectedSubject(null);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      code: '',
      hours: '3',
      coefficient: '2',
    });
  };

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
      render: (subject) => (
        <span className="flex items-center gap-1">
          <User className="h-3 w-3" />
          {subject.teachers}
        </span>
      )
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
          <User className="h-3 w-3" />
          {subject.teachers} enseignant(s)
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Clock className="h-3 w-3" />
          {subject.hours}h / semaine
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calculator className="h-3 w-3" />
          Coefficient: {subject.coefficient}
        </span>
        {subject.teacherNames.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {subject.teacherNames.slice(0, 2).map((name, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">{name}</Badge>
            ))}
            {subject.teacherNames.length > 2 && (
              <Badge variant="secondary" className="text-xs">+{subject.teacherNames.length - 2}</Badge>
            )}
          </div>
        )}
      </div>
      <div className="flex gap-2 pt-2">
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openTeachersDialog(subject)}>
          <User className="h-3 w-3" />
          Profs
        </Button>
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openEditDialog(subject)}>
          <Edit className="h-3 w-3" />
          Modifier
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setSubjectToDelete(subject)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer la matière</AlertDialogTitle>
              <AlertDialogDescription>
                Êtes-vous sûr de vouloir supprimer la matière {subject.name} ? Cette action est irréversible.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteSubject} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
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
          <h1 className="text-2xl font-bold tracking-tight">Matières</h1>
          <p className="text-muted-foreground">
            Gérez les matières enseignées
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="h-4 w-4" />
              Nouvelle Matière
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Ajouter une nouvelle matière</DialogTitle>
              <DialogDescription>
                Configurez les paramètres de la matière
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom de la matière</Label>
                <Input 
                  id="name" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Ex: Mathématiques"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="code">Code</Label>
                <Input 
                  id="code" 
                  value={formData.code}
                  onChange={(e) => setFormData({...formData, code: e.target.value})}
                  placeholder="Ex: MAT"
                  maxLength={5}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hours">Heures/semaine</Label>
                  <Input 
                    id="hours" 
                    type="number"
                    min="1"
                    max="10"
                    value={formData.hours}
                    onChange={(e) => setFormData({...formData, hours: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="coefficient">Coefficient</Label>
                  <Input 
                    id="coefficient" 
                    type="number"
                    min="1"
                    max="10"
                    value={formData.coefficient}
                    onChange={(e) => setFormData({...formData, coefficient: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleAddSubject} disabled={!formData.name || !formData.code}>
                Ajouter la matière
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Modifier la matière</DialogTitle>
              <DialogDescription>
                Modifiez les paramètres de la matière
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="editName">Nom de la matière</Label>
                <Input 
                  id="editName" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCode">Code</Label>
                <Input 
                  id="editCode" 
                  value={formData.code}
                  onChange={(e) => setFormData({...formData, code: e.target.value})}
                  maxLength={5}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editHours">Heures/semaine</Label>
                  <Input 
                    id="editHours" 
                    type="number"
                    min="1"
                    max="10"
                    value={formData.hours}
                    onChange={(e) => setFormData({...formData, hours: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editCoefficient">Coefficient</Label>
                  <Input 
                    id="editCoefficient" 
                    type="number"
                    min="1"
                    max="10"
                    value={formData.coefficient}
                    onChange={(e) => setFormData({...formData, coefficient: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleEditSubject} disabled={!formData.name || !formData.code}>
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Teacher Assignment Dialog */}
        <Dialog open={isTeachersDialogOpen} onOpenChange={setIsTeachersDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Assigner des enseignants</DialogTitle>
              <DialogDescription>
                Sélectionnez les enseignants pour {selectedSubject?.name}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Enseignants</Label>
                <div className="grid grid-cols-2 gap-2">
                  {teachers.map((teacher) => (
                    <label
                      key={teacher.id}
                      className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors ${
                        selectedTeachers.includes(teacher.id) ? 'border-primary bg-primary/5' : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedTeachers.includes(teacher.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedTeachers([...selectedTeachers, teacher.id]);
                          } else {
                            setSelectedTeachers(selectedTeachers.filter(id => id !== teacher.id));
                          }
                        }}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">M. {teacher.firstName} {teacher.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsTeachersDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleSaveTeachers}>
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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

