import { useState, useMemo } from 'react';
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
  Award,
  Download,
  Upload,
  Calendar,
  TrendingUp,
  Eye,
  Edit,
  Trash2,
  Calculator,
  CheckCircle,
  XCircle,
  Save,
  FileText,
  Users,
  BookOpen,
  School,
  Clock,
  BarChart3,
  TrendingDown,
  Minus
} from 'lucide-react';

// Types
interface Student {
  id: string;
  firstName: string;
  lastName: string;
}

interface GradeEntry {
  id: string;
  title: string;
  type: 'assignment' | 'exam';
  class: string;
  classId: string;
  subject: string;
  subjectId: string;
  academicYear: string;
  academicYearId: string;
  semester: string;
  semesterId: string;
  date: string;
  coefficient: number;
  average: number | null;
  status: 'draft' | 'published';
  totalStudents: number;
  gradedStudents: number;
}

interface StudentGrade {
  studentId: string;
  studentFirstName: string;
  studentLastName: string;
  value: number | null;
  status: 'pending' | 'graded';
}

// Données mock - Années académiques
const academicYears = [
  { id: '1', name: '2024-2025', status: 'active' },
  { id: '2', name: '2023-2024', status: 'completed' },
];

const ACTIVE_YEAR_ID = '1';

// Données mock - Semestres
const semesters = [
  { id: '1', name: 'Semestre 1', academicYearId: '1', academicYear: '2024-2025' },
  { id: '2', name: 'Semestre 2', academicYearId: '1', academicYear: '2024-2025' },
  { id: '3', name: 'Semestre 1', academicYearId: '2', academicYear: '2023-2024' },
  { id: '4', name: 'Semestre 2', academicYearId: '2', academicYear: '2023-2024' },
];

// Données mock - Classes
const teacherClasses = [
  { id: '1', name: 'Terminale S1' },
  { id: '2', name: 'Terminale S2' },
  { id: '3', name: '1ère S1' },
  { id: '4', name: '2nde A' },
];

// Données mock - Matières
const teacherSubjects = [
  { id: '1', name: 'Mathématiques' },
];

