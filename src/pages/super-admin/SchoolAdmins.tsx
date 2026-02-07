import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DataList, Column } from '@/components/ui/data-list';
import { 
  UserCog, 
  Plus, 
  Mail, 
  Phone,
  Edit,
  Trash2,
  Shield,
  MoreHorizontal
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
      options: [
        { value: 'Lycée National', label: 'Lycée National' },
        { value: 'Collège Moderne', label: 'Collège Moderne' },
        { value: 'École Privée', label: 'École Privée' },
        { value: 'Lycée Technique', label: 'Lycée Technique' },
      ]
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
        <Button variant="outline" size="sm" className="flex-1">
          <Edit className="h-3 w-3 mr-1" />
          Modifier
        </Button>
        <Button variant="outline" size="sm" className="flex-1 text-destructive">
          <Trash2 className="h-3 w-3 mr-1" />
          Supprimer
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
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvel Admin
        </Button>
      </div>

      <DataList
        data={schoolAdmins}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher un administrateur..."
        filterOptions={filterOptions}
        defaultView="list"
        gridItem={gridItem}
        emptyMessage="Aucun administrateur trouvé"
        itemsPerPage={5}
      />
    </div>
  );
}
