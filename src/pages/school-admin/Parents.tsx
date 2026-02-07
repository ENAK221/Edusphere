import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DataList, Column } from '@/components/ui/data-list';
import {
  Home,
  Plus,
  Mail,
  Phone,
  Users,
  Edit,
  Trash2
} from 'lucide-react';

interface Parent {
  id: string;
  name: string;
  email: string;
  phone: string;
  children: number;
  status: string;
}

const parents: Parent[] = [
  { id: '1', name: 'Mariama Diop', email: 'mariama.diop@email.sn', phone: '+221 77 111 22 33', children: 2, status: 'active' },
  { id: '2', name: 'Cheikh Fall', email: 'cheikh.fall@email.sn', phone: '+221 78 222 33 44', children: 1, status: 'active' },
  { id: '3', name: 'Fatou Barry', email: 'fatou.barry@email.sn', phone: '+221 76 333 44 55', children: 3, status: 'active' },
  { id: '4', name: 'Ibrahima Ndiaye', email: 'ibrahima.ndiaye@email.sn', phone: '+221 75 444 55 66', children: 1, status: 'inactive' },
  { id: '5', name: 'Ousmane Sy', email: 'ousmane.sy@email.sn', phone: '+221 70 555 66 77', children: 2, status: 'active' },
  { id: '6', name: 'Aïssatou Ndiaye', email: 'aissatou.ndiaye@email.sn', phone: '+221 76 666 77 88', children: 1, status: 'active' },
];

export default function Parents() {
  const columns: Column<Parent>[] = [
    {
      key: 'name',
      label: 'Parent',
      sortable: true,
      render: (parent) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {parent.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{parent.name}</p>
            <p className="text-xs text-muted-foreground">{parent.children} enfant(s)</p>
          </div>
        </div>
      )
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      render: (parent) => (
        <span className="flex items-center gap-1 text-sm">
          <Mail className="h-3 w-3" />
          {parent.email}
        </span>
      )
    },
    {
      key: 'phone',
      label: 'Téléphone',
      render: (parent) => (
        <span className="flex items-center gap-1 text-sm">
          <Phone className="h-3 w-3" />
          {parent.phone}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (parent) => (
        <Badge variant={parent.status === 'active' ? 'secondary' : 'outline'}>
          {parent.status === 'active' ? 'Actif' : 'Inactif'}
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
    }
  ];

  const gridItem = (parent: Parent) => (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {parent.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{parent.name}</h3>
          <Badge variant={parent.status === 'active' ? 'secondary' : 'outline'}>
            {parent.status === 'active' ? 'Actif' : 'Inactif'}
          </Badge>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Mail className="h-3 w-3" />
          {parent.email}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Phone className="h-3 w-3" />
          {parent.phone}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-3 w-3" />
          {parent.children} enfant(s)
        </span>
      </div>
      <div className="flex gap-2 pt-2">
        <Button variant="outline" size="sm" className="gap-1 flex-1">
          <Edit className="h-3 w-3" />
          Modifier
        </Button>
        <Button variant="ghost" size="sm" className="text-destructive">
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Parents</h1>
          <p className="text-muted-foreground">
            Gérez les comptes parents
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouveau Parent
        </Button>
      </div>

      <DataList
        data={parents}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher un parent..."
        filterOptions={filterOptions}
        defaultView="list"
        gridItem={gridItem}
        emptyMessage="Aucun parent trouvé"
        itemsPerPage={5}
      />
    </div>
  );
}
