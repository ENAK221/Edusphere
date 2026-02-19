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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  School,
  Plus,
  Users,
  BookOpen,
  Edit,
  Trash2,
  Link
} from 'lucide-react';

interface Class {
  id: string;
  name: string;
  level: string;
  students: number;
  teacher: string;
  teacherId: string;
  capacity: number;
  subjects: string[];
}

interface Teacher {
  id: string;
  name: string;
  firstName: string;
}

interface Subject {
  id: string;
  name: string;
}

const initialClasses: Class[] = [
  { id: '1', name: 'Terminale S1', level: 'Terminale', students: 35, teacher: 'M. Diop', teacherId: '1', capacity: 40, subjects: ['Mathématiques', 'Physique', 'SVT'] },
  { id: '2', name: 'Terminale S2', level: 'Terminale', students: 32, teacher: 'Mme Ba', teacherId: '2', capacity: 40, subjects: ['Mathématiques', 'Physique', 'Philosophie'] },
  { id: '3', name: '1ère S1', level: 'Première', students: 38, teacher: 'M. Ndiaye', teacherId: '3', capacity: 40, subjects: ['Mathématiques', 'Physique', 'SVT'] },
  { id: '4', name: '2nde A', level: 'Seconde', students: 40, teacher: 'Mme Sow', teacherId: '4', capacity: 40, subjects: ['Mathématiques', 'Français', 'Anglais'] },
  { id: '5', name: '3ème A', level: 'Troisième', students: 36, teacher: 'M. Fall', teacherId: '5', capacity: 40, subjects: ['Mathématiques', 'Français', 'Histoire-Géo'] },
  { id: '6', name: '4ème B', level: 'Quatrième', students: 39, teacher: 'Mme Diop', teacherId: '6', capacity: 40, subjects: ['Mathématiques', 'Français', 'Anglais'] },
];

const teachers: Teacher[] = [
  { id: '1', name: 'Diop', firstName: 'Mamadou' },
  { id: '2', name: 'Ba', firstName: 'Fatou' },
  { id: '3', name: 'Ndiaye', firstName: 'Ibrahima' },
  { id: '4', name: 'Sow', firstName: 'Aïssatou' },
  { id: '5', name: 'Fall', firstName: 'Ousmane' },
  { id: '6', name: 'Sy', firstName: 'Mariam' },
];

const allSubjects: Subject[] = [
  { id: '1', name: 'Mathématiques' },
  { id: '2', name: 'Français' },
  { id: '3', name: 'Physique' },
  { id: '4', name: 'Anglais' },
  { id: '5', name: 'Histoire-Géo' },
  { id: '6', name: 'Philosophie' },
  { id: '7', name: 'SVT' },
  { id: '8', name: 'EPS' },
];

const levels = ['Sixième', 'Cinquième', 'Quatrième', 'Troisième', 'Seconde', 'Première', 'Terminale'];

