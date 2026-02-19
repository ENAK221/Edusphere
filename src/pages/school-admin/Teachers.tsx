import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
  Users,
  Plus,
  Mail,
  Phone,
  Edit,
  Trash2,
  BookOpen
} from 'lucide-react';

interface Teacher {
  id: string;
  name: string;
  firstName: string;
  email: string;
  phone: string;
  subject: string;
  subjectId: string;
  status: string;
}

const initialTeachers: Teacher[] = [
  { id: '1', name: 'Diop', firstName: 'Mamadou', email: 'm.diop@ecole.sn', phone: '+221 77 123 45 67', subject: 'Mathématiques', subjectId: '1', status: 'active' },
  { id: '2', name: 'Ba', firstName: 'Fatou', email: 'f.ba@ecole.sn', phone: '+221 78 234 56 78', subject: 'Français', subjectId: '2', status: 'active' },
  { id: '3', name: 'Ndiaye', firstName: 'Ibrahima', email: 'i.ndiaye@ecole.sn', phone: '+221 76 345 67 89', subject: 'Physique', subjectId: '3', status: 'active' },
  { id: '4', name: 'Sow', firstName: 'Aïssatou', email: 'a.sow@ecole.sn', phone: '+221 75 456 78 90', subject: 'Anglais', subjectId: '4', status: 'inactive' },
  { id: '5', name: 'Fall', firstName: 'Ousmane', email: 'o.fall@ecole.sn', phone: '+221 70 567 89 01', subject: 'Histoire-Géo', subjectId: '5', status: 'active' },
  { id: '6', name: 'Sy', firstName: 'Mariam', email: 'm.sy@ecole.sn', phone: '+221 76 678 90 12', subject: 'Philosophie', subjectId: '6', status: 'active' },
];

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

export default function Teachers() {
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [teacherToDelete, setTeacherToDelete] = useState<Teacher | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    firstName: '',
    email: '',
    phone: '',
    subjectId: '',
  });

  const handleAddTeacher = () => {
    const newTeacher: Teacher = {
      id: Date.now().toString(),
      name: formData.name,
      firstName: formData.firstName,
      email: formData.email,
      phone: formData.phone,
      subject: subjects.find(s => s.id === formData.subjectId)?.name || '',
      subjectId: formData.subjectId,
      status: 'active',
    };
    setTeachers([...teachers, newTeacher]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditTeacher = () => {
    if (!selectedTeacher) return;
    const updatedTeachers = teachers.map(t => 
      t.id === selectedTeacher.id 
        ? {
            ...t,
            name: formData.name,
            firstName: formData.firstName,
            email: formData.email,
            phone: formData.phone,
            subject: subjects.find(s => s.id === formData.subjectId)?.name || t.subject,
            subjectId: formData.subjectId,
          }
        : t
    );
    setTeachers(updatedTeachers);
    setIsEditDialogOpen(false);
    setSelectedTeacher(null);
    resetForm();
  };

  const handleDeleteTeacher = () => {
    if (!teacherToDelete) return;
    setTeachers(teachers.filter(t => t.id !== teacherToDelete.id));
    setTeacherToDelete(null);
  };

  const openEditDialog = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setFormData({
      name: teacher.name,
      firstName: teacher.firstName,
      email: teacher.email,
      phone: teacher.phone,
      subjectId: teacher.subjectId,
    });
    setIsEditDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      firstName: '',
      email: '',
      phone: '',
      subjectId: '',
    });
  };

  const columns: Column<Teacher>[] = [
    {
      key: 'name',
      label: 'Enseignant',
      sortable: true,
      render: (teacher) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {teacher.firstName[0]}{teacher.name[0]}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{teacher.firstName} {teacher.name}</p>
            <p className="text-xs text-muted-foreground">{teacher.subject}</p>
          </div>
        </div>
      )
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      render: (teacher) => (
        <span className="flex items-center gap-1 text-sm">
          <Mail className="h-3 w-3" />
          {teacher.email}
        </span>
      )
    },
    {
      key: 'phone',
      label: 'Téléphone',
      render: (teacher) => (
        <span className="flex items-center gap-1 text-sm">
          <Phone className="h-3 w-3" />
          {teacher.phone}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (teacher) => (
        <Badge variant={teacher.status === 'active' ? 'secondary' : 'outline'}>
          {teacher.status === 'active' ? 'Actif' : 'Inactif'}
        </Badge>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'active', label: 'Actif' },
        { value: 'inactive', label: 'Inactif' },
      ]
    },
    {
      key: 'subjectId',
      label: 'Matière',
      options: subjects.map(s => ({ value: s.id, label: s.name }))
    }
  ];

  const gridItem = (teacher: Teacher) => (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {teacher.firstName[0]}{teacher.name[0]}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{teacher.firstName} {teacher.name}</h3>
          <Badge variant={teacher.status === 'active' ? 'secondary' : 'outline'}>
            {teacher.status === 'active' ? 'Actif' : 'Inactif'}
          </Badge>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Mail className="h-3 w-3" />
          {teacher.email}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Phone className="h-3 w-3" />
          {teacher.phone}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          {teacher.subject}
        </span>
      </div>
      <div className="flex gap-2 pt-2">
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openEditDialog(teacher)}>
          <Edit className="h-3 w-3" />
          Modifier
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setTeacherToDelete(teacher)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer l'enseignant</AlertDialogTitle>
              <AlertDialogDescription>
                Êtes-vous sûr de vouloir supprimer {teacher.firstName} {teacher.name} ? Cette action est irréversible.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteTeacher} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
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
          <h1 className="text-2xl font-bold tracking-tight">Enseignants</h1>
          <p className="text-muted-foreground">
            Gérez le corps enseignant
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="h-4 w-4" />
              Nouvel Enseignant
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Ajouter un nouvel enseignant</DialogTitle>
              <DialogDescription>
                Remplissez les informations de l'enseignant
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
                  placeholder="email@ecole.sn"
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
                <Label htmlFor="subject">Matière</Label>
                <Select value={formData.subjectId} onValueChange={(value) => setFormData({...formData, subjectId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une matière" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subj) => (
                      <SelectItem key={subj.id} value={subj.id}>{subj.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleAddTeacher} disabled={!formData.name || !formData.firstName || !formData.subjectId}>
                Ajouter l'enseignant
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Modifier l'enseignant</DialogTitle>
              <DialogDescription>
                Modifiez les informations de l'enseignant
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
                <Label htmlFor="editSubject">Matière</Label>
                <Select value={formData.subjectId} onValueChange={(value) => setFormData({...formData, subjectId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une matière" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subj) => (
                      <SelectItem key={subj.id} value={subj.id}>{subj.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleEditTeacher} disabled={!formData.name || !formData.firstName || !formData.subjectId}>
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <DataList
        data={teachers}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher un enseignant..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucun enseignant trouvé"
        itemsPerPage={5}
      />
    </div>
  );
}

