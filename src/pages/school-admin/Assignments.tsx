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
import { Card, CardContent } from '@/components/ui/card';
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
  ClipboardList,
  Plus,
  Edit,
  Trash2,
  Calendar,
  FileText,
  Users,
  BookOpen,
  Clock,
  CheckCircle,
  Eye,
  Calculator,
  School,
  CalendarDays
} from 'lucide-react';

// Types
interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  subjectId: string;
  class: string;
  classId: string;
  academicYear: string;
  academicYearId: string;
  semester: string;
  semesterId: string;
  dueDate: string;
  coefficient: number;
  status: 'active' | 'draft' | 'archived';
  submissions: number;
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
const initialAssignments: Assignment[] = [
  {
    id: '1',
    title: 'Exercices Chapitre 5 - Algèbre',
    description: 'Série d\'exercices sur les équations différentielles et les suites numériques.',
    subject: 'Mathématiques',
    subjectId: '1',
    class: 'Terminale S1',
    classId: '1',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 2',
    semesterId: '2',
    dueDate: '10/02/2025',
    coefficient: 2,
    status: 'active',
    submissions: 20,
    totalStudents: 35,
    createdAt: '01/02/2025',
  },
  {
    id: '2',
    title: 'Devoir Maison - Géométrie',
    description: 'Problèmes de géométrie dans l\'espace à rendre pour la rentrée.',
    subject: 'Mathématiques',
    subjectId: '1',
    class: 'Terminale S2',
    classId: '2',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 2',
    semesterId: '2',
    dueDate: '15/02/2025',
    coefficient: 3,
    status: 'active',
    submissions: 15,
    totalStudents: 32,
    createdAt: '03/02/2025',
  },
  {
    id: '3',
    title: 'Analyse - Limites et continuité',
    description: 'Exercices sur les limites de fonctions et le théorème des valeurs intermédiaires.',
    subject: 'Mathématiques',
    subjectId: '1',
    class: '1ère S1',
    classId: '3',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 2',
    semesterId: '2',
    dueDate: '18/02/2025',
    coefficient: 2,
    status: 'draft',
    submissions: 0,
    totalStudents: 38,
    createdAt: '05/02/2025',
  },
  {
    id: '4',
    title: 'Composition de Physique',
    description: 'Évaluation sur les lois de Newton et la cinématique.',
    subject: 'Physique',
    subjectId: '3',
    class: 'Terminale S1',
    classId: '1',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 1',
    semesterId: '1',
    dueDate: '20/12/2024',
    coefficient: 3,
    status: 'archived',
    submissions: 32,
    totalStudents: 35,
    createdAt: '01/12/2024',
  },
  {
    id: '5',
    title: 'TP Chimie Organique',
    description: 'Travaux pratiques sur les groupes fonctionnels.',
    subject: 'Physique',
    subjectId: '3',
    class: '1ère S1',
    classId: '3',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 2',
    semesterId: '2',
    dueDate: '25/02/2025',
    coefficient: 1,
    status: 'active',
    submissions: 10,
    totalStudents: 38,
    createdAt: '08/02/2025',
  },
  {
    id: '6',
    title: 'Dissertation - Les Lumières',
    description: 'Rédaction d\'une dissertation sur le mouvement des Lumières au XVIIIe siècle.',
    subject: 'Français',
    subjectId: '2',
    class: 'Terminale S1',
    classId: '1',
    academicYear: '2024-2025',
    academicYearId: '1',
    semester: 'Semestre 1',
    semesterId: '1',
    dueDate: '15/01/2025',
    coefficient: 2,
    status: 'archived',
    submissions: 30,
    totalStudents: 35,
    createdAt: '20/12/2024',
  },
];

