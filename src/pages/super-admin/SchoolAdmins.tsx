import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockSchools } from '@/data/mockSchools';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { DataList, Column } from '@/components/ui/data-list';
import { 
  UserCog, 
  Plus, 
  Mail, 
  Phone,
  Edit,
  Trash2,
  Shield,
  MoreHorizontal,
  Key,
  Ban,
  RefreshCw
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface SchoolAdmin {
  id: string;
  name: string;
  email: string;
  phone: string;
  school: string;
  status: string;
  role: string;
}

const schoolAdmins: SchoolAdmin[] = [
  { id: '1', name: 'Fatou Sow', email: 'fatou@lycee-national.sn', phone: '+221 77 123 45 67', school: 'Lycée National', status: 'active', role: 'Administrateur' },
  { id: '2', name: 'Mamadou Diop', email: 'mamadou@college-modern.sn', phone: '+221 78 234 56 78', school: 'Collège Moderne', status: 'active', role: 'Administrateur' },
  { id: '3', name: 'Aïssatou Barry', email: 'aissatou@ecole-privee.sn', phone: '+221 76 345 67 89', school: 'École Privée', status: 'pending', role: 'Administrateur' },
  { id: '4', name: 'Ibrahima Traoré', email: 'ibrahima@lycee-tech.sn', phone: '+221 75 456 78 90', school: 'Lycée Technique', status: 'inactive', role: 'Super Admin' },
  { id: '5', name: 'Ousmane Ndiaye', email: 'ousmane@college-liberta.sn', phone: '+221 70 567 89 01', school: 'Collège Liberté', status: 'active', role: 'Administrateur' },
  { id: '6', name: 'Mariama Sy', email: 'mariama@lycee-municipal.sn', phone: '+221 76 678 90 12', school: 'Lycée Municipal', status: 'pending', role: 'Administrateur' },
];

export default function SchoolAdmins() {
  // Modal states
  const [admins, setAdmins] = useState<SchoolAdmin[]>(schoolAdmins);
  const [isResetPasswordOpen, setIsResetPasswordOpen] = useState(false);
  const [isSuspendOpen, setIsSuspendOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState<SchoolAdmin | null>(null);
  
  // New admin form
  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    phone: '',
    school: '',
    role: 'Administrateur',
  });

  const handleResetPassword = (admin: SchoolAdmin) => {
    setSelectedAdmin(admin);
    setIsResetPasswordOpen(true);
  };

  const handleSuspend = (admin: SchoolAdmin) => {
    setSelectedAdmin(admin);
    setIsSuspendOpen(true);
  };

  const handleCreateAdmin = () => {
    const newAdminData: SchoolAdmin = {
      id: `admin-${Date.now()}`,
      ...newAdmin,
      status: 'pending',
    };
    setAdmins([...admins, newAdminData]);
    setIsCreateOpen(false);
    setNewAdmin({ name: '', email: '', phone: '', school: '', role: 'Administrateur' });
  };

  const confirmSuspend = () => {
    if (selectedAdmin) {
      const newStatus = selectedAdmin.status === 'active' ? 'inactive' : 'active';
      setAdmins(admins.map(a => a.id === selectedAdmin.id ? { ...a, status: newStatus } : a));
      setIsSuspendOpen(false);
      setSelectedAdmin(null);
    }
  };

  const confirmResetPassword = () => {
    // Mock: In real app, would call API to send reset email
    setIsResetPasswordOpen(false);
    setSelectedAdmin(null);
  };
  const columns: Column<SchoolAdmin>[] = [
    { 
      key: 'name', 
      label: 'Administrateur', 
      sortable: true,
      render: (admin) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {admin.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{admin.name}</p>
            <p className="text-xs text-muted-foreground">{admin.role}</p>
          </div>
        </div>
      )
    },
    { 
      key: 'email', 
      label: 'Email', 
      sortable: true,
      render: (admin) => (
        <span className="flex items-center gap-1 text-sm">
          <Mail className="h-3 w-3" />
          {admin.email}
        </span>
      )
    },
    { 
      key: 'phone', 
      label: 'Téléphone', 
      render: (admin) => (
        <span className="flex items-center gap-1 text-sm">
          <Phone className="h-3 w-3" />
          {admin.phone}
        </span>
      )
    },
    { 
      key: 'school', 
      label: 'École', 
      sortable: true,
      render: (admin) => (
        <span className="flex items-center gap-1 text-sm">
          <Shield className="h-3 w-3" />
          {admin.school}
        </span>
      )
    },
    { 
      key: 'status', 
      label: 'Statut', 
      render: (admin) => (
        <Badge variant={admin.status === 'active' ? 'default' : admin.status === 'pending' ? 'secondary' : 'outline'}>
          {admin.status === 'active' ? 'Actif' : admin.status === 'pending' ? 'En attente' : 'Inactif'}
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
        { value: 'pending', label: 'En attente' },
        { value: 'inactive', label: 'Inactif' },
      ]
    },
    {
      key: 'school',
      label: 'École',
      options: mockSchools.map(school => ({ value: school.name, label: school.name }))
    }
  ];

  const gridItem = (admin: SchoolAdmin) => (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {admin.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{admin.name}</h3>
          <p className="text-sm text-muted-foreground">{admin.role}</p>
        </div>
        <Badge variant={admin.status === 'active' ? 'default' : admin.status === 'pending' ? 'secondary' : 'outline'}>
          {admin.status === 'active' ? 'Actif' : admin.status === 'pending' ? 'En attente' : 'Inactif'}
        </Badge>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Mail className="h-3 w-3" />
          {admin.email}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Phone className="h-3 w-3" />
          {admin.phone}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Shield className="h-3 w-3" />
          {admin.school}
        </span>
      </div>
      <div className="flex gap-2 pt-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1"
          onClick={() => handleResetPassword(admin)}
        >
          <Key className="h-3 w-3 mr-1" />
          Reset
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className={admin.status === 'active' ? "flex-1 text-destructive" : "flex-1 text-success"}
          onClick={() => handleSuspend(admin)}
        >
          <Ban className="h-3 w-3 mr-1" />
          {admin.status === 'active' ? 'Suspendre' : 'Activer'}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Admins École</h1>
          <p className="text-muted-foreground">
            Gérez les administrateurs de chaque école
          </p>
        </div>
        <Button className="gap-2" onClick={() => setIsCreateOpen(true)}>
          <Plus className="h-4 w-4" />
          Nouvel Admin
        </Button>
      </div>

      <DataList
        data={admins}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher un administrateur..."
        filterOptions={filterOptions}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucun administrateur trouvé"
        itemsPerPage={5}
      />

      {/* Reset Password Modal */}
      <Dialog open={isResetPasswordOpen} onOpenChange={setIsResetPasswordOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Réinitialiser le mot de passe</DialogTitle>
            <DialogDescription>
              Un email de réinitialisation sera envoyé à l'administrateur.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
              <Avatar>
                <AvatarFallback className="bg-primary/10 text-primary">
                  {selectedAdmin?.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{selectedAdmin?.name}</p>
                <p className="text-sm text-muted-foreground">{selectedAdmin?.email}</p>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsResetPasswordOpen(false)}>Annuler</Button>
            <Button onClick={confirmResetPassword} className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Envoyer le lien
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Suspend Account Modal */}
      <AlertDialog open={isSuspendOpen} onOpenChange={setIsSuspendOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {selectedAdmin?.status === 'active' ? 'Suspendre ce compte ?' : 'Réactiver ce compte ?'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {selectedAdmin?.status === 'active' 
                ? `Le compte de "${selectedAdmin?.name}" sera suspendu et ne pourra plus se connecter.` 
                : `Le compte de "${selectedAdmin?.name}" sera réactivé.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={confirmSuspend}>
              {selectedAdmin?.status === 'active' ? 'Suspendre' : 'Réactiver'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Create Admin Modal */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Créer un nouvel administrateur</DialogTitle>
            <DialogDescription>
              Ajoutez un nouvel administrateur pour une école.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="admin-name">Nom complet</Label>
              <Input
                id="admin-name"
                value={newAdmin.name}
                onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                placeholder="Nom et prénom"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="admin-email">Email</Label>
              <Input
                id="admin-email"
                type="email"
                value={newAdmin.email}
                onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                placeholder="email@ecole.sn"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="admin-phone">Téléphone</Label>
              <Input
                id="admin-phone"
                value={newAdmin.phone}
                onChange={(e) => setNewAdmin({ ...newAdmin, phone: e.target.value })}
                placeholder="+221 77 123 45 67"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="admin-school">École *</Label>
              <Select
                value={newAdmin.school}
                onValueChange={(value) => setNewAdmin({ ...newAdmin, school: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une école" />
                </SelectTrigger>
                <SelectContent>
                  {mockSchools.map((school) => (
                    <SelectItem key={school.id} value={school.name}>
                      {school.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Annuler</Button>
            <Button onClick={handleCreateAdmin} disabled={!newAdmin.name || !newAdmin.email || !newAdmin.school}>
              Créer l'administrateur
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
