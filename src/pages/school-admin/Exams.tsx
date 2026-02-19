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
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import {
  FileText,
  Plus,
  Edit,
  Trash2,
  Calendar,
  FileEdit,
  Clock,
  Calculator,
  School,
  CalendarDays,
  Eye,
  MapPin,
  BookOpen,
  Users
} from 'lucide-react';

// Types
interface Exam {
  id: string;
  title: string;
  subject: string;
  subjectId: string;
  class: string;
  classId: string;
  academicYear: string;
  academicYearId: string;
  semester: string;
  semesterId: string;
  date: string;
  duration: string;
  coefficient: number;
  status: 'scheduled' | 'completed' | 'draft';
  room?: string;
  notes?: string;
  totalStudents: number;
  createdAt: string;
}

// Données mock - Années académiques
const academicYears = [
  { id: '1', name: '2024-2025', status: 'active' },
  { id: '2', name: '2023-2024', status: 'completed' },
  { id: '3', name: '2025-2026', status: 'draft' },
];

// Année académique active par défaut
const ACTIVE_YEAR_ID = '1';

// Données mock - Semestres
const semesters = [
  { id: '1', name: 'Semestre 1', academicYearId: '1', academicYear: '2024-2025' },
  { id: '2', name: 'Semestre 2', academicYearId: '1', academicYear: '2024-2025' },
  { id: '3', name: 'Semestre 1', academicYearId: '2', academicYear: '2023-2024' },
  { id: '4', name: 'Semestre 2', academicYearId: '2', academicYear: '2023-2024' },
];

// Données mock - Classes
const classes = [
  { id: '1', name: 'Terminale S1', level: 'Terminale' },
  { id: '2', name: 'Terminale S2', level: 'Terminale' },
  { id: '3', name: '1ère S1', level: 'Première' },
  { id: '4', name: '2nde A', level: 'Seconde' },
  { id: '5', name: '3ème A', level: 'Troisième' },
  { id: '6', name: '4ème B', level: 'Quatrième' },
];

// Données mock - Matières
const subjects = [
  { id: '1', name: 'Mathématiques' },
  { id: '2', name: 'Français' },
  { id: '3', name: 'Physique' },
  { id: '4', name: 'Anglais' },
  { id: '5', name: 'Histoire-Géo' },
  { id: '6', name: 'Philosophie' },
  { id: '7', name: 'SVT' },
  { id: '8', name: 'EPS' },
];

// Données mock initiales
const initialExams: Exam[] = [
  {
    id: '1',
    title: 'Composition 1 - Algèbre',
    subject: 'Mathématiques',
    subjectId: '1',
    class: 'Terminale S1',
    classId: '1',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 2',
    semesterId: '2',
    date: '20/02/2025',
    duration: '2h',
    coefficient: 3,
    status: 'scheduled',
    room: 'Salle A1',
    notes: 'Calculatrices autorisées',
    totalStudents: 35,
    createdAt: '01/02/2025',
  },
  {
    id: '2',
    title: 'Composition 1 - Géométrie',
    subject: 'Mathématiques',
    subjectId: '1',
    class: 'Terminale S2',
    classId: '2',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 2',
    semesterId: '2',
    date: '22/02/2025',
    duration: '2h',
    coefficient: 3,
    status: 'scheduled',
    room: 'Salle A2',
    notes: '',
    totalStudents: 32,
    createdAt: '03/02/2025',
  },
  {
    id: '3',
    title: 'Composition 1 - Physique',
    subject: 'Physique',
    subjectId: '3',
    class: '1ère S1',
    classId: '3',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 2',
    semesterId: '2',
    date: '25/02/2025',
    duration: '1h30',
    coefficient: 2,
    status: 'draft',
    totalStudents: 38,
    createdAt: '05/02/2025',
  },
  {
    id: '4',
    title: 'Devoir Surveillé - Français',
    subject: 'Français',
    subjectId: '2',
    class: 'Terminale S1',
    classId: '1',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 1',
    semesterId: '1',
    date: '15/12/2024',
    duration: '2h',
    coefficient: 2,
    status: 'completed',
    room: 'Salle B1',
    notes: 'Analyse de texte',
    totalStudents: 35,
    createdAt: '01/12/2024',
  },
  {
    id: '5',
    title: 'Composition 2 - Histoire',
    subject: 'Histoire-Géo',
    subjectId: '5',
    class: 'Terminale S1',
    classId: '1',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 1',
    semesterId: '1',
    date: '10/01/2025',
    duration: '3h',
    coefficient: 3,
    status: 'completed',
    room: 'Salle A1',
    notes: 'Programme: La guerre froide',
    totalStudents: 35,
    createdAt: '20/12/2024',
  },
  {
    id: '6',
    title: 'Composition de Sciences',
    subject: 'SVT',
    subjectId: '7',
    class: '1ère S1',
    classId: '3',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 2',
    semesterId: '2',
    date: '01/03/2025',
    duration: '1h30',
    coefficient: 2,
    status: 'scheduled',
    room: 'Labo SVT',
    notes: '',
    totalStudents: 38,
    createdAt: '08/02/2025',
  },
];

