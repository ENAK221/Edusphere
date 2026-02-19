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
  Briefcase,
  Calendar,
  UserCog,
  Wallet,
  Library,
  Computer,
  GraduationCap
} from 'lucide-react';

interface Staff {
  id: string;
  name: string;
  firstName: string;
  email: string;
  phone: string;
  role: string;
  roleId: string;
  department: string;
  status: string;
  hireDate: string;
}

const staffRoles = [
  { id: '1', name: 'Secrétaire', icon: UserCog },
  { id: '2', name: 'Comptable', icon: Wallet },
  { id: '3', name: 'Bibliothécaire', icon: Library },
  { id: '4', name: 'Support IT', icon: Computer },
  { id: '5', name: 'Conseiller pédagogique', icon: GraduationCap },
  { id: '6', name: 'Assistant administratif', icon: Briefcase },
  { id: '7', name: 'Directeur des études', icon: UserCog },
  { id: '8', name: 'Intendant', icon: Wallet },
];

const departments = [
  'Administration',
  'Finance',
  'Informatique',
  'Bibliothèque',
  'Direction',
  'Intendance',
  'Orientation'
];

const initialStaff: Staff[] = [
  { id: '1', name: 'Sarr', firstName: 'Moussa', email: 'm.sarr@ecole.sn', phone: '+221 77 111 22 33', role: 'Secrétaire', roleId: '1', department: 'Administration', status: 'active', hireDate: '01/09/2020' },
  { id: '2', name: 'Diallo', firstName: 'Aminata', email: 'a.diallo@ecole.sn', phone: '+221 78 222 33 44', role: 'Comptable', roleId: '2', department: 'Finance', status: 'active', hireDate: '15/03/2019' },
  { id: '3', name: 'Touré', firstName: 'Mamadou', email: 'm.toure@ecole.sn', phone: '+221 76 333 44 55', role: 'Bibliothécaire', roleId: '3', department: 'Bibliothèque', status: 'active', hireDate: '01/01/2021' },
  { id: '4', name: 'Ndiaye', firstName: 'Cheikh', email: 'c.ndiaye@ecole.sn', phone: '+221 75 444 55 66', role: 'Support IT', roleId: '4', department: 'Informatique', status: 'active', hireDate: '10/06/2022' },
  { id: '5', name: 'Sow', firstName: 'Fatou', email: 'f.sow@ecole.sn', phone: '+221 70 555 66 77', role: 'Conseiller pédagogique', roleId: '5', department: 'Orientation', status: 'active', hireDate: '01/09/2021' },
  { id: '6', name: 'Fall', firstName: 'Oumar', email: 'o.fall@ecole.sn', phone: '+221 76 666 77 88', role: 'Assistant administratif', roleId: '6', department: 'Administration', status: 'inactive', hireDate: '01/03/2020' },
];

