import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
  GraduationCap,
  Plus,
  Mail,
  Edit,
  Trash2,
  TrendingUp,
  School,
  User,
  Phone,
  Calendar,
  CreditCard,
  Download,
  Users,
  ChevronLeft,
  ChevronRight,
  List,
  Grid
} from 'lucide-react';

interface Student {
  id: string;
  name: string;
  firstName: string;
  email: string;
  phone: string;
  class: string;
  classId: string;
  status: string;
  average: number;
  enrollmentYear: string;
  parentName: string;
  parentPhone: string;
}

const initialStudents: Student[] = [
  { id: '1', name: 'Fall', firstName: 'Oumar', email: 'oumar.fall@eleve.sn', phone: '+221 77 111 22 33', class: 'Terminale S1', classId: '1', status: 'active', average: 14.5, enrollmentYear: '2024-2025', parentName: 'Mamadou Fall', parentPhone: '+221 77 111 22 34' },
  { id: '2', name: 'Diop', firstName: 'Aïssatou', email: 'aissatou.diop@eleve.sn', phone: '+221 78 222 33 44', class: '1ère S1', classId: '3', status: 'active', average: 16.2, enrollmentYear: '2024-2025', parentName: 'Cheikh Diop', parentPhone: '+221 78 222 33 45' },
  { id: '3', name: 'Barry', firstName: 'Mamadou', email: 'mamadou.barry@eleve.sn', phone: '+221 76 333 44 55', class: '2nde A', classId: '4', status: 'active', average: 12.8, enrollmentYear: '2024-2025', parentName: 'Ali Barry', parentPhone: '+221 76 333 44 56' },
  { id: '4', name: 'Ndiaye', firstName: 'Fatou', email: 'fatou.ndiaye@eleve.sn', phone: '+221 75 444 55 66', class: '3ème A', classId: '5', status: 'inactive', average: 15.0, enrollmentYear: '2023-2024', parentName: 'Ibrahima Ndiaye', parentPhone: '+221 75 444 55 67' },
  { id: '5', name: 'Sy', firstName: 'Ibrahima', email: 'ibrahima.sy@eleve.sn', phone: '+221 70 555 66 77', class: 'Terminale S2', classId: '2', status: 'active', average: 13.7, enrollmentYear: '2024-2025', parentName: 'Ousmane Sy', parentPhone: '+221 70 555 66 78' },
  { id: '6', name: 'Diallo', firstName: 'Mariama', email: 'mariama.diallo@eleve.sn', phone: '+221 76 666 77 88', class: '1ère S1', classId: '3', status: 'active', average: 14.2, enrollmentYear: '2024-2025', parentName: 'Moussa Diallo', parentPhone: '+221 76 666 77 89' },
  { id: '7', name: 'Touré', firstName: 'Ousmane', email: 'ousmane.toure@eleve.sn', phone: '+221 77 888 99 00', class: 'Terminale S1', classId: '1', status: 'active', average: 11.5, enrollmentYear: '2024-2025', parentName: 'Mamadou Touré', parentPhone: '+221 77 888 99 01' },
  { id: '8', name: 'Sall', firstName: 'Moussa', email: 'moussa.sall@eleve.sn', phone: '+221 70 111 22 33', class: '2nde A', classId: '4', status: 'active', average: 13.8, enrollmentYear: '2024-2025', parentName: 'Cheikh Sall', parentPhone: '+221 70 111 22 34' },
  { id: '9', name: 'Diop', firstName: 'Cheikh', email: 'cheikh.diop@eleve.sn', phone: '+221 77 222 33 44', class: 'Terminale S1', classId: '1', status: 'active', average: 15.5, enrollmentYear: '2024-2025', parentName: 'Moussa Diop', parentPhone: '+221 77 222 33 45' },
  { id: '10', name: 'Ndiaye', firstName: 'Moussa', email: 'moussa.ndiaye@eleve.sn', phone: '+221 76 333 44 55', class: '1ère S1', classId: '3', status: 'active', average: 12.3, enrollmentYear: '2024-2025', parentName: 'Ali Ndiaye', parentPhone: '+221 76 333 44 56' },
  { id: '11', name: 'Ba', firstName: 'Amadou', email: 'amadou.ba@eleve.sn', phone: '+221 77 444 55 66', class: 'Terminale S1', classId: '1', status: 'active', average: 14.8, enrollmentYear: '2024-2025', parentName: 'Mamadou Ba', parentPhone: '+221 77 444 55 67' },
  { id: '12', name: 'Sow', firstName: 'Moussa', email: 'moussa.sow@eleve.sn', phone: '+221 78 555 66 77', class: 'Terminale S1', classId: '1', status: 'active', average: 13.2, enrollmentYear: '2024-2025', parentName: 'Ali Sow', parentPhone: '+221 78 555 66 78' },
  { id: '13', name: 'Camara', firstName: 'Oumou', email: 'oumou.camara@eleve.sn', phone: '+221 76 666 77 88', class: 'Terminale S1', classId: '1', status: 'active', average: 16.0, enrollmentYear: '2024-2025', parentName: 'Moussa Camara', parentPhone: '+221 76 666 77 89' },
  { id: '14', name: 'Thiam', firstName: 'Mamadou', email: 'mamadou.thiam@eleve.sn', phone: '+221 75 777 88 99', class: 'Terminale S1', classId: '1', status: 'active', average: 11.8, enrollmentYear: '2024-2025', parentName: 'Ali Thiam', parentPhone: '+221 75 777 88 00' },
  { id: '15', name: 'Ka', firstName: 'Aïda', email: 'aida.ka@eleve.sn', phone: '+221 70 888 99 00', class: 'Terminale S1', classId: '1', status: 'inactive', average: 10.5, enrollmentYear: '2024-2025', parentName: 'Moussa Ka', parentPhone: '+221 70 888 99 01' },
];

