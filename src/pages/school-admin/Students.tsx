import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DataList, Column } from '@/components/ui/data-list';
import {
  GraduationCap,
  Plus,
  Mail,
  Edit,
  Trash2,
  TrendingUp,
  School
} from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  class: string;
  status: string;
  average: number;
}

const students: Student[] = [
  { id: '1', name: 'Oumar Fall', email: 'oumar.fall@eleve.sn', phone: '+221 77 111 22 33', class: 'Terminale S1', status: 'active', average: 14.5 },
  { id: '2', name: 'Aïssatou Diop', email: 'aissatou.diop@eleve.sn', phone: '+221 78 222 33 44', class: '1ère S1', status: 'active', average: 16.2 },
  { id: '3', name: 'Mamadou Barry', email: 'mamadou.barry@eleve.sn', phone: '+221 76 333 44 55', class: '2nde A', status: 'active', average: 12.8 },
  { id: '4', name: 'Fatou Ndiaye', email: 'fatou.ndiaye@eleve.sn', phone: '+221 75 444 55 66', class: '3ème A', status: 'inactive', average: 15.0 },
  { id: '5', name: 'Ibrahima Sy', email: 'ibrahima.sy@eleve.sn', phone: '+221 70 555 66 77', class: 'Terminale S2', status: 'active', average: 13.7 },
  { id: '6', name: 'Mariama Diallo', email: 'mariama.diallo@eleve.sn', phone: '+221 76 666 77 88', class: '1ère S1', status: 'active', average: 14.2 },
];

export default function Students() {
  const columns: Column<Student>[] = [
    {
      key: 'name',
      label: 'Élève',
      sortable: true,
      render: (student) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {student.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{student.name}</p>
            <p className="text-xs text-muted-foreground">{student.class}</p>
          </div>
        </div>
      )
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      render: (student) => (
        <span className="flex items-center gap-1 text-sm">
          <Mail className="h-3 w-3" />
          {student.email}
        </span>
      )
    },
    {
      key: 'average',
      label: 'Moyenne',
      sortable: true,
      render: (student) => (
        <span className={`flex items-center gap-1 font-medium ${student.average >= 14 ? 'text-success' : student.average >= 10 ? '' : 'text-destructive'}`}>
          <TrendingUp className="h-3 w-3" />
          {student.average}/20
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (student) => (
        <Badge variant={student.status === 'active' ? 'secondary' : 'outline'}>
          {student.status === 'active' ? 'Actif' : 'Inactif'}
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
      key: 'class',
      label: 'Classe',
      options: [
        { value: 'Terminale S1', label: 'Terminale S1' },
        { value: 'Terminale S2', label: 'Terminale S2' },
        { value: '1ère S1', label: '1ère S1' },
        { value: '2nde A', label: '2nde A' },
        { value: '3ème A', label: '3ème A' },
      ]
    }
  ];

  const gridItem = (student: Student) => (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {student.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{student.name}</h3>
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
        <span className="flex items-center gap-2 text-muted-foreground">
          <School className="h-3 w-3" />
          {student.class}
        </span>
        <span className={`flex items-center gap-2 ${student.average >= 14 ? 'text-success' : student.average >= 10 ? '' : 'text-destructive'}`}>
          <TrendingUp className="h-3 w-3" />
          Moyenne: {student.average}/20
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
          <h1 className="text-2xl font-bold tracking-tight">Élèves</h1>
          <p className="text-muted-foreground">
            Gérez les élèves de l'école
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvel Élève
        </Button>
      </div>

      <DataList
        data={students}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher un élève..."
        filterOptions={filterOptions}
        defaultView="list"
        gridItem={gridItem}
        emptyMessage="Aucun élève trouvé"
        itemsPerPage={5}
      />
    </div>
  );
}
