import { useState } from 'react';
import { mockSchools } from '@/data/mockSchools';
import { School, SchoolType, SchoolStatus, SubscriptionPlan, schoolTypeLabels, schoolStatusLabels, planLabels, planColors } from '@/types/school';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  MapPin,
  Upload,
  Palette,
  ToggleLeft,
  ToggleRight,
  User,
  Lock
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Schools() {
  const [schools, setSchools] = useState<School[]>(mockSchools);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  
  // Create School Modal
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newSchool, setNewSchool] = useState({
    // School Info
    name: '',
    type: 'private' as SchoolType,
    city: '',
    country: 'Sénégal',
    address: '',
    plan: 'basic' as SubscriptionPlan,
    // Admin Info
    adminName: '',
    adminEmail: '',
    adminPhone: '',
    // Branding
    brandingColor: '#3b82f6',
    brandingSecondaryColor: '#10b981',
    brandingSlogan: '',
    brandingLogo: null as string | null,
  });
  
  // Edit School Modal
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState<School | null>(null);
  
  // Delete Confirmation Modal
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [schoolToDelete, setSchoolToDelete] = useState<School | null>(null);
  
  // Toggle Status Modal
  const [isToggleOpen, setIsToggleOpen] = useState(false);
  const [schoolToToggle, setSchoolToToggle] = useState<School | null>(null);
  
  // Branding Modal
  const [isBrandingOpen, setIsBrandingOpen] = useState(false);
  const [brandingSchool, setBrandingSchool] = useState<School | null>(null);
  const [brandingColor, setBrandingColor] = useState('#3b82f6');
  const [brandingSecondaryColor, setBrandingSecondaryColor] = useState('#10b981');
  const [brandingLogo, setBrandingLogo] = useState<string | null>(null);
  const [brandingSlogan, setBrandingSlogan] = useState('');

  const handleViewSchool = (school: School) => {
    setSelectedSchool(school);
    setIsDetailOpen(true);
  };

  const handleEditSchool = (school: School) => {
    setEditingSchool(school);
    setIsEditOpen(true);
    setIsDetailOpen(false);
  };

  const handleDeleteSchool = (school: School) => {
    setSchoolToDelete(school);
    setIsDeleteOpen(true);
    setIsDetailOpen(false);
  };

  const handleToggleStatus = (school: School) => {
    setSchoolToToggle(school);
    setIsToggleOpen(true);
    setIsDetailOpen(false);
  };

  const handleBranding = (school: School) => {
    setBrandingSchool(school);
    setBrandingColor('#3b82f6');
    setBrandingLogo(school.logo || null);
    setBrandingSlogan('');
    setIsBrandingOpen(true);
    setIsDetailOpen(false);
  };

  const handleCreateSchool = () => {
    // Mock creation - in real app this would call API
    const newSchoolData: School = {
      id: `school-${Date.now()}`,
      name: newSchool.name,
      type: newSchool.type,
      status: 'pending',
      plan: newSchool.plan,
      city: newSchool.city,
      country: newSchool.country,
      email: newSchool.adminEmail,
      phone: newSchool.adminPhone,
      address: newSchool.address,
      adminEmail: newSchool.adminEmail,
      logo: newSchool.brandingLogo || undefined,
      studentCount: 0,
      teacherCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      modules: [],
    };
    setSchools([...schools, newSchoolData]);
    setIsCreateOpen(false);
    setNewSchool({
      name: '',
      type: 'private',
      city: '',
      country: 'Sénégal',
      address: '',
      plan: 'basic',
      adminName: '',
      adminEmail: '',
      adminPhone: '',
      brandingColor: '#3b82f6',
      brandingSecondaryColor: '#10b981',
      brandingSlogan: '',
      brandingLogo: null,
    });
  };

  const handleUpdateSchool = () => {
    if (editingSchool) {
      setSchools(schools.map(s => s.id === editingSchool.id ? editingSchool : s));
      setIsEditOpen(false);
      setEditingSchool(null);
    }
  };

  const confirmDelete = () => {
    if (schoolToDelete) {
      setSchools(schools.filter(s => s.id !== schoolToDelete.id));
      setIsDeleteOpen(false);
      setSchoolToDelete(null);
    }
  };

  const confirmToggle = () => {
    if (schoolToToggle) {
      const newStatus: SchoolStatus = schoolToToggle.status === 'active' ? 'suspended' : 'active';
      setSchools(schools.map(s => s.id === schoolToToggle.id ? { ...s, status: newStatus } : s));
      setIsToggleOpen(false);
      setSchoolToToggle(null);
    }
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>, isCreate: boolean = false) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isCreate) {
          setNewSchool({ ...newSchool, brandingLogo: reader.result as string });
        } else {
          setBrandingLogo(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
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
            <DropdownMenuItem onClick={() => handleEditSchool(school)}>
              <Edit className="mr-2 h-4 w-4" />
              Modifier
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleBranding(school)}>
              <Palette className="mr-2 h-4 w-4" />
              Personnaliser
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleToggleStatus(school)}>
              {school.status === 'active' ? (
                <>
                  <ToggleLeft className="mr-2 h-4 w-4" />
                  Désactiver
                </>
              ) : (
                <>
                  <ToggleRight className="mr-2 h-4 w-4" />
                  Activer
                </>
              )}
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-destructive"
              onClick={() => handleDeleteSchool(school)}
            >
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

      {/* Action Buttons - matching the list view dropdown actions */}
      <div className="flex gap-2 pt-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1"
          onClick={() => handleViewSchool(school)}
        >
          <Eye className="h-3 w-3 mr-1" />
          Voir
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1"
          onClick={() => handleEditSchool(school)}
        >
          <Edit className="h-3 w-3 mr-1" />
          Modifier
        </Button>
      </div>
      <div className="flex gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1"
          onClick={() => handleBranding(school)}
        >
          <Palette className="h-3 w-3 mr-1" />
          Thème
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className={school.status === 'active' ? "flex-1 text-destructive" : "flex-1 text-success"}
          onClick={() => handleToggleStatus(school)}
        >
          {school.status === 'active' ? (
            <>
              <ToggleLeft className="h-3 w-3 mr-1" />
              Désactiver
            </>
          ) : (
            <>
              <ToggleRight className="h-3 w-3 mr-1" />
              Activer
            </>
          )}
        </Button>
      </div>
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
        <Button className="gap-2" onClick={() => setIsCreateOpen(true)}>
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
        defaultView="grid"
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
                  <Button variant="outline" onClick={() => handleEditSchool(selectedSchool)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Modifier
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Create School Modal */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Créer une nouvelle école</DialogTitle>
            <DialogDescription>
              Créez une nouvelle école et son administrateur en 3 étapes.
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="school" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="school" className="gap-2">
                <Building2 className="h-4 w-4" />
                École
              </TabsTrigger>
              <TabsTrigger value="admin" className="gap-2">
                <User className="h-4 w-4" />
                Administrateur
              </TabsTrigger>
              <TabsTrigger value="branding" className="gap-2">
                <Palette className="h-4 w-4" />
                Personnalisation
              </TabsTrigger>
            </TabsList>

            {/* Level 1: School Info */}
            <TabsContent value="school" className="space-y-4 py-4">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nom de l'école *</Label>
                  <Input
                    id="name"
                    value={newSchool.name}
                    onChange={(e) => setNewSchool({ ...newSchool, name: e.target.value })}
                    placeholder="Nom de l'école"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="type">Type</Label>
                    <Select
                      value={newSchool.type}
                      onValueChange={(value) => setNewSchool({ ...newSchool, type: value as SchoolType })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="private">Privé</SelectItem>
                        <SelectItem value="college">Collège</SelectItem>
                        <SelectItem value="lycee">Lycée</SelectItem>
                        <SelectItem value="university">Université</SelectItem>
                        <SelectItem value="institute">Institut</SelectItem>
                        <SelectItem value="coranic">École Coranique</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="plan">Plan</Label>
                    <Select
                      value={newSchool.plan}
                      onValueChange={(value) => setNewSchool({ ...newSchool, plan: value as SubscriptionPlan })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="free">Gratuit</SelectItem>
                        <SelectItem value="basic">Basique</SelectItem>
                        <SelectItem value="premium">Premium</SelectItem>
                        <SelectItem value="enterprise">Entreprise</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="city">Ville</Label>
                    <Input
                      id="city"
                      value={newSchool.city}
                      onChange={(e) => setNewSchool({ ...newSchool, city: e.target.value })}
                      placeholder="Dakar"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="country">Pays</Label>
                    <Input
                      id="country"
                      value={newSchool.country}
                      onChange={(e) => setNewSchool({ ...newSchool, country: e.target.value })}
                      placeholder="Sénégal"
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="address">Adresse</Label>
                  <Input
                    id="address"
                    value={newSchool.address}
                    onChange={(e) => setNewSchool({ ...newSchool, address: e.target.value })}
                    placeholder="Adresse complète"
                  />
                </div>
              </div>
            </TabsContent>

            {/* Level 2: Admin Info */}
            <TabsContent value="admin" className="space-y-4 py-4">
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">
                    L'administrateur créé aura accès à la plateforme et pourra gérer l'école.
                  </p>
                </div>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="adminName">Nom complet de l'administrateur *</Label>
                    <Input
                      id="adminName"
                      value={newSchool.adminName}
                      onChange={(e) => setNewSchool({ ...newSchool, adminName: e.target.value })}
                      placeholder="Nom et prénom"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="adminEmailTab">Email *</Label>
                    <Input
                      id="adminEmailTab"
                      type="email"
                      value={newSchool.adminEmail}
                      onChange={(e) => setNewSchool({ ...newSchool, adminEmail: e.target.value })}
                      placeholder="admin@ecole.sn"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="adminPhone">Téléphone</Label>
                    <Input
                      id="adminPhone"
                      value={newSchool.adminPhone}
                      onChange={(e) => setNewSchool({ ...newSchool, adminPhone: e.target.value })}
                      placeholder="+221 77 123 45 67"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="adminPassword">Mot de passe temporaire</Label>
                    <Input
                      id="adminPassword"
                      type="password"
                      placeholder="Minimum 8 caractères"
                      disabled
                    />
                    <p className="text-xs text-muted-foreground">
                      Un email avec un lien de activation sera envoyé à l'administrateur.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Level 3: Branding */}
            <TabsContent value="branding" className="space-y-4 py-4">
              <div className="grid gap-6">
                {/* Logo Upload */}
                <div className="space-y-2">
                  <Label>Logo de l'école</Label>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div 
                        className="h-24 w-24 rounded-lg border-2 border-dashed flex items-center justify-center overflow-hidden bg-muted"
                      >
                        {newSchool.brandingLogo ? (
                          <img src={newSchool.brandingLogo} alt="Logo" className="h-full w-full object-contain" />
                        ) : (
                          <Upload className="h-8 w-8 text-muted-foreground" />
                        )}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={(e) => handleLogoUpload(e, true)}
                      />
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p>Cliquez ou glissez une image</p>
                      <p>PNG, JPG jusqu'à 2MB</p>
                    </div>
                  </div>
                </div>

                {/* Colors */}
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Primary Color */}
                  <div className="space-y-2">
                    <Label>Couleur principale</Label>
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <div className="flex gap-2 flex-wrap mb-2">
                          {['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#6366f1'].map((color) => (
                            <button
                              key={color}
                              type="button"
                              className={cn(
                                "h-8 w-8 rounded-full transition-transform hover:scale-110",
                                newSchool.brandingColor === color && "ring-2 ring-offset-2 ring-primary"
                              )}
                              style={{ backgroundColor: color }}
                              onClick={() => setNewSchool({ ...newSchool, brandingColor: color })}
                            />
                          ))}
                        </div>
                        <Input
                          placeholder="#3b82f6"
                          value={newSchool.brandingColor}
                          onChange={(e) => setNewSchool({ ...newSchool, brandingColor: e.target.value })}
                          className="font-mono"
                        />
                      </div>
                      <div 
                        className="h-10 w-10 rounded-lg border"
                        style={{ backgroundColor: newSchool.brandingColor }}
                      />
                    </div>
                  </div>

                  {/* Secondary Color */}
                  <div className="space-y-2">
                    <Label>Couleur secondaire</Label>
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <div className="flex gap-2 flex-wrap mb-2">
                          {['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#6366f1'].map((color) => (
                            <button
                              key={color}
                              type="button"
                              className={cn(
                                "h-8 w-8 rounded-full transition-transform hover:scale-110",
                                newSchool.brandingSecondaryColor === color && "ring-2 ring-offset-2 ring-primary"
                              )}
                              style={{ backgroundColor: color }}
                              onClick={() => setNewSchool({ ...newSchool, brandingSecondaryColor: color })}
                            />
                          ))}
                        </div>
                        <Input
                          placeholder="#10b981"
                          value={newSchool.brandingSecondaryColor}
                          onChange={(e) => setNewSchool({ ...newSchool, brandingSecondaryColor: e.target.value })}
                          className="font-mono"
                        />
                      </div>
                      <div 
                        className="h-10 w-10 rounded-lg border"
                        style={{ backgroundColor: newSchool.brandingSecondaryColor }}
                      />
                    </div>
                  </div>
                </div>

                {/* Slogan */}
                <div className="grid gap-2">
                  <Label htmlFor="slogan">Slogan</Label>
                  <Textarea
                    id="slogan"
                    value={newSchool.brandingSlogan}
                    onChange={(e) => setNewSchool({ ...newSchool, brandingSlogan: e.target.value })}
                    placeholder="Excellence académique pour tous..."
                    rows={2}
                  />
                </div>

                {/* Preview */}
                <div className="space-y-2">
                  <Label>Aperçu</Label>
                  <div 
                    className="rounded-lg border p-4 space-y-3"
                    style={{ backgroundColor: 'hsl(var(--card))' }}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="h-14 w-14 rounded-lg flex items-center justify-center text-xl font-bold overflow-hidden bg-muted"
                      >
                        {newSchool.brandingLogo ? (
                          <img src={newSchool.brandingLogo} alt="Logo" className="h-full w-full object-contain" />
                        ) : (
                          <span style={{ color: newSchool.brandingColor }}>
                            {newSchool.name ? newSchool.name.charAt(0) : 'E'}
                          </span>
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{newSchool.name || 'Nom de l\'école'}</h4>
                        {newSchool.brandingSlogan && <p className="text-sm text-muted-foreground">{newSchool.brandingSlogan}</p>}
                      </div>
                    </div>
                    <div 
                      className="h-1.5 rounded-full"
                      style={{ background: `linear-gradient(to right, ${newSchool.brandingColor}, ${newSchool.brandingSecondaryColor})` }}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Annuler</Button>
            <Button onClick={handleCreateSchool} disabled={!newSchool.name || !newSchool.adminEmail || !newSchool.adminName}>
              Créer l'école
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit School Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Modifier l'école</DialogTitle>
            <DialogDescription>
              Modifiez les informations de l'école.
            </DialogDescription>
          </DialogHeader>
          {editingSchool && (
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="grid gap-2">
                <Label htmlFor="edit-name">Nom de l'école</Label>
                <Input
                  id="edit-name"
                  value={editingSchool.name}
                  onChange={(e) => setEditingSchool({ ...editingSchool, name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-type">Type</Label>
                  <Select
                    value={editingSchool.type}
                    onValueChange={(value) => setEditingSchool({ ...editingSchool, type: value as SchoolType })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="private">Privé</SelectItem>
                      <SelectItem value="college">Collège</SelectItem>
                      <SelectItem value="lycee">Lycée</SelectItem>
                      <SelectItem value="university">Université</SelectItem>
                      <SelectItem value="institute">Institut</SelectItem>
                      <SelectItem value="coranic">École Coranique</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-plan">Plan</Label>
                  <Select
                    value={editingSchool.plan}
                    onValueChange={(value) => setEditingSchool({ ...editingSchool, plan: value as SubscriptionPlan })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="free">Gratuit</SelectItem>
                      <SelectItem value="basic">Basique</SelectItem>
                      <SelectItem value="premium">Premium</SelectItem>
                      <SelectItem value="enterprise">Entreprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-city">Ville</Label>
                  <Input
                    id="edit-city"
                    value={editingSchool.city}
                    onChange={(e) => setEditingSchool({ ...editingSchool, city: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-country">Pays</Label>
                  <Input
                    id="edit-country"
                    value={editingSchool.country}
                    onChange={(e) => setEditingSchool({ ...editingSchool, country: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-address">Adresse</Label>
                <Input
                  id="edit-address"
                  value={editingSchool.address || ''}
                  onChange={(e) => setEditingSchool({ ...editingSchool, address: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-email">Email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editingSchool.email}
                  onChange={(e) => setEditingSchool({ ...editingSchool, email: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-phone">Téléphone</Label>
                <Input
                  id="edit-phone"
                  value={editingSchool.phone || ''}
                  onChange={(e) => setEditingSchool({ ...editingSchool, phone: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-adminEmail">Email de l'administrateur</Label>
                <Input
                  id="edit-adminEmail"
                  type="email"
                  value={editingSchool.adminEmail}
                  onChange={(e) => setEditingSchool({ ...editingSchool, adminEmail: e.target.value })}
                />
              </div>
            </div>
          )}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>Annuler</Button>
            <Button onClick={handleUpdateSchool} disabled={!editingSchool?.name || !editingSchool?.email}>
              Enregistrer
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Êtes-vous sûr de vouloir supprimer cette école ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. La school "{schoolToDelete?.name}" sera définitivement supprimée.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Toggle Status Modal */}
      <AlertDialog open={isToggleOpen} onOpenChange={setIsToggleOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {schoolToToggle?.status === 'active' ? 'Désactiver cette école ?' : 'Activer cette école ?'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {schoolToToggle?.status === 'active' 
                ? `L'école "${schoolToToggle?.name}" sera désactivée et ne sera plus accessible.` 
                : `L'école "${schoolToToggle?.name}" sera activée et pourra à nouveau accéder à la plateforme.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={confirmToggle}>
              {schoolToToggle?.status === 'active' ? 'Désactiver' : 'Activer'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Branding Modal */}
      <Dialog open={isBrandingOpen} onOpenChange={setIsBrandingOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Personnaliser le thème de l'école</DialogTitle>
            <DialogDescription>
              Personnalisez l'apparence de l'école : logo, couleurs et slogan.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Settings */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Logo de l'école</Label>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div 
                        className="h-20 w-20 rounded-lg flex items-center justify-center text-2xl font-bold border-2 border-dashed overflow-hidden"
                        style={{ backgroundColor: brandingLogo ? 'transparent' : brandingColor + '20', color: brandingColor }}
                      >
                        {brandingLogo ? (
                          <img src={brandingLogo} alt="Logo" className="h-full w-full object-contain" />
                        ) : (
                          brandingSchool?.name.charAt(0) || 'E'
                        )}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={(e) => handleLogoUpload(e, false)}
                      />
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p>Cliquez ou glissez</p>
                      <p>PNG, JPG jusqu'à 2MB</p>
                    </div>
                  </div>
                </div>

                {/* Primary Color */}
                <div className="space-y-2">
                  <Label>Couleur principale</Label>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <div className="flex gap-2 flex-wrap mb-2">
                        {['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#6366f1'].map((color) => (
                          <button
                            key={color}
                            className={cn(
                              "h-8 w-8 rounded-full transition-transform hover:scale-110",
                              brandingColor === color && "ring-2 ring-offset-2 ring-primary"
                            )}
                            style={{ backgroundColor: color }}
                            onClick={() => setBrandingColor(color)}
                          />
                        ))}
                      </div>
                      <Input
                        placeholder="#3b82f6"
                        value={brandingColor}
                        onChange={(e) => setBrandingColor(e.target.value)}
                        className="font-mono"
                      />
                    </div>
                    <div 
                      className="h-10 w-10 rounded-lg border"
                      style={{ backgroundColor: brandingColor }}
                    />
                  </div>
                </div>

                {/* Secondary Color */}
                <div className="space-y-2">
                  <Label>Couleur secondaire</Label>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <div className="flex gap-2 flex-wrap mb-2">
                        {['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#6366f1'].map((color) => (
                          <button
                            key={color}
                            className={cn(
                              "h-8 w-8 rounded-full transition-transform hover:scale-110",
                              brandingSecondaryColor === color && "ring-2 ring-offset-2 ring-primary"
                            )}
                            style={{ backgroundColor: color }}
                            onClick={() => setBrandingSecondaryColor(color)}
                          />
                        ))}
                      </div>
                      <Input
                        placeholder="#10b981"
                        value={brandingSecondaryColor}
                        onChange={(e) => setBrandingSecondaryColor(e.target.value)}
                        className="font-mono"
                      />
                    </div>
                    <div 
                      className="h-10 w-10 rounded-lg border"
                      style={{ backgroundColor: brandingSecondaryColor }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slogan">Slogan</Label>
                  <Textarea
                    id="slogan"
                    value={brandingSlogan}
                    onChange={(e) => setBrandingSlogan(e.target.value)}
                    placeholder="Excellence académique pour tous..."
                    rows={2}
                  />
                </div>
              </div>

              {/* Preview */}
              <div className="space-y-2">
                <Label>Aperçu</Label>
                <div 
                  className="rounded-lg border p-6 space-y-4"
                  style={{ backgroundColor: 'hsl(var(--card))' }}
                >
                  <div className="flex items-center gap-4">
                    <div 
                      className="h-16 w-16 rounded-lg flex items-center justify-center text-xl font-bold overflow-hidden"
                      style={{ backgroundColor: brandingColor + '20', color: brandingColor }}
                    >
                      {brandingLogo ? (
                        <img src={brandingLogo} alt="Logo" className="h-full w-full object-contain" />
                      ) : (
                        brandingSchool?.name.charAt(0) || 'E'
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{brandingSchool?.name}</h3>
                      {brandingSlogan && <p className="text-sm text-muted-foreground">{brandingSlogan}</p>}
                    </div>
                  </div>
                  <div 
                    className="h-2 rounded-full"
                    style={{ background: `linear-gradient(to right, ${brandingColor}, ${brandingSecondaryColor})` }}
                  />
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 rounded bg-muted/50">
                      <p className="text-lg font-bold" style={{ color: brandingColor }}>1,250</p>
                      <p className="text-xs text-muted-foreground">Élèves</p>
                    </div>
                    <div className="p-2 rounded bg-muted/50">
                      <p className="text-lg font-bold" style={{ color: brandingColor }}>85</p>
                      <p className="text-xs text-muted-foreground">Enseignants</p>
                    </div>
                    <div className="p-2 rounded bg-muted/50">
                      <p className="text-lg font-bold" style={{ color: brandingColor }}>12</p>
                      <p className="text-xs text-muted-foreground">Classes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsBrandingOpen(false)}>Annuler</Button>
            <Button onClick={() => {
              // Apply branding - in real app would call API
              setIsBrandingOpen(false);
            }}>
              Appliquer le thème
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