const classes = [
  { id: '1', name: 'Terminale S1', students: 3 },
  { id: '2', name: 'Terminale S2', students: 1 },
  { id: '3', name: '1ère S1', students: 3 },
  { id: '4', name: '2nde A', students: 2 },
  { id: '5', name: '3ème A', students: 1 },
  { id: '6', name: '4ème B', students: 0 },
];

export default function Students() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [selectedClassId, setSelectedClassId] = useState<string>('1');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isCardDialogOpen, setIsCardDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [formData, setFormData] = useState({
    name: '',
    firstName: '',
    email: '',
    phone: '',
    classId: '',
    parentName: '',
    parentPhone: '',
  });

  // Filter students by selected class and status
  const filteredStudents = useMemo(() => {
    let result = students.filter(s => s.classId === selectedClassId);
    
    if (statusFilter !== 'all') {
      result = result.filter(s => s.status === statusFilter);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.firstName.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query)
      );
    }
    return result;
  }, [students, selectedClassId, statusFilter, searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredStudents.slice(start, start + itemsPerPage);
  }, [filteredStudents, currentPage]);

  const selectedClass = classes.find(c => c.id === selectedClassId);
  const classStudents = students.filter(s => s.classId === selectedClassId);

  const classAverage = classStudents.length > 0
    ? (classStudents.reduce((sum, s) => sum + s.average, 0) / classStudents.length).toFixed(1)
    : '0';

  const handleAddStudent = () => {
    const newStudent: Student = {
      id: Date.now().toString(),
      name: formData.name,
      firstName: formData.firstName,
      email: formData.email,
      phone: formData.phone,
      class: classes.find(c => c.id === formData.classId)?.name || '',
      classId: formData.classId,
      status: 'active',
      average: 0,
      enrollmentYear: '2024-2025',
      parentName: formData.parentName,
      parentPhone: formData.parentPhone,
    };
    setStudents([...students, newStudent]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditStudent = () => {
    if (!selectedStudent) return;
    const updatedStudents = students.map(s => 
      s.id === selectedStudent.id 
        ? {
            ...s,
            name: formData.name,
            firstName: formData.firstName,
            email: formData.email,
            phone: formData.phone,
            class: classes.find(c => c.id === formData.classId)?.name || s.class,
            classId: formData.classId,
            parentName: formData.parentName,
            parentPhone: formData.parentPhone,
          }
        : s
    );
    setStudents(updatedStudents);
    setIsEditDialogOpen(false);
    setSelectedStudent(null);
    resetForm();
  };

  const handleDeleteStudent = () => {
    if (!studentToDelete) return;
    setStudents(students.filter(s => s.id !== studentToDelete.id));
    setStudentToDelete(null);
  };

  const openEditDialog = (student: Student) => {
    setSelectedStudent(student);
    setFormData({
      name: student.name,
      firstName: student.firstName,
      email: student.email,
      phone: student.phone,
      classId: student.classId,
      parentName: student.parentName,
      parentPhone: student.parentPhone,
    });
    setIsEditDialogOpen(true);
  };

  const openCardDialog = (student: Student) => {
    setSelectedStudent(student);
    setIsCardDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      firstName: '',
      email: '',
      phone: '',
      classId: '',
      parentName: '',
      parentPhone: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Élèves</h1>
          <p className="text-muted-foreground">
            Gérez les élèves de l'école
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="h-4 w-4" />
              Nouvel Élève
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Ajouter un nouvel élève</DialogTitle>
              <DialogDescription>
                Remplissez les informations de l'élève
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input 
                    id="firstName" 
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    placeholder="Prénom"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Nom</Label>
                  <Input 
                    id="name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Nom"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="email@eleve.sn"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input 
                  id="phone" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="+221 77 xxx xx xx"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="class">Classe</Label>
                <Select value={formData.classId} onValueChange={(value) => setFormData({...formData, classId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une classe" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="parentName">Nom du parent</Label>
                  <Input 
                    id="parentName" 
                    value={formData.parentName}
                    onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                    placeholder="Nom du parent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parentPhone">Téléphone parent</Label>
                  <Input 
                    id="parentPhone" 
                    value={formData.parentPhone}
                    onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
                    placeholder="+221 77 xxx xx xx"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleAddStudent} disabled={!formData.name || !formData.firstName || !formData.classId}>
                Ajouter l'élève
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Modifier l'élève</DialogTitle>
              <DialogDescription>
                Modifiez les informations de l'élève
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editFirstName">Prénom</Label>
                  <Input 
                    id="editFirstName" 
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editName">Nom</Label>
                  <Input 
                    id="editName" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editEmail">Email</Label>
                <Input 
                  id="editEmail" 
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editPhone">Téléphone</Label>
                <Input 
                  id="editPhone" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editClass">Classe</Label>
                <Select value={formData.classId} onValueChange={(value) => setFormData({...formData, classId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une classe" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editParentName">Nom du parent</Label>
                  <Input 
                    id="editParentName" 
                    value={formData.parentName}
                    onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editParentPhone">Téléphone parent</Label>
                  <Input 
                    id="editParentPhone" 
                    value={formData.parentPhone}
                    onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleEditStudent} disabled={!formData.name || !formData.firstName || !formData.classId}>
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={isCardDialogOpen} onOpenChange={setIsCardDialogOpen}>
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle>Carte Élève</DialogTitle>
            </DialogHeader>
            {selectedStudent && (
              <div className="flex flex-col items-center">
                <Card className="w-full shadow-lg border-2 border-primary/20">
                  <CardHeader className="text-center pb-2">
                    <div className="flex justify-center mb-2">
                      <Avatar className="h-20 w-20">
                        <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                          {selectedStudent.firstName[0]}{selectedStudent.name[0]}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    <CardTitle className="text-xl">{selectedStudent.firstName} {selectedStudent.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{selectedStudent.class}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-center">
                      <div className="w-32 h-32 bg-white border-2 border-black flex items-center justify-center">
                        <div className="grid grid-cols-5 gap-1 p-2">
                          {Array.from({ length: 25 }).map((_, i) => (
                            <div 
                              key={i} 
                              className={`w-4 h-4 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Matricule:</span>
                        <span className="font-medium">EDU-{selectedStudent.id.padStart(6, '0')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Année:</span>
                        <span className="font-medium">{selectedStudent.enrollmentYear}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Moyenne:</span>
                        <span className="font-medium">{selectedStudent.average}/20</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Button className="mt-4 gap-2" variant="outline">
                  <Download className="h-4 w-4" />
                  Télécharger la carte
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="flex-1">
          <Input 
            placeholder="Rechercher un élève..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="max-w-sm"
          />
        </div>
        <div className="flex gap-2">
          <Select value={selectedClassId} onValueChange={(v) => { setSelectedClassId(v); setCurrentPage(1); }}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Classe" />
            </SelectTrigger>
            <SelectContent>
              {classes.map((cls) => (
                <SelectItem key={cls.id} value={cls.id}>
                  {cls.name} ({students.filter(s => s.classId === cls.id).length})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setCurrentPage(1); }}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="active">Actif</SelectItem>
              <SelectItem value="inactive">Inactif</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex border rounded-md">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Class Info Card */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <School className="h-5 w-5" />
            {selectedClass?.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{classStudents.length}</p>
                <p className="text-sm text-muted-foreground">Élèves</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{classAverage}/20</p>
                <p className="text-sm text-muted-foreground">Moyenne</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{classStudents.filter(s => s.email).length}</p>
                <p className="text-sm text-muted-foreground">Avec email</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{classStudents.filter(s => s.status === 'active').length}</p>
                <p className="text-sm text-muted-foreground">Actifs</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students View - Grid or List */}
      {filteredStudents.length === 0 ? (
        <Card className="shadow-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Aucun élève trouvé dans cette classe</p>
          </CardContent>
        </Card>
      ) : viewMode === 'grid' ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginatedStudents.map((student) => (
              <Card key={student.id} className="shadow-card hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                          {student.firstName[0]}{student.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{student.firstName} {student.name}</h3>
                        <Badge variant={student.status === 'active' ? 'secondary' : 'outline'}>
                          {student.status === 'active' ? 'Actif' : 'Inactif'}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Mail className="h-3 w-3" />
                        {student.email}
                      </span>
                      <span className={`flex items-center gap-2 ${student.average >= 14 ? 'text-green-600' : student.average >= 10 ? '' : 'text-red-600'}`}>
                        <TrendingUp className="h-3 w-3" />
                        Moyenne: {student.average}/20
                      </span>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openCardDialog(student)}>
                        <CreditCard className="h-3 w-3" />
                        Carte
                      </Button>
                      <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openEditDialog(student)}>
                        <Edit className="h-3 w-3" />
                        Modifier
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setStudentToDelete(student)}>
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Supprimer l'élève</AlertDialogTitle>
                            <AlertDialogDescription>
                              Êtes-vous sûr de vouloir supprimer {student.firstName} {student.name} ?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Annuler</AlertDialogCancel>
                            <AlertDialogAction onClick={handleDeleteStudent} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                              Supprimer
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              {(currentPage - 1) * itemsPerPage + 1} à {Math.min(currentPage * itemsPerPage, filteredStudents.length)} sur {filteredStudents.length} élèves
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <Button
                  key={page}
                  variant={currentPage === page ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </>
      ) : (
        <>
          <Card className="shadow-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Élève</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Téléphone</TableHead>
                  <TableHead>Classe</TableHead>
                  <TableHead>Moyenne</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {student.firstName[0]}{student.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{student.firstName} {student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.parentName}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>{student.phone}</TableCell>
                    <TableCell>{student.class}</TableCell>
                    <TableCell>
                      <span className={student.average >= 14 ? 'text-green-600' : student.average >= 10 ? '' : 'text-red-600'}>
                        {student.average}/20
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={student.status === 'active' ? 'secondary' : 'outline'}>
                        {student.status === 'active' ? 'Actif' : 'Inactif'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => openCardDialog(student)}>
                          <CreditCard className="h-3 w-3 mr-1" />
                          Carte
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => openEditDialog(student)}>
                          <Edit className="h-3 w-3 mr-1" />
                          Modifier
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setStudentToDelete(student)}>
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Supprimer l'élève</AlertDialogTitle>
                              <AlertDialogDescription>
                                Êtes-vous sûr de vouloir supprimer {student.firstName} {student.name} ?
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Annuler</AlertDialogCancel>
                              <AlertDialogAction onClick={handleDeleteStudent} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                Supprimer
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          {/* Pagination */}
          <div className="flex items-center justify-between pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              {(currentPage - 1) * itemsPerPage + 1} à {Math.min(currentPage * itemsPerPage, filteredStudents.length)} sur {filteredStudents.length} élèves
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <Button
                  key={page}
                  variant={currentPage === page ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