export default function SchoolExams() {
  const [exams, setExams] = useState<Exam[]>(initialExams);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDrawerOpen, setIsViewDrawerOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [examToDelete, setExamToDelete] = useState<Exam | null>(null);
  
  // Filtres - Année active par défaut
  const [filters, setFilters] = useState({
    academicYearId: ACTIVE_YEAR_ID,
    semesterId: '',
    classId: '',
    subjectId: '',
    status: '',
  });

  const [formData, setFormData] = useState({
    title: '',
    subjectId: '',
    classId: '',
    academicYearId: '',
    semesterId: '',
    date: '',
    duration: '',
    coefficient: '2',
    room: '',
    notes: '',
  });

  // Obtenir les semestres filtrés par année académique
  const getFilteredSemesters = () => {
    if (!formData.academicYearId) return semesters;
    return semesters.filter(s => s.academicYearId === formData.academicYearId);
  };

  const handleAddExam = () => {
    const subject = subjects.find(s => s.id === formData.subjectId);
    const cls = classes.find(c => c.id === formData.classId);
    const year = academicYears.find(y => y.id === formData.academicYearId);
    const semester = semesters.find(s => s.id === formData.semesterId);
    
    const newExam: Exam = {
      id: Date.now().toString(),
      title: formData.title,
      subject: subject?.name || '',
      subjectId: formData.subjectId,
      class: cls?.name || '',
      classId: formData.classId,
      academicYear: year?.name || '',
      academicYearId: formData.academicYearId,
      semester: semester?.name || '',
      semesterId: formData.semesterId,
      date: formData.date,
      duration: formData.duration,
      coefficient: parseInt(formData.coefficient),
      status: 'draft',
      room: formData.room || undefined,
      notes: formData.notes || undefined,
      totalStudents: cls ? 35 : 0,
      createdAt: new Date().toLocaleDateString('fr-FR'),
    };
    
    setExams([newExam, ...exams]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditExam = () => {
    if (!selectedExam) return;
    const subject = subjects.find(s => s.id === formData.subjectId);
    const cls = classes.find(c => c.id === formData.classId);
    const year = academicYears.find(y => y.id === formData.academicYearId);
    const semester = semesters.find(s => s.id === formData.semesterId);
    
    const updatedExams = exams.map(e => 
      e.id === selectedExam.id 
        ? {
            ...e,
            title: formData.title,
            subject: subject?.name || e.subject,
            subjectId: formData.subjectId,
            class: cls?.name || e.class,
            classId: formData.classId,
            academicYear: year?.name || e.academicYear,
            academicYearId: formData.academicYearId,
            semester: semester?.name || e.semester,
            semesterId: formData.semesterId,
            date: formData.date,
            duration: formData.duration,
            coefficient: parseInt(formData.coefficient),
            room: formData.room || undefined,
            notes: formData.notes || undefined,
          }
        : e
    );
    setExams(updatedExams);
    setIsEditDialogOpen(false);
    setSelectedExam(null);
    resetForm();
  };

  const handleDeleteExam = () => {
    if (!examToDelete) return;
    setExams(exams.filter(e => e.id !== examToDelete.id));
    setExamToDelete(null);
  };

  const handleScheduleExam = (exam: Exam) => {
    const updatedExams = exams.map(e => 
      e.id === exam.id ? { ...e, status: 'scheduled' as const } : e
    );
    setExams(updatedExams);
  };

  const handleCompleteExam = (exam: Exam) => {
    const updatedExams = exams.map(e => 
      e.id === exam.id ? { ...e, status: 'completed' as const } : e
    );
    setExams(updatedExams);
  };

  const openEditDialog = (exam: Exam) => {
    setSelectedExam(exam);
    setFormData({
      title: exam.title,
      subjectId: exam.subjectId,
      classId: exam.classId,
      academicYearId: exam.academicYearId,
      semesterId: exam.semesterId,
      date: exam.date,
      duration: exam.duration,
      coefficient: exam.coefficient.toString(),
      room: exam.room || '',
      notes: exam.notes || '',
    });
    setIsEditDialogOpen(true);
  };

  const openViewDrawer = (exam: Exam) => {
    setSelectedExam(exam);
    setIsViewDrawerOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      subjectId: '',
      classId: '',
      academicYearId: '',
      semesterId: '',
      date: '',
      duration: '',
      coefficient: '2',
      room: '',
      notes: '',
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Badge variant="default">Programmée</Badge>;
      case 'completed':
        return <Badge variant="secondary">Terminée</Badge>;
      case 'draft':
        return <Badge variant="outline">Brouillon</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  // Colonnes pour la liste
  const columns: Column<Exam>[] = [
    {
      key: 'title',
      label: 'Composition',
      sortable: true,
      render: (exam) => (
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            exam.status === 'scheduled' ? 'bg-primary/10' : exam.status === 'completed' ? 'bg-green-50' : 'bg-blue-50'
          }`}>
            <FileText className={`h-5 w-5 ${
              exam.status === 'scheduled' ? 'text-primary' : exam.status === 'completed' ? 'text-green-600' : 'text-blue-600'
            }`} />
          </div>
          <div>
            <p className="font-medium">{exam.title}</p>
            <p className="text-xs text-muted-foreground">{exam.class} - {exam.subject}</p>
          </div>
        </div>
      )
    },
    {
      key: 'academicYear',
      label: 'Période',
      sortable: true,
      render: (exam) => (
        <div className="text-sm">
          <p className="font-medium">{exam.academicYear}</p>
          <p className="text-muted-foreground">{exam.semester}</p>
        </div>
      )
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (exam) => (
        <span className="flex items-center gap-1 text-sm">
          <Calendar className="h-3 w-3" />
          {exam.date}
        </span>
      )
    },
    {
      key: 'duration',
      label: 'Durée',
      render: (exam) => (
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {exam.duration}
        </span>
      )
    },
    {
      key: 'coefficient',
      label: 'Coeff',
      sortable: true,
      render: (exam) => (
        <span className="flex items-center gap-1 font-medium">
          <Calculator className="h-3 w-3" />
          {exam.coefficient}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (exam) => getStatusBadge(exam.status)
    },
  ];

  // Options de filtres
  const filterOptions = [
    {
      key: 'academicYearId',
      label: 'Année académique',
      options: academicYears.map(y => ({ value: y.id, label: y.name }))
    },
    {
      key: 'semesterId',
      label: 'Semestre',
      options: semesters.map(s => ({ value: s.id, label: s.name }))
    },
    {
      key: 'classId',
      label: 'Classe',
      options: classes.map(c => ({ value: c.id, label: c.name }))
    },
    {
      key: 'subjectId',
      label: 'Matière',
      options: subjects.map(s => ({ value: s.id, label: s.name }))
    },
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'scheduled', label: 'Programmée' },
        { value: 'completed', label: 'Terminée' },
        { value: 'draft', label: 'Brouillon' },
      ]
    }
  ];

  // Filtrer les données
  const filteredExams = exams.filter(e => {
    if (filters.academicYearId && e.academicYearId !== filters.academicYearId) return false;
    if (filters.semesterId && e.semesterId !== filters.semesterId) return false;
    if (filters.classId && e.classId !== filters.classId) return false;
    if (filters.subjectId && e.subjectId !== filters.subjectId) return false;
    if (filters.status && e.status !== filters.status) return false;
    return true;
  });

  // Item pour la grille
  const gridItem = (exam: Exam) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${
            exam.status === 'scheduled' ? 'bg-primary/10' : exam.status === 'completed' ? 'bg-green-50' : 'bg-blue-50'
          }`}>
            <FileText className={`h-6 w-6 ${
              exam.status === 'scheduled' ? 'text-primary' : exam.status === 'completed' ? 'text-green-600' : 'text-blue-600'
            }`} />
          </div>
          <div>
            <h3 className="font-semibold truncate">{exam.title}</h3>
            {getStatusBadge(exam.status)}
          </div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          {exam.subject}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <School className="h-3 w-3" />
          {exam.class}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <CalendarDays className="h-3 w-3" />
          {exam.academicYear} - {exam.semester}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {exam.date}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Clock className="h-3 w-3" />
          Durée: {exam.duration}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calculator className="h-3 w-3" />
          Coefficient: {exam.coefficient}
        </span>
        {exam.room && (
          <span className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {exam.room}
          </span>
        )}
        <span className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-3 w-3" />
          {exam.totalStudents} élèves
        </span>
      </div>
      <div className="flex gap-2 pt-2">
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openViewDrawer(exam)}>
          <Eye className="h-3 w-3" />
          Détails
        </Button>
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openEditDialog(exam)}>
          <Edit className="h-3 w-3" />
          Modifier
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setExamToDelete(exam)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer la composition</AlertDialogTitle>
              <AlertDialogDescription>
                Êtes-vous sûr de vouloir supprimer la composition "{exam.title}" ? Cette action est irréversible.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteExam} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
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
          <h1 className="text-2xl font-bold tracking-tight">Compositions</h1>
          <p className="text-muted-foreground">
            Gérez les compositions et examens de l'école
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="h-4 w-4" />
              Nouvelle Composition
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Créer une nouvelle composition</DialogTitle>
              <DialogDescription>
                Définissez les paramètres de la composition
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                <Label htmlFor="title">Titre de la composition</Label>
                <Input 
                  id="title" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Ex: Composition 1 - Algèbre"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="academicYear">Année académique</Label>
                  <Select 
                    value={formData.academicYearId} 
                    onValueChange={(value) => setFormData({...formData, academicYearId: value, semesterId: ''})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {academicYears.map((year) => (
                        <SelectItem key={year.id} value={year.id}>{year.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="semester">Semestre</Label>
                  <Select 
                    value={formData.semesterId} 
                    onValueChange={(value) => setFormData({...formData, semesterId: value})}
                    disabled={!formData.academicYearId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {getFilteredSemesters().map((semester) => (
                        <SelectItem key={semester.id} value={semester.id}>{semester.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Matière</Label>
                  <Select 
                    value={formData.subjectId} 
                    onValueChange={(value) => setFormData({...formData, subjectId: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="class">Classe</Label>
                  <Select 
                    value={formData.classId} 
                    onValueChange={(value) => setFormData({...formData, classId: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map((cls) => (
                        <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input 
                    id="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    placeholder="JJ/MM/AAAA"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Durée</Label>
                  <Select 
                    value={formData.duration} 
                    onValueChange={(value) => setFormData({...formData, duration: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30min">30 min</SelectItem>
                      <SelectItem value="1h">1h</SelectItem>
                      <SelectItem value="1h30">1h30</SelectItem>
                      <SelectItem value="2h">2h</SelectItem>
                      <SelectItem value="2h30">2h30</SelectItem>
                      <SelectItem value="3h">3h</SelectItem>
                      <SelectItem value="4h">4h</SelectItem>
                    </SelectContent>
                  </Select>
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
              <div className="space-y-2">
                <Label htmlFor="room">Salle (optionnel)</Label>
                <Input 
                  id="room" 
                  value={formData.room}
                  onChange={(e) => setFormData({...formData, room: e.target.value})}
                  placeholder="Ex: Salle A1"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes (optionnel)</Label>
                <Textarea 
                  id="notes" 
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Instructions spéciales, matériel autorisé..."
                  rows={2}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Annuler</Button>
              <Button 
                onClick={handleAddExam} 
                disabled={!formData.title || !formData.subjectId || !formData.classId || !formData.academicYearId || !formData.semesterId || !formData.date || !formData.duration}
              >
                Créer la composition
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Modifier la composition</DialogTitle>
              <DialogDescription>
                Modifiez les paramètres de la composition
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                <Label htmlFor="editTitle">Titre de la composition</Label>
                <Input 
                  id="editTitle" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editAcademicYear">Année académique</Label>
                  <Select 
                    value={formData.academicYearId} 
                    onValueChange={(value) => setFormData({...formData, academicYearId: value, semesterId: ''})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {academicYears.map((year) => (
                        <SelectItem key={year.id} value={year.id}>{year.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editSemester">Semestre</Label>
                  <Select 
                    value={formData.semesterId} 
                    onValueChange={(value) => setFormData({...formData, semesterId: value})}
                    disabled={!formData.academicYearId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {getFilteredSemesters().map((semester) => (
                        <SelectItem key={semester.id} value={semester.id}>{semester.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editSubject">Matière</Label>
                  <Select 
                    value={formData.subjectId} 
                    onValueChange={(value) => setFormData({...formData, subjectId: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editClass">Classe</Label>
                  <Select 
                    value={formData.classId} 
                    onValueChange={(value) => setFormData({...formData, classId: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map((cls) => (
                        <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editDate">Date</Label>
                  <Input 
                    id="editDate" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editDuration">Durée</Label>
                  <Select 
                    value={formData.duration} 
                    onValueChange={(value) => setFormData({...formData, duration: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30min">30 min</SelectItem>
                      <SelectItem value="1h">1h</SelectItem>
                      <SelectItem value="1h30">1h30</SelectItem>
                      <SelectItem value="2h">2h</SelectItem>
                      <SelectItem value="2h30">2h30</SelectItem>
                      <SelectItem value="3h">3h</SelectItem>
                      <SelectItem value="4h">4h</SelectItem>
                    </SelectContent>
                  </Select>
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
              <div className="space-y-2">
                <Label htmlFor="editRoom">Salle (optionnel)</Label>
                <Input 
                  id="editRoom" 
                  value={formData.room}
                  onChange={(e) => setFormData({...formData, room: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editNotes">Notes (optionnel)</Label>
                <Textarea 
                  id="editNotes" 
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  rows={2}
                />
              </div>
              {selectedExam && (
                <div className="space-y-2">
                  <Label>Statut</Label>
                  <div className="flex gap-2">
                    {selectedExam.status === 'draft' && (
                      <Button type="button" size="sm" onClick={() => {
                        if (selectedExam) {
                          handleScheduleExam(selectedExam);
                          setIsEditDialogOpen(false);
                        }
                      }}>
                        Programmer
                      </Button>
                    )}
                    {selectedExam.status === 'scheduled' && (
                      <Button type="button" variant="outline" size="sm" onClick={() => {
                        if (selectedExam) {
                          handleCompleteExam(selectedExam);
                          setIsEditDialogOpen(false);
                        }
                      }}>
                        Marquer terminée
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Annuler</Button>
              <Button 
                onClick={handleEditExam} 
                disabled={!formData.title || !formData.subjectId || !formData.classId || !formData.academicYearId || !formData.semesterId || !formData.date || !formData.duration}
              >
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View Drawer */}
        <Drawer open={isViewDrawerOpen} onOpenChange={setIsViewDrawerOpen}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{selectedExam?.title}</DrawerTitle>
              <DrawerDescription>
                Détails de la composition
              </DrawerDescription>
            </DrawerHeader>
            <div className="px-4 pb-4">
              {selectedExam && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    {getStatusBadge(selectedExam.status)}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Matière</p>
                      <p className="font-medium flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        {selectedExam.subject}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Classe</p>
                      <p className="font-medium flex items-center gap-2">
                        <School className="h-4 w-4" />
                        {selectedExam.class}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Année académique</p>
                      <p className="font-medium">{selectedExam.academicYear}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Semestre</p>
                      <p className="font-medium">{selectedExam.semester}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Date</p>
                      <p className="font-medium flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {selectedExam.date}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Durée</p>
                      <p className="font-medium flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {selectedExam.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Coefficient</p>
                      <p className="font-medium flex items-center gap-2">
                        <Calculator className="h-4 w-4" />
                        {selectedExam.coefficient}
                      </p>
                    </div>
                    {selectedExam.room && (
                      <div>
                        <p className="text-muted-foreground">Salle</p>
                        <p className="font-medium flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {selectedExam.room}
                        </p>
                      </div>
                    )}
                    <div className="col-span-2">
                      <p className="text-muted-foreground">Élèves</p>
                      <p className="font-medium flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        {selectedExam.totalStudents} élèves
                      </p>
                    </div>
                    {selectedExam.notes && (
                      <div className="col-span-2">
                        <p className="text-muted-foreground">Notes</p>
                        <p className="font-medium">{selectedExam.notes}</p>
                      </div>
                    )}
                    <div className="col-span-2">
                      <p className="text-muted-foreground">Créée le</p>
                      <p className="font-medium">{selectedExam.createdAt}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline">Fermer</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>

      {/* Filtres personnalisés */}
      <div className="flex flex-wrap gap-2">
        <Select
          value={filters.academicYearId}
          onValueChange={(value) => setFilters({ ...filters, academicYearId: value })}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Année académique" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les années</SelectItem>
            {academicYears.map((year) => (
              <SelectItem key={year.id} value={year.id}>{year.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Select
          value={filters.semesterId}
          onValueChange={(value) => setFilters({ ...filters, semesterId: value })}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Semestre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les semestres</SelectItem>
            {semesters.map((semester) => (
              <SelectItem key={semester.id} value={semester.id}>{semester.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Select
          value={filters.classId}
          onValueChange={(value) => setFilters({ ...filters, classId: value })}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Classe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les classes</SelectItem>
            {classes.map((cls) => (
              <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Select
          value={filters.subjectId}
          onValueChange={(value) => setFilters({ ...filters, subjectId: value })}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Matière" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les matières</SelectItem>
            {subjects.map((subject) => (
              <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Select
          value={filters.status}
          onValueChange={(value) => setFilters({ ...filters, status: value })}
        >
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            <SelectItem value="scheduled">Programmée</SelectItem>
            <SelectItem value="completed">Terminée</SelectItem>
            <SelectItem value="draft">Brouillon</SelectItem>
          </SelectContent>
        </Select>
        
        {(filters.academicYearId || filters.semesterId || filters.classId || filters.subjectId || filters.status) && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setFilters({ academicYearId: '', semesterId: '', classId: '', subjectId: '', status: '' })}
          >
            Réinitialiser
          </Button>
        )}
      </div>

      <DataList
        data={filteredExams}
        columns={columns}
        searchKey="title"
        searchPlaceholder="Rechercher une composition..."
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucune composition trouvée"
        itemsPerPage={6}
      />
    </div>
  );
}