export default function Staff() {
  const [staff, setStaff] = useState<Staff[]>(initialStaff);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [staffToDelete, setStaffToDelete] = useState<Staff | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    firstName: '',
    email: '',
    phone: '',
    roleId: '',
    department: '',
    hireDate: '',
  });

  const getRoleIcon = (roleId: string) => {
    const role = staffRoles.find(r => r.id === roleId);
    return role?.icon || Briefcase;
  };

  const handleAddStaff = () => {
    const role = staffRoles.find(r => r.id === formData.roleId);
    const newStaff: Staff = {
      id: Date.now().toString(),
      name: formData.name,
      firstName: formData.firstName,
      email: formData.email,
      phone: formData.phone,
      role: role?.name || '',
      roleId: formData.roleId,
      department: formData.department,
      status: 'active',
      hireDate: formData.hireDate || new Date().toLocaleDateString('fr-FR'),
    };
    setStaff([...staff, newStaff]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditStaff = () => {
    if (!selectedStaff) return;
    const role = staffRoles.find(r => r.id === formData.roleId);
    const updatedStaff = staff.map(s => 
      s.id === selectedStaff.id 
        ? {
            ...s,
            name: formData.name,
            firstName: formData.firstName,
            email: formData.email,
            phone: formData.phone,
            role: role?.name || s.role,
            roleId: formData.roleId,
            department: formData.department,
            hireDate: formData.hireDate || s.hireDate,
          }
        : s
    );
    setStaff(updatedStaff);
    setIsEditDialogOpen(false);
    setSelectedStaff(null);
    resetForm();
  };

  const handleDeleteStaff = () => {
    if (!staffToDelete) return;
    setStaff(staff.filter(s => s.id !== staffToDelete.id));
    setStaffToDelete(null);
  };

  const handleToggleStatus = (member: Staff) => {
    const updatedStaff = staff.map(s => 
      s.id === member.id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' as const } : s
    );
    setStaff(updatedStaff);
  };

  const openEditDialog = (member: Staff) => {
    setSelectedStaff(member);
    setFormData({
      name: member.name,
      firstName: member.firstName,
      email: member.email,
      phone: member.phone,
      roleId: member.roleId,
      department: member.department,
      hireDate: member.hireDate,
    });
    setIsEditDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      firstName: '',
      email: '',
      phone: '',
      roleId: '',
      department: '',
      hireDate: '',
    });
  };

  const columns: Column<Staff>[] = [
    {
      key: 'name',
      label: 'Personnel',
      sortable: true,
      render: (member) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {member.firstName[0]}{member.name[0]}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{member.firstName} {member.name}</p>
            <p className="text-xs text-muted-foreground">{member.role}</p>
          </div>
        </div>
      )
    },
    {
      key: 'department',
      label: 'Département',
      sortable: true,
      render: (member) => (
        <Badge variant="outline">{member.department}</Badge>
      )
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      render: (member) => (
        <span className="flex items-center gap-1 text-sm">
          <Mail className="h-3 w-3" />
          {member.email}
        </span>
      )
    },
    {
      key: 'phone',
      label: 'Téléphone',
      render: (member) => (
        <span className="flex items-center gap-1 text-sm">
          <Phone className="h-3 w-3" />
          {member.phone}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (member) => (
        <Badge variant={member.status === 'active' ? 'secondary' : 'outline'}>
          {member.status === 'active' ? 'Actif' : 'Inactif'}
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
      key: 'roleId',
      label: 'Fonction',
      options: staffRoles.map(r => ({ value: r.id, label: r.name }))
    },
    {
      key: 'department',
      label: 'Département',
      options: departments.map(d => ({ value: d, label: d }))
    }
  ];

  const gridItem = (member: Staff) => {
    const RoleIcon = getRoleIcon(member.roleId);
    return (
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {member.firstName[0]}{member.name[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold truncate">{member.firstName} {member.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="text-xs">{member.role}</Badge>
              <Badge variant={member.status === 'active' ? 'secondary' : 'outline'} className="text-xs">
                {member.status === 'active' ? 'Actif' : 'Inactif'}
              </Badge>
            </div>
          </div>
        </div>
        <div className="space-y-1 text-sm">
          <span className="flex items-center gap-2 text-muted-foreground">
            <Briefcase className="h-3 w-3" />
            {member.department}
          </span>
          <span className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-3 w-3" />
            {member.email}
          </span>
          <span className="flex items-center gap-2 text-muted-foreground">
            <Phone className="h-3 w-3" />
            {member.phone}
          </span>
          <span className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-3 w-3" />
            Depuis: {member.hireDate}
          </span>
        </div>
        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => handleToggleStatus(member)}>
            {member.status === 'active' ? 'Désactiver' : 'Activer'}
          </Button>
          <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openEditDialog(member)}>
            <Edit className="h-3 w-3" />
            Modifier
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setStaffToDelete(member)}>
                <Trash2 className="h-3 w-3" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Supprimer le membre du personnel</AlertDialogTitle>
                <AlertDialogDescription>
                  Êtes-vous sûr de vouloir supprimer {member.firstName} {member.name} ? Cette action est irréversible.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Annuler</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteStaff} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  Supprimer
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Personnel Administratif</h1>
          <p className="text-muted-foreground">
            Gérez le personnel administratif de l'école
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="h-4 w-4" />
              Nouveau Membre
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Ajouter un nouveau membre</DialogTitle>
              <DialogDescription>
                Remplissez les informations du membre du personnel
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
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="role">Fonction</Label>
                  <Select value={formData.roleId} onValueChange={(value) => setFormData({...formData, roleId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {staffRoles.map((role) => (
                        <SelectItem key={role.id} value={role.id}>{role.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Département</Label>
                  <Select value={formData.department} onValueChange={(value) => setFormData({...formData, department: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="hireDate">Date d'embauche</Label>
                <Input 
                  id="hireDate" 
                  value={formData.hireDate}
                  onChange={(e) => setFormData({...formData, hireDate: e.target.value})}
                  placeholder="JJ/MM/AAAA"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleAddStaff} disabled={!formData.name || !formData.firstName || !formData.roleId || !formData.department}>
                Ajouter
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Modifier le membre</DialogTitle>
              <DialogDescription>
                Modifiez les informations du membre du personnel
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
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editRole">Fonction</Label>
                  <Select value={formData.roleId} onValueChange={(value) => setFormData({...formData, roleId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {staffRoles.map((role) => (
                        <SelectItem key={role.id} value={role.id}>{role.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editDepartment">Département</Label>
                  <Select value={formData.department} onValueChange={(value) => setFormData({...formData, department: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editHireDate">Date d'embauche</Label>
                <Input 
                  id="editHireDate" 
                  value={formData.hireDate}
                  onChange={(e) => setFormData({...formData, hireDate: e.target.value})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleEditStaff} disabled={!formData.name || !formData.firstName || !formData.roleId || !formData.department}>
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <DataList
        data={staff}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher un membre..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucun membre du personnel trouvé"
        itemsPerPage={5}
      />
    </div>
  );
}

