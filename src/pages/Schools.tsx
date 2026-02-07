import { useState } from 'react';
import { mockSchools } from '@/data/mockSchools';
import { School, schoolTypeLabels, schoolStatusLabels, planLabels, planColors } from '@/types/school';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { DataList, Column } from '@/components/ui/data-list';
import { 
  Plus, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Eye,
  Building2,
  Users,
  GraduationCap,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Schools() {
  const [schools] = useState<School[]>(mockSchools);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleViewSchool = (school: School) => {
    setSelectedSchool(school);
    setIsDetailOpen(true);
  };

  const columns: Column<School>[] = [
    { 
      key: 'name', 
      label: 'École', 
      sortable: true,
      render: (school) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
            {school.name.charAt(0)}
          </div>
          <div>
            <p className="font-medium">{school.name}</p>
            <p className="text-xs text-muted-foreground">{school.email}</p>
          </div>
        </div>
      )
    },
    { 
      key: 'type', 
      label: 'Type', 
      sortable: true,
      render: (school) => <span className="text-sm">{schoolTypeLabels[school.type]}</span>
    },
    { 
      key: 'city', 
      label: 'Ville', 
      sortable: true,
      render: (school) => <span className="text-sm">{school.city}</span>
    },
    { 
      key: 'studentCount', 
      label: 'Élèves', 
      sortable: true,
      render: (school) => <span className="font-medium">{school.studentCount.toLocaleString()}</span>
    },
    { 
      key: 'teacherCount', 
      label: 'Enseignants', 
      sortable: true,
      render: (school) => <span className="font-medium">{school.teacherCount}</span>
    },
    { 
      key: 'plan', 
      label: 'Plan', 
      render: (school) => (
        <Badge variant="outline" className={cn(planColors[school.plan], "text-xs")}>
          {planLabels[school.plan]}
        </Badge>
      )
    },
    { 
      key: 'status', 
      label: 'Statut', 
      render: (school) => (
        <Badge
          className={cn(
            "text-xs",
            school.status === 'active' && 'bg-success/20 text-success hover:bg-success/30',
            school.status === 'suspended' && 'bg-destructive/20 text-destructive hover:bg-destructive/30',
            school.status === 'pending' && 'bg-warning/20 text-warning hover:bg-warning/30'
          )}
        >
          {schoolStatusLabels[school.status]}
        </Badge>
      )
    },
    {
      key: 'actions',
      label: '',
      render: (school) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleViewSchool(school)}>
              <Eye className="mr-2 h-4 w-4" />
              Voir détails
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Edit className="mr-2 h-4 w-4" />
              Modifier
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  ];

  const filterOptions = [
    {
      key: 'status',
      label: 'Statut',
      options: [
        { value: 'active', label: 'Actif' },
        { value: 'suspended', label: 'Suspendu' },
        { value: 'pending', label: 'En attente' },
      ]
    },
    {
      key: 'type',
      label: 'Type',
      options: [
        { value: 'public', label: 'Public' },
        { value: 'private', label: 'Privé' },
        { value: 'international', label: 'International' },
      ]
    },
    {
      key: 'plan',
      label: 'Plan',
      options: [
        { value: 'basic', label: 'Basic' },
        { value: 'premium', label: 'Premium' },
        { value: 'enterprise', label: 'Enterprise' },
      ]
    }
  ];

  const gridItem = (school: School) => (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-lg">
          {school.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{school.name}</h3>
          <p className="text-sm text-muted-foreground">{schoolTypeLabels[school.type]}</p>
        </div>
      </div>
      
      <div className="space-y-1 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span>{school.city}, {school.country}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-3 w-3" />
          <span>{school.studentCount.toLocaleString()} élèves</span>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2">
        <Badge variant="outline" className={cn(planColors[school.plan], "text-xs")}>
          {planLabels[school.plan]}
        </Badge>
        <Badge
          className={cn(
            "text-xs ml-auto",
            school.status === 'active' && 'bg-success/20 text-success',
            school.status === 'suspended' && 'bg-destructive/20 text-destructive',
            school.status === 'pending' && 'bg-warning/20 text-warning'
          )}
        >
          {schoolStatusLabels[school.status]}
        </Badge>
      </div>

      <Button 
        variant="outline" 
        size="sm" 
        className="w-full mt-2"
        onClick={() => handleViewSchool(school)}
      >
        <Eye className="h-4 w-4 mr-2" />
        Voir détails
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Gestion des Écoles</h1>
          <p className="text-muted-foreground">
            Gérez toutes les écoles inscrites sur la plateforme
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvelle École
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="shadow-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{schools.length}</p>
              <p className="text-xs text-muted-foreground">Total Écoles</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
              <Building2 className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{schools.filter(s => s.status === 'active').length}</p>
              <p className="text-xs text-muted-foreground">Actives</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10">
              <GraduationCap className="h-5 w-5 text-info" />
            </div>
            <div>
              <p className="text-2xl font-bold">{schools.reduce((a, s) => a + s.studentCount, 0).toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Élèves</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <Users className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold">{schools.reduce((a, s) => a + s.teacherCount, 0)}</p>
              <p className="text-xs text-muted-foreground">Enseignants</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data List */}
      <DataList
        data={schools}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Rechercher une école..."
        filterOptions={filterOptions}
        defaultView="list"
        gridItem={gridItem}
        emptyMessage="Aucune école trouvée"
        itemsPerPage={8}
      />

      {/* School Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl">
          {selectedSchool && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-lg">
                    {selectedSchool.name.charAt(0)}
                  </div>
                  <div>
                    <span>{selectedSchool.name}</span>
                    <p className="text-sm font-normal text-muted-foreground mt-1">
                      {schoolTypeLabels[selectedSchool.type]} • {selectedSchool.city}, {selectedSchool.country}
                    </p>
                  </div>
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6 pt-4">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-muted/50 text-center">
                    <p className="text-2xl font-bold text-primary">{selectedSchool.studentCount}</p>
                    <p className="text-xs text-muted-foreground">Élèves</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50 text-center">
                    <p className="text-2xl font-bold text-primary">{selectedSchool.teacherCount}</p>
                    <p className="text-xs text-muted-foreground">Enseignants</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50 text-center">
                    <p className="text-2xl font-bold text-primary">
                      {selectedSchool.modules.filter(m => m.enabled).length}
                    </p>
                    <p className="text-xs text-muted-foreground">Modules Actifs</p>
                  </div>
                </div>

                {/* Modules */}
                <div>
                  <h4 className="font-semibold mb-3">Modules Activés</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedSchool.modules.map((module) => (
                      <div
                        key={module.id}
                        className={cn(
                          "flex items-center justify-between p-3 rounded-lg border",
                          module.enabled ? "bg-success/5 border-success/20" : "bg-muted/30"
                        )}
                      >
                        <span className="text-sm">{module.name}</span>
                        <span className={cn(
                          "text-xs px-2 py-0.5 rounded-full",
                          module.enabled 
                            ? "bg-success/20 text-success" 
                            : "bg-muted text-muted-foreground"
                        )}>
                          {module.enabled ? 'Actif' : 'Inactif'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact */}
                <div>
                  <h4 className="font-semibold mb-3">Contact</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-muted-foreground">Email:</span> {selectedSchool.email}</p>
                    <p><span className="text-muted-foreground">Téléphone:</span> {selectedSchool.phone}</p>
                    <p><span className="text-muted-foreground">Adresse:</span> {selectedSchool.address}</p>
                    <p><span className="text-muted-foreground">Admin:</span> {selectedSchool.adminEmail}</p>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t">
                  <Button className="flex-1">
                    <Eye className="mr-2 h-4 w-4" />
                    Accéder à l'école
                  </Button>
                  <Button variant="outline">
                    <Edit className="mr-2 h-4 w-4" />
                    Modifier
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