// Générer des étudiants mock pour une classe
const generateStudents = (classId: string): Student[] => {
  const firstNames = ['Lucas', 'Emma', 'Hugo', 'Chloé', 'Arthur', 'Louise', 'Raphaël', 'Jade', 'Louis', 'Ambre', 'Gabriel', 'Alice', 'Maël', 'Rose', 'Simon', 'Inès', 'Thomas', 'Emma', 'Nathan', 'Léa'];
  const lastNames = ['Martin', 'Bernard', 'Dubois', 'Moreau', 'Lefebvre', 'Michel', 'Durand', 'Leroy', 'Rousseau', 'Blanc', 'García', 'Martinez', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Wilson', 'Taylor'];
  
  return firstNames.slice(0, 15 + parseInt(classId) * 2).map((firstName, index) => ({
    id: `${classId}-${index + 1}`,
    firstName,
    lastName: lastNames[index % lastNames.length],
  }));
};

// Données mock initiales des évaluations
const initialGradeEntries: GradeEntry[] = [
  { id: '1', title: 'Devoir Chapitre 5 - Algèbre', type: 'assignment', class: 'Terminale S1', classId: '1', subject: 'Mathématiques', subjectId: '1', academicYear: '2024-2025', academicYearId: '1', semester: 'Semestre 2', semesterId: '2', date: '05/02/2025', coefficient: 2, average: 12.5, status: 'published', totalStudents: 35, gradedStudents: 35 },
  { id: '2', title: 'Composition 1 - Algèbre', type: 'exam', class: 'Terminale S1', classId: '1', subject: 'Mathématiques', subjectId: '1', academicYear: '2024-2025', academicYearId: '1', semester: 'Semestre 2', semesterId: '2', date: '01/02/2025', coefficient: 3, average: 11.8, status: 'published', totalStudents: 35, gradedStudents: 35 },
  { id: '3', title: 'Devoir Maison - Géométrie', type: 'assignment', class: 'Terminale S2', classId: '2', subject: 'Mathématiques', subjectId: '1', academicYear: '2024-2025', academicYearId: '1', semester: 'Semestre 2', semesterId: '2', date: '08/02/2025', coefficient: 2, average: null, status: 'draft', totalStudents: 32, gradedStudents: 0 },
  { id: '4', title: 'Examen Rapide - Analyse', type: 'exam', class: '1ère S1', classId: '3', subject: 'Mathématiques', subjectId: '1', academicYear: '2024-2025', academicYearId: '1', semester: 'Semestre 2', semesterId: '2', date: '10/02/2025', coefficient: 1, average: 14.2, status: 'published', totalStudents: 38, gradedStudents: 38 },
  { id: '5', title: 'TP Noté - Statistiques', type: 'assignment', class: 'Terminale S1', classId: '1', subject: 'Mathématiques', subjectId: '1', academicYear: '2024-2025', academicYearId: '1', semester: 'Semestre 1', semesterId: '1', date: '15/12/2024', coefficient: 1, average: 13.5, status: 'published', totalStudents: 35, gradedStudents: 35 },
];

export default function TeacherGrades() {
  const [gradeEntries, setGradeEntries] = useState<GradeEntry[]>(initialGradeEntries);
  const [isGradeDialogOpen, setIsGradeDialogOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<GradeEntry | null>(null);
  const [studentGrades, setStudentGrades] = useState<StudentGrade[]>([]);
  
  // Filtres
  const [filters, setFilters] = useState({
    academicYearId: ACTIVE_YEAR_ID,
    semesterId: '',
    classId: '',
    subjectId: '',
    status: '',
  });

  // Calculer la moyenne
  const calculateAverage = (grades: StudentGrade[]): number | null => {
    const graded = grades.filter(g => g.value !== null);
    if (graded.length === 0) return null;
    const sum = graded.reduce((acc, g) => acc + (g.value || 0), 0);
    return Math.round((sum / graded.length) * 10) / 10;
  };

  const openGradeDialog = (entry: GradeEntry) => {
    setSelectedEntry(entry);
    const students = generateStudents(entry.classId);
    
    // Générer des notes aléatoires pour les entrées publiées, sinon vide
    const grades: StudentGrade[] = students.map(student => ({
      studentId: student.id,
      studentFirstName: student.firstName,
      studentLastName: student.lastName,
      value: entry.status === 'published' && entry.average !== null 
        ? Math.round((entry.average - 2 + Math.random() * 4) * 10) / 10
        : null,
      status: entry.status === 'published' ? 'graded' : 'pending'
    }));
    
    setStudentGrades(grades);
    setIsGradeDialogOpen(true);
  };

  const handleGradeChange = (studentId: string, value: string) => {
    const numValue = parseFloat(value);
    setStudentGrades(grades => 
      grades.map(g => 
        g.studentId === studentId 
          ? { 
              ...g, 
              value: isNaN(numValue) ? null : Math.max(0, Math.min(20, numValue)),
              status: value === '' ? 'pending' as const : 'graded' as const
            }
          : g
      )
    );
  };

  const handleSaveGrades = () => {
    if (!selectedEntry) return;
    
    const average = calculateAverage(studentGrades);
    
    const updatedEntries = gradeEntries.map(entry => 
      entry.id === selectedEntry.id 
        ? { 
            ...entry, 
            average,
            gradedStudents: studentGrades.filter(g => g.status === 'graded').length,
            status: 'published' as const
          }
        : entry
    );
    
    setGradeEntries(updatedEntries);
    setIsGradeDialogOpen(false);
    setSelectedEntry(null);
  };

  const handlePublishGrades = () => {
    if (!selectedEntry) return;
    
    const average = calculateAverage(studentGrades);
    
    const updatedEntries = gradeEntries.map(entry => 
      entry.id === selectedEntry.id 
        ? { 
            ...entry, 
            average,
            gradedStudents: studentGrades.filter(g => g.status === 'graded').length,
            status: 'published' as const
          }
        : entry
    );
    
    setGradeEntries(updatedEntries);
    setIsGradeDialogOpen(false);
    setSelectedEntry(null);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return <Badge variant="default">Publiée</Badge>;
      case 'draft':
        return <Badge variant="outline">Brouillon</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'exam':
        return <Badge variant="secondary">Composition</Badge>;
      case 'assignment':
        return <Badge variant="outline">Devoir</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const getAverageColor = (average: number | null) => {
    if (average === null) return 'text-muted-foreground';
    if (average >= 14) return 'text-green-600';
    if (average >= 10) return 'text-yellow-600';
    return 'text-red-600';
  };

  // Colonnes pour la liste
  const columns: Column<GradeEntry>[] = [
    {
      key: 'title',
      label: 'Évaluation',
      sortable: true,
      render: (entry) => (
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            entry.type === 'exam' ? 'bg-primary/10' : 'bg-blue-50'
          }`}>
            <Award className={`h-5 w-5 ${
              entry.type === 'exam' ? 'text-primary' : 'text-blue-600'
            }`} />
          </div>
          <div>
            <p className="font-medium">{entry.title}</p>
            <div className="flex gap-1 mt-1">
              {getTypeBadge(entry.type)}
              {getStatusBadge(entry.status)}
            </div>
          </div>
        </div>
      )
    },
    {
      key: 'class',
      label: 'Classe',
      sortable: true,
      render: (entry) => (
        <span className="text-sm">
          {entry.class}
        </span>
      )
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (entry) => (
        <span className="flex items-center gap-1 text-sm">
          <Calendar className="h-3 w-3" />
          {entry.date}
        </span>
      )
    },
    {
      key: 'coefficient',
      label: 'Coeff',
      sortable: true,
      render: (entry) => (
        <span className="flex items-center gap-1 font-medium">
          <Calculator className="h-3 w-3" />
          {entry.coefficient}
        </span>
      )
    },
    {
      key: 'average',
      label: 'Moyenne',
      sortable: true,
      render: (entry) => (
        <span className={`flex items-center gap-1 font-medium ${getAverageColor(entry.average)}`}>
          {entry.average !== null ? (
            <>
              <TrendingUp className="h-3 w-3" />
              {entry.average}/20
            </>
          ) : (
            <>
              <Minus className="h-3 w-3" />
              En cours
            </>
          )}
        </span>
      )
    },
    {
      key: 'gradedStudents',
      label: 'Notés',
      render: (entry) => (
        <span className="flex items-center gap-1">
          <CheckCircle className="h-3 w-3" />
          {entry.gradedStudents}/{entry.totalStudents}
        </span>
      )
    },
  ];

  // Options de filtres
  const filterOptions = [
    {
      key: 'semesterId',
      label: 'Semestre',
      options: semesters.filter(s => s.academicYearId === filters.academicYearId).map(s => ({ value: s.id, label: s.name }))
    },
    {
      key: 'classId',
      label: 'Classe',
      options: teacherClasses.map(c => ({ value: c.id, label: c.name }))
    },
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'published', label: 'Publiée' },
        { value: 'draft', label: 'Brouillon' },
      ]
    }
  ];

  // Filtrer les données
  const filteredEntries = gradeEntries.filter(e => {
    if (filters.academicYearId && e.academicYearId !== filters.academicYearId) return false;
    if (filters.semesterId && e.semesterId !== filters.semesterId) return false;
    if (filters.classId && e.classId !== filters.classId) return false;
    if (filters.subjectId && e.subjectId !== filters.subjectId) return false;
    if (filters.status && e.status !== filters.status) return false;
    return true;
  });

  // Item pour la grille
  const gridItem = (entry: GradeEntry) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${
            entry.type === 'exam' ? 'bg-primary/10' : 'bg-blue-50'
          }`}>
            <Award className={`h-6 w-6 ${
              entry.type === 'exam' ? 'text-primary' : 'text-blue-600'
            }`} />
          </div>
          <div>
            <h3 className="font-semibold truncate">{entry.title}</h3>
            <div className="flex gap-1 mt-1">
              {getTypeBadge(entry.type)}
              {getStatusBadge(entry.status)}
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <School className="h-3 w-3" />
          {entry.class}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          {entry.subject}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {entry.date}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calculator className="h-3 w-3" />
          Coefficient: {entry.coefficient}
        </span>
        <span className={`flex items-center gap-2 ${getAverageColor(entry.average)}`}>
          <TrendingUp className="h-3 w-3" />
          Moyenne: {entry.average !== null ? `${entry.average}/20` : 'En cours'}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-3 w-3" />
          {entry.gradedStudents}/{entry.totalStudents} notés
        </span>
      </div>
      <Button 
        variant="outline" 
        size="sm" 
        className="w-full gap-2" 
        onClick={() => openGradeDialog(entry)}
      >
        <FileText className="h-3 w-3" />
        {entry.status === 'draft' ? 'Saisir Notes' : 'Voir/Modifier Notes'}
      </Button>
    </div>
  );

  // Moyenne calculée en temps réel
  const currentAverage = useMemo(() => {
    if (studentGrades.length === 0) return null;
    return calculateAverage(studentGrades);
  }, [studentGrades]);

  const gradedCount = studentGrades.filter(g => g.status === 'graded').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Notes</h1>
        <p className="text-muted-foreground">
          Saisissez et gérez les notes de vos élèves
        </p>
      </div>

      {/* Filtres personnalisés */}
      <div className="flex flex-wrap gap-2">
        <Select
          value={filters.academicYearId}
          onValueChange={(value) => setFilters({ ...filters, academicYearId: value, semesterId: '' })}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Année académique" />
          </SelectTrigger>
          <SelectContent>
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
            {semesters.filter(s => s.academicYearId === filters.academicYearId).map((semester) => (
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
            {teacherClasses.map((cls) => (
              <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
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
            <SelectItem value="published">Publiée</SelectItem>
            <SelectItem value="draft">Brouillon</SelectItem>
          </SelectContent>
        </Select>
        
        {(filters.academicYearId || filters.semesterId || filters.classId || filters.status) && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setFilters({ academicYearId: ACTIVE_YEAR_ID, semesterId: '', classId: '', subjectId: '', status: '' })}
          >
            Réinitialiser
          </Button>
        )}
      </div>

      <DataList
        data={filteredEntries}
        columns={columns}
        searchKey="title"
        searchPlaceholder="Rechercher une évaluation..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucune évaluation trouvée"
        itemsPerPage={6}
      />

      {/* Dialog pour saisir les notes */}
      <Dialog open={isGradeDialogOpen} onOpenChange={setIsGradeDialogOpen}>
        <DialogContent className="sm:max-w-[800px] max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>{selectedEntry?.title}</DialogTitle>
            <DialogDescription>
              {selectedEntry?.class} - {selectedEntry?.subject} - Coefficient: {selectedEntry?.coefficient}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Moyenne</p>
                      <p className={`text-xl font-bold ${getAverageColor(currentAverage)}`}>
                        {currentAverage !== null ? `${currentAverage}/20` : '-'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Notés</p>
                      <p className="text-xl font-bold">{gradedCount}/{studentGrades.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Date</p>
                      <p className="text-xl font-bold">{selectedEntry?.date}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tableau des notes */}
            <div className="border rounded-lg overflow-hidden max-h-[400px] overflow-y-auto">
              <table className="w-full">
                <thead className="bg-muted/50 sticky top-0">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">Nom</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Prénom</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Note</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {studentGrades.map((grade, index) => (
                    <tr key={grade.studentId} className={index % 2 === 0 ? 'bg-muted/20' : ''}>
                      <td className="px-4 py-2">{grade.studentLastName}</td>
                      <td className="px-4 py-2">{grade.studentFirstName}</td>
                      <td className="px-4 py-2">
                        <Input
                          type="number"
                          min="0"
                          max="20"
                          step="0.1"
                          value={grade.value !== null ? grade.value : ''}
                          onChange={(e) => handleGradeChange(grade.studentId, e.target.value)}
                          className="w-24 h-8"
                          placeholder="-/20"
                        />
                      </td>
                      <td className="px-4 py-2">
                        {grade.status === 'graded' ? (
                          <Badge variant="default" className="bg-green-600">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Noté
                          </Badge>
                        ) : (
                          <Badge variant="outline">
                            <Minus className="h-3 w-3 mr-1" />
                            En attente
                          </Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <DialogFooter className="flex-row justify-between sm:justify-between">
            <div className="text-sm text-muted-foreground">
              {gradedCount}/{studentGrades.length} élèves notés
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsGradeDialogOpen(false)}>
                Annuler
              </Button>
              <Button 
                variant="outline"
                onClick={handleSaveGrades}
                disabled={gradedCount === 0}
              >
                <Save className="h-3 w-3 mr-1" />
                Sauvegarder
              </Button>
              <Button onClick={handlePublishGrades} disabled={gradedCount === 0}>
                <Upload className="h-3 w-3 mr-1" />
                Sauvegarder & Publier
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