export default function SchoolAssignments() {
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDrawerOpen, setIsViewDrawerOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [assignmentToDelete, setAssignmentToDelete] = useState<Assignment | null>(null);
  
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
    description: '',
    subjectId: '',
    classId: '',
    academicYearId: '',
    semesterId: '',
    dueDate: '',
    coefficient: '2',
  });

  // Obtenir les semestres filtrés par année académique
  const getFilteredSemesters = () => {
    if (!formData.academicYearId) return semesters;
    return semesters.filter(s => s.academicYearId === formData.academicYearId);
  };

  const handleAddAssignment = () => {
    const subject = subjects.find(s => s.id === formData.subjectId);
    const cls = classes.find(c => c.id === formData.classId);
    const year = academicYears.find(y => y.id === formData.academicYearId);
    const semester = semesters.find(s => s.id === formData.semesterId);
    
    const newAssignment: Assignment = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      subject: subject?.name || '',
      subjectId: formData.subjectId,
      class: cls?.name || '',
      classId: formData.classId,
      academicYear: year?.name || '',
      academicYearId: formData.academicYearId,
      semester: semester?.name || '',
      semesterId: formData.semesterId,
      dueDate: formData.dueDate,
      coefficient: parseInt(formData.coefficient),
      status: 'draft',
      submissions: 0,
      totalStudents: cls ? 35 : 0,
      createdAt: new Date().toLocaleDateString('fr-FR'),
    };
    
    setAssignments([newAssignment, ...assignments]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditAssignment = () => {
    if (!selectedAssignment) return;
    const subject = subjects.find(s => s.id === formData.subjectId);
    const cls = classes.find(c => c.id === formData.classId);
    const year = academicYears.find(y => y.id === formData.academicYearId);
    const semester = semesters.find(s => s.id === formData.semesterId);
    
    const updatedAssignments = assignments.map(a => 
      a.id === selectedAssignment.id 
        ? {
            ...a,
            title: formData.title,
            description: formData.description,
            subject: subject?.name || a.subject,
            subjectId: formData.subjectId,
            class: cls?.name || a.class,
            classId: formData.classId,
            academicYear: year?.name || a.academicYear,
            academicYearId: formData.academicYearId,
            semester: semester?.name || a.semester,
            semesterId: formData.semesterId,
            dueDate: formData.dueDate,
            coefficient: parseInt(formData.coefficient),
          }
        : a
    );
    setAssignments(updatedAssignments);
    setIsEditDialogOpen(false);
    setSelectedAssignment(null);
    resetForm();
  };

  const handleDeleteAssignment = () => {
    if (!assignmentToDelete) return;
    setAssignments(assignments.filter(a => a.id !== assignmentToDelete.id));
    setAssignmentToDelete(null);
  };

  const handleActivateAssignment = (assignment: Assignment) => {
    const updatedAssignments = assignments.map(a => 
      a.id === assignment.id ? { ...a, status: 'active' as const } : a
    );
    setAssignments(updatedAssignments);
  };

  const handleArchiveAssignment = (assignment: Assignment) => {
    const updatedAssignments = assignments.map(a => 
      a.id === assignment.id ? { ...a, status: 'archived' as const } : a
    );
    setAssignments(updatedAssignments);
  };

  const openEditDialog = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setFormData({
      title: assignment.title,
      description: assignment.description,
      subjectId: assignment.subjectId,
      classId: assignment.classId,
      academicYearId: assignment.academicYearId,
      semesterId: assignment.semesterId,
      dueDate: assignment.dueDate,
      coefficient: assignment.coefficient.toString(),
    });
    setIsEditDialogOpen(true);
  };

  const openViewDrawer = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setIsViewDrawerOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      subjectId: '',
      classId: '',
      academicYearId: '',
      semesterId: '',
      dueDate: '',
      coefficient: '2',
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default">Actif</Badge>;
      case 'draft':
        return <Badge variant="outline">Brouillon</Badge>;
      case 'archived':
        return <Badge variant="secondary">Archivé</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  // Colonnes pour la liste
  const columns: Column<Assignment>[] = [
    {
      key: 'title',
      label: 'Devoir',
      sortable: true,
      render: (assignment) => (
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            assignment.status === 'active' ? 'bg-primary/10' : assignment.status === 'archived' ? 'bg-muted' : 'bg-blue-50'
          }`}>
            <ClipboardList className={`h-5 w-5 ${
              assignment.status === 'active' ? 'text-primary' : assignment.status === 'archived' ? 'text-muted-foreground' : 'text-blue-600'
            }`} />
          </div>
          <div>
            <p className="font-medium">{assignment.title}</p>
            <p className="text-xs text-muted-foreground">{assignment.class} - {assignment.subject}</p>
          </div>
        </div>
      )
    },
    {
      key: 'academicYear',
      label: 'Période',
      sortable: true,
      render: (assignment) => (
        <div className="text-sm">
          <p className="font-medium">{assignment.academicYear}</p>
          <p className="text-muted-foreground">{assignment.semester}</p>
        </div>
      )
    },
    {
      key: 'dueDate',
      label: 'Date limite',
      sortable: true,
      render: (assignment) => (
        <span className="flex items-center gap-1 text-sm">
          <Calendar className="h-3 w-3" />
          {assignment.dueDate}
        </span>
      )
    },
    {
      key: 'coefficient',
      label: 'Coeff',
      sortable: true,
      render: (assignment) => (
        <span className="flex items-center gap-1 font-medium">
          <Calculator className="h-3 w-3" />
          {assignment.coefficient}
        </span>
      )
    },
    {
      key: 'submissions',
      label: 'Rendus',
      sortable: true,
      render: (assignment) => (
        <span className="flex items-center gap-1">
          <CheckCircle className="h-3 w-3" />
          {assignment.submissions}/{assignment.totalStudents}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (assignment) => getStatusBadge(assignment.status)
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
        { value: 'active', label: 'Actif' },
        { value: 'draft', label: 'Brouillon' },
        { value: 'archived', label: 'Archivé' },
      ]
    }
  ];

  // Filtrer les données
  const filteredAssignments = assignments.filter(a => {
    if (filters.academicYearId && a.academicYearId !== filters.academicYearId) return false;
    if (filters.semesterId && a.semesterId !== filters.semesterId) return false;
    if (filters.classId && a.classId !== filters.classId) return false;
    if (filters.subjectId && a.subjectId !== filters.subjectId) return false;
    if (filters.status && a.status !== filters.status) return false;
    return true;
  });

  // Item pour la grille
  const gridItem = (assignment: Assignment) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${
            assignment.status === 'active' ? 'bg-primary/10' : assignment.status === 'archived' ? 'bg-muted' : 'bg-blue-50'
          }`}>
            <ClipboardList className={`h-6 w-6 ${
              assignment.status === 'active' ? 'text-primary' : assignment.status === 'archived' ? 'text-muted-foreground' : 'text-blue-600'
            }`} />
          </div>
          <div>
            <h3 className="font-semibold truncate">{assignment.title}</h3>
            {getStatusBadge(assignment.status)}
          </div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          {assignment.subject}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <School className="h-3 w-3" />
          {assignment.class}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <CalendarDays className="h-3 w-3" />
          {assignment.academicYear} - {assignment.semester}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          Échéance: {assignment.dueDate}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calculator className="h-3 w-3" />
          Coefficient: {assignment.coefficient}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <CheckCircle className="h-3 w-3" />
          {assignment.submissions}/{assignment.totalStudents} rendus
        </span>
      </div>
      <div className="flex gap-2 pt-2">
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openViewDrawer(assignment)}>
          <Eye className="h-3 w-3" />
          Détails
        </Button>
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openEditDialog(assignment)}>
          <Edit className="h-3 w-3" />
          Modifier
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setAssignmentToDelete(assignment)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer le devoir</AlertDialogTitle>
              <AlertDialogDescription>
                Êtes-vous sûr de vouloir supprimer le devoir "{assignment.title}" ? Cette action est irréversible.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteAssignment} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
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
          <h1 className="text-2xl font-bold tracking-tight">Devoirs</h1>
          <p className="text-muted-foreground">
            Gérez les devoirs et exercices de l'école
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="h-4 w-4" />
              Nouveau Devoir
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Créer un nouveau devoir</DialogTitle>
              <DialogDescription>
                Définissez les paramètres du devoir
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                <Label htmlFor="title">Titre du devoir</Label>
                <Input 
                  id="title" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Ex: Exercices Chapitre 5"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Description du devoir..."
                  rows={3}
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
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Date limite</Label>
                  <Input 
                    id="dueDate" 
                    value={formData.dueDate}
                    onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                    placeholder="JJ/MM/AAAA"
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
              <Button 
                onClick={handleAddAssignment} 
                disabled={!formData.title || !formData.subjectId || !formData.classId || !formData.academicYearId || !formData.semesterId || !formData.dueDate}
              >
                Créer le devoir
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Modifier le devoir</DialogTitle>
              <DialogDescription>
                Modifiez les paramètres du devoir
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                <Label htmlFor="editTitle">Titre du devoir</Label>
                <Input 
                  id="editTitle" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editDescription">Description</Label>
                <Textarea 
                  id="editDescription" 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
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
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editDueDate">Date limite</Label>
                  <Input 
                    id="editDueDate" 
                    value={formData.dueDate}
                    onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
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
              {selectedAssignment && (
                <div className="space-y-2">
                  <Label>Statut</Label>
                  <div className="flex gap-2">
                    {selectedAssignment.status === 'draft' && (
                      <Button type="button" size="sm" onClick={() => {
                        if (selectedAssignment) {
                          const updated = assignments.map(a => 
                            a.id === selectedAssignment.id ? { ...a, status: 'active' as const } : a
                          );
                          setAssignments(updated);
                          setIsEditDialogOpen(false);
                        }
                      }}>
                        Activer
                      </Button>
                    )}
                    {selectedAssignment.status === 'active' && (
                      <Button type="button" variant="outline" size="sm" onClick={() => {
                        if (selectedAssignment) {
                          const updated = assignments.map(a => 
                            a.id === selectedAssignment.id ? { ...a, status: 'archived' as const } : a
                          );
                          setAssignments(updated);
                          setIsEditDialogOpen(false);
                        }
                      }}>
                        Archiver
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Annuler</Button>
              <Button 
                onClick={handleEditAssignment} 
                disabled={!formData.title || !formData.subjectId || !formData.classId || !formData.academicYearId || !formData.semesterId || !formData.dueDate}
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
              <DrawerTitle>{selectedAssignment?.title}</DrawerTitle>
              <DrawerDescription>
                Détails du devoir
              </DrawerDescription>
            </DrawerHeader>
            <div className="px-4 pb-4">
              {selectedAssignment && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    {getStatusBadge(selectedAssignment.status)}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Matière</p>
                      <p className="font-medium flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        {selectedAssignment.subject}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Classe</p>
                      <p className="font-medium flex items-center gap-2">
                        <School className="h-4 w-4" />
                        {selectedAssignment.class}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Année académique</p>
                      <p className="font-medium">{selectedAssignment.academicYear}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Semestre</p>
                      <p className="font-medium">{selectedAssignment.semestre}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Date limite</p>
                      <p className="font-medium flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {selectedAssignment.dueDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Coefficient</p>
                      <p className="font-medium flex items-center gap-2">
                        <Calculator className="h-4 w-4" />
                        {selectedAssignment.coefficient}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-muted-foreground">Soumissions</p>
                      <p className="font-medium flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        {selectedAssignment.submissions} / {selectedAssignment.totalStudents} élèves ont soumis
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-muted-foreground">Description</p>
                      <p className="font-medium">{selectedAssignment.description || 'Aucune description'}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-muted-foreground">Créé le</p>
                      <p className="font-medium">{selectedAssignment.createdAt}</p>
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
            <SelectItem value="active">Actif</SelectItem>
            <SelectItem value="draft">Brouillon</SelectItem>
            <SelectItem value="archived">Archivé</SelectItem>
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
        data={filteredAssignments}
        columns={columns}
        searchKey="title"
        searchPlaceholder="Rechercher un devoir..."
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucun devoir trouvé"
        itemsPerPage={6}
      />
    </div>
  );
}