export default function Classes() {
  const [classes, setClasses] = useState<Class[]>(initialClasses);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isSubjectsDialogOpen, setIsSubjectsDialogOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [classToDelete, setClassToDelete] = useState<Class | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    level: '',
    capacity: '40',
    teacherId: '',
  });
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);

  const handleAddClass = () => {
    const teacher = teachers.find(t => t.id === formData.teacherId);
    const newClass: Class = {
      id: Date.now().toString(),
      name: formData.name,
      level: formData.level,
      students: 0,
      teacher: teacher ? `M. ${teacher.name}` : '',
      teacherId: formData.teacherId,
      capacity: parseInt(formData.capacity),
      subjects: [],
    };
    setClasses([...classes, newClass]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditClass = () => {
    if (!selectedClass) return;
    const teacher = teachers.find(t => t.id === formData.teacherId);
    const updatedClasses = classes.map(c => 
      c.id === selectedClass.id 
        ? {
            ...c,
            name: formData.name,
            level: formData.level,
            capacity: parseInt(formData.capacity),
            teacher: teacher ? `M. ${teacher.name}` : c.teacher,
            teacherId: formData.teacherId,
          }
        : c
    );
    setClasses(updatedClasses);
    setIsEditDialogOpen(false);
    setSelectedClass(null);
    resetForm();
  };

  const handleDeleteClass = () => {
    if (!classToDelete) return;
    setClasses(classes.filter(c => c.id !== classToDelete.id));
    setClassToDelete(null);
  };

  const openEditDialog = (cls: Class) => {
    setSelectedClass(cls);
    setFormData({
      name: cls.name,
      level: cls.level,
      capacity: cls.capacity.toString(),
      teacherId: cls.teacherId,
    });
    setIsEditDialogOpen(true);
  };

  const openSubjectsDialog = (cls: Class) => {
    setSelectedClass(cls);
    setSelectedSubjects(cls.subjects);
    setIsSubjectsDialogOpen(true);
  };

  const handleSaveSubjects = () => {
    if (!selectedClass) return;
    const updatedClasses = classes.map(c => 
      c.id === selectedClass.id 
        ? { ...c, subjects: selectedSubjects }
        : c
    );
    setClasses(updatedClasses);
    setIsSubjectsDialogOpen(false);
    setSelectedClass(null);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      level: '',
      capacity: '40',
      teacherId: '',
    });
  };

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
      options: levels.map(l => ({ value: l, label: l }))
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
        <div className="flex flex-wrap gap-1 mt-2">
          {cls.subjects.slice(0, 3).map((subject, idx) => (
            <Badge key={idx} variant="secondary" className="text-xs">{subject}</Badge>
          ))}
          {cls.subjects.length > 3 && (
            <Badge variant="secondary" className="text-xs">+{cls.subjects.length - 3}</Badge>
          )}
        </div>
      </div>
      <div className="flex gap-2 pt-2">
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openSubjectsDialog(cls)}>
          <Link className="h-3 w-3" />
          Matières
        </Button>
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openEditDialog(cls)}>
          <Edit className="h-3 w-3" />
          Modifier
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setClassToDelete(cls)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer la classe</AlertDialogTitle>
              <AlertDialogDescription>
                Êtes-vous sûr de vouloir supprimer la classe {cls.name} ? Cette action est irréversible.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteClass} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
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
          <h1 className="text-2xl font-bold tracking-tight">Classes</h1>
          <p className="text-muted-foreground">
            Gérez les classes de l'école
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="h-4 w-4" />
              Nouvelle Classe
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Ajouter une nouvelle classe</DialogTitle>
              <DialogDescription>
                Configurez les paramètres de la classe
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom de la classe</Label>
                <Input 
                  id="name" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Ex: Terminale S1"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="level">Niveau</Label>
                <Select value={formData.level} onValueChange={(value) => setFormData({...formData, level: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un niveau" />
                  </SelectTrigger>
                  <SelectContent>
                    {levels.map((level) => (
                      <SelectItem key={level} value={level}>{level}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="capacity">Capacité</Label>
                <Input 
                  id="capacity" 
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                  placeholder="40"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teacher">Professeur Principal</Label>
                <Select value={formData.teacherId} onValueChange={(value) => setFormData({...formData, teacherId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un professeur" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((teacher) => (
                      <SelectItem key={teacher.id} value={teacher.id}>M. {teacher.firstName} {teacher.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleAddClass} disabled={!formData.name || !formData.level}>
                Ajouter la classe
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Modifier la classe</DialogTitle>
              <DialogDescription>
                Modifiez les paramètres de la classe
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="editName">Nom de la classe</Label>
                <Input 
                  id="editName" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editLevel">Niveau</Label>
                <Select value={formData.level} onValueChange={(value) => setFormData({...formData, level: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un niveau" />
                  </SelectTrigger>
                  <SelectContent>
                    {levels.map((level) => (
                      <SelectItem key={level} value={level}>{level}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCapacity">Capacité</Label>
                <Input 
                  id="editCapacity" 
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editTeacher">Professeur Principal</Label>
                <Select value={formData.teacherId} onValueChange={(value) => setFormData({...formData, teacherId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un professeur" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((teacher) => (
                      <SelectItem key={teacher.id} value={teacher.id}>M. {teacher.firstName} {teacher.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleEditClass} disabled={!formData.name || !formData.level}>
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Subject Association Dialog */}
        <Dialog open={isSubjectsDialogOpen} onOpenChange={setIsSubjectsDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Associer les matières</DialogTitle>
              <DialogDescription>
                Sélectionnez les matières enseignées dans la classe {selectedClass?.name}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Matières</Label>
                <div className="grid grid-cols-2 gap-2">
                  {allSubjects.map((subject) => (
                    <label
                      key={subject.id}
                      className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors ${
                        selectedSubjects.includes(subject.name) ? 'border-primary bg-primary/5' : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedSubjects.includes(subject.name)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedSubjects([...selectedSubjects, subject.name]);
                          } else {
                            setSelectedSubjects(selectedSubjects.filter(s => s !== subject.name));
                          }
                        }}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{subject.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsSubjectsDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleSaveSubjects}>
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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

