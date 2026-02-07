import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DataList, Column } from '@/components/ui/data-list';
import {
  Users,
  Plus,
  Mail,
  Phone,
  Edit,
  Trash2
} from 'lucide-react';

interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  status: string;
}

const teachers: Teacher[] = [
  { id: '1', name: 'Mamadou Diop', email: 'm.diop@ecole.sn', phone: '+221 77 123 45 67', subject: 'Mathématiques', status: 'active' },
  { id: '2', name: 'Fatou Ba', email: 'f.ba@ecole.sn', phone: '+221 78 234 56 78', subject: 'Français', status: 'active' },
  { id: '3', name: 'Ibrahima Ndiaye', email: 'i.ndiaye@ecole.sn', phone: '+221 76 345 67 89', subject: 'Physique', status: 'active' },
  { id: '4', name: 'Aïssatou Sow', email: 'a.sow@ecole.sn', phone: '+221 75 456 78 90', subject: 'Anglais', status: 'inactive' },
  { id: '5', name: 'Ousmane Fall', email: 'o.fall@ecole.sn', phone: '+221 70 567 89 01', subject: 'Histoire-Géo', status: 'active' },
  { id: '6', name: 'Mariam Sy', email: 'm.sy@ecole.sn', phone: '+221 76 678 90 12', subject: 'Philosophie', status: 'active' },
];

export default function Teachers() {
  const columns: Column<Teacher>[] = [
    {
      key: 'name',
      label: 'Enseignant',
      sortable: true,
      render: (teacher) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {teacher.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{teacher.name}</p>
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
      key: 'subject',
      label: 'Matière',
      options: [
        { value: 'Mathématiques', label: 'Mathématiques' },
        { value: 'Français', label: 'Français' },
        { value: 'Physique', label: 'Physique' },
        { value: 'Anglais', label: 'Anglais' },
      ]
    }
  ];

  const gridItem = (teacher: Teacher) => (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {teacher.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{teacher.name}</h3>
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
          <Users className="h-3 w-3" />
          {teacher.subject}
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
          <h1 className="text-2xl font-bold tracking-tight">Enseignants</h1>
          <p className="text-muted-foreground">
            Gérez le corps enseignant
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvel Enseignant
        </Button>
      </div>

      <DataList
        data={teachers}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher un enseignant..."
        filterOptions={filterOptions}
        defaultView="list"
        gridItem={gridItem}
        emptyMessage="Aucun enseignant trouvé"
        itemsPerPage={5}
      />
    </div>
  );
}
