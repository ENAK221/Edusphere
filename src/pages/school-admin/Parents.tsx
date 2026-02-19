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
  Home,
  Plus,
  Mail,
  Phone,
  Users,
  Edit,
  Trash2,
  GraduationCap,
  User,
  ChevronLeft,
  ChevronRight,
  List,
  Grid
} from 'lucide-react';

interface Parent {
  id: string;
  name: string;
  firstName: string;
  email: string;
  phone: string;
  children: number;
  childClass: string;
  childClassId: string;
  status: string;
}

const initialParents: Parent[] = [
  { id: '1', name: 'Diop', firstName: 'Mariama', email: 'mariama.diop@email.sn', phone: '+221 77 111 22 33', children: 2, childClass: 'Terminale S1', childClassId: '1', status: 'active' },
  { id: '2', name: 'Fall', firstName: 'Cheikh', email: 'cheikh.fall@email.sn', phone: '+221 78 222 33 44', children: 1, childClass: '1ère S1', childClassId: '3', status: 'active' },
  { id: '3', name: 'Barry', firstName: 'Fatou', email: 'fatou.barry@email.sn', phone: '+221 76 333 44 55', children: 3, childClass: '2nde A', childClassId: '4', status: 'active' },
  { id: '4', name: 'Ndiaye', firstName: 'Ibrahima', email: 'ibrahima.ndiaye@email.sn', phone: '+221 75 444 55 66', children: 1, childClass: '3ème A', childClassId: '5', status: 'inactive' },
  { id: '5', name: 'Sy', firstName: 'Ousmane', email: 'ousmane.sy@email.sn', phone: '+221 70 555 66 77', children: 2, childClass: 'Terminale S2', childClassId: '2', status: 'active' },
  { id: '6', name: 'Ndiaye', firstName: 'Aïssatou', email: 'aissatou.ndiaye@email.sn', phone: '+221 76 666 77 88', children: 1, childClass: 'Terminale S1', childClassId: '1', status: 'active' },
  { id: '7', name: 'Ba', firstName: 'Mamadou', email: 'mamadou.ba@email.sn', phone: '+221 77 777 88 99', children: 2, childClass: 'Terminale S1', childClassId: '1', status: 'active' },
  { id: '8', name: 'Sow', firstName: 'Ali', email: 'ali.sow@email.sn', phone: '+221 78 888 99 00', children: 1, childClass: 'Terminale S1', childClassId: '1', status: 'active' },
  { id: '9', name: 'Camara', firstName: 'Moussa', email: 'moussa.camara@email.sn', phone: '+221 76 999 00 11', children: 3, childClass: 'Terminale S1', childClassId: '1', status: 'active' },
  { id: '10', name: 'Thiam', firstName: 'Ousmane', email: 'ousmane.thiam@email.sn', phone: '+221 75 000 11 22', children: 1, childClass: 'Terminale S1', childClassId: '1', status: 'inactive' },
  { id: '11', name: 'Ka', firstName: 'Cheikh', email: 'cheikh.ka@email.sn', phone: '+221 70 111 22 33', children: 2, childClass: 'Terminale S1', childClassId: '1', status: 'active' },
  { id: '12', name: 'Traoré', firstName: 'Mariama', email: 'mariama.traore@email.sn', phone: '+221 77 222 33 44', children: 1, childClass: 'Terminale S1', childClassId: '1', status: 'active' },
];

const classes = [
  { id: '1', name: 'Terminale S1' },
  { id: '2', name: 'Terminale S2' },
  { id: '3', name: '1ère S1' },
  { id: '4', name: '2nde A' },
  { id: '5', name: '3ème A' },
  { id: '6', name: '4ème B' },
];

export default function Parents() {
  const [parents, setParents] = useState<Parent[]>(initialParents);
  const [selectedClassId, setSelectedClassId] = useState<string>('1');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedParent, setSelectedParent] = useState<Parent | null>(null);
  const [parentToDelete, setParentToDelete] = useState<Parent | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [formData, setFormData] = useState({
    name: '',
    firstName: '',
    email: '',
    phone: '',
    children: '1',
    childClassId: '',
  });

  // Filter parents by selected class and status
  const filteredParents = useMemo(() => {
    let result = parents.filter(p => p.childClassId === selectedClassId);
    
    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter(p => p.status === statusFilter);
    }
    
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.firstName.toLowerCase().includes(query) ||
        p.email.toLowerCase().includes(query)
      );
    }
    return result;
  }, [parents, selectedClassId, statusFilter, searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredParents.length / itemsPerPage);
  const paginatedParents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredParents.slice(start, start + itemsPerPage);
  }, [filteredParents, currentPage]);

  const selectedClass = classes.find(c => c.id === selectedClassId);
  const classParents = parents.filter(p => p.childClassId === selectedClassId);

  const handleAddParent = () => {
    const newParent: Parent = {
      id: Date.now().toString(),
      name: formData.name,
      firstName: formData.firstName,
      email: formData.email,
      phone: formData.phone,
      children: parseInt(formData.children),
      childClass: classes.find(c => c.id === formData.childClassId)?.name || '',
      childClassId: formData.childClassId,
      status: 'active',
    };
    setParents([...parents, newParent]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditParent = () => {
    if (!selectedParent) return;
    const updatedParents = parents.map(p => 
      p.id === selectedParent.id 
        ? {
            ...p,
            name: formData.name,
            firstName: formData.firstName,
            email: formData.email,
            phone: formData.phone,
            children: parseInt(formData.children),
            childClass: classes.find(c => c.id === formData.childClassId)?.name || p.childClass,
            childClassId: formData.childClassId,
          }
        : p
    );
    setParents(updatedParents);
    setIsEditDialogOpen(false);
    setSelectedParent(null);
    resetForm();
  };

  const handleDeleteParent = () => {
    if (!parentToDelete) return;
    setParents(parents.filter(p => p.id !== parentToDelete.id));
    setParentToDelete(null);
  };

  const openEditDialog = (parent: Parent) => {
    setSelectedParent(parent);
    setFormData({
      name: parent.name,
      firstName: parent.firstName,
      email: parent.email,
      phone: parent.phone,
      children: parent.children.toString(),
      childClassId: parent.childClassId,
    });
    setIsEditDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      firstName: '',
      email: '',
      phone: '',
      children: '1',
      childClassId: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Parents</h1>
          <p className="text-muted-foreground">
            Gérez les comptes parents
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="h-4 w-4" />
              Nouveau Parent
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Ajouter un nouveau parent</DialogTitle>
              <DialogDescription>
                Remplissez les informations du parent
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
                  placeholder="email@email.sn"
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
                  <Label htmlFor="children">Nombre d'enfants</Label>
                  <Input 
                    id="children" 
                    type="number"
                    min="1"
                    value={formData.children}
                    onChange={(e) => setFormData({...formData, children: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="childClass">Classe enfant</Label>
                  <Select value={formData.childClassId} onValueChange={(value) => setFormData({...formData, childClassId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map((cls) => (
                        <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleAddParent} disabled={!formData.name || !formData.firstName || !formData.email}>
                Ajouter le parent
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Modifier le parent</DialogTitle>
              <DialogDescription>
                Modifiez les informations du parent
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
                  <Label htmlFor="editChildren">Nombre d'enfants</Label>
                  <Input 
                    id="editChildren" 
                    type="number"
                    min="1"
                    value={formData.children}
                    onChange={(e) => setFormData({...formData, children: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editChildClass">Classe enfant</Label>
                  <Select value={formData.childClassId} onValueChange={(value) => setFormData({...formData, childClassId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map((cls) => (
                        <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleEditParent} disabled={!formData.name || !formData.firstName || !formData.email}>
                Enregistrer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="flex-1">
          <Input 
            placeholder="Rechercher un parent..."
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
                  {cls.name} ({parents.filter(p => p.childClassId === cls.id).length})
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
            <GraduationCap className="h-5 w-5" />
            Parents d'élèves de {selectedClass?.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{classParents.length}</p>
                <p className="text-sm text-muted-foreground">Parents</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{classParents.filter(p => p.phone).length}</p>
                <p className="text-sm text-muted-foreground">Avec téléphone</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{classParents.filter(p => p.email).length}</p>
                <p className="text-sm text-muted-foreground">Avec email</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{classParents.filter(p => p.status === 'active').length}</p>
                <p className="text-sm text-muted-foreground">Actifs</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Parents View - Grid or List */}
      {filteredParents.length === 0 ? (
        <Card className="shadow-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Aucun parent trouvé dans cette classe</p>
          </CardContent>
        </Card>
      ) : viewMode === 'grid' ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginatedParents.map((parent) => (
            <Card key={parent.id} className="shadow-card hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {parent.firstName[0]}{parent.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{parent.firstName} {parent.name}</h3>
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
                      <GraduationCap className="h-3 w-3" />
                      {parent.children} enfant(s) - {parent.childClass}
                    </span>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => openEditDialog(parent)}>
                      <Edit className="h-3 w-3" />
                      Modifier
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setParentToDelete(parent)}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Supprimer le parent</AlertDialogTitle>
                          <AlertDialogDescription>
                            Êtes-vous sûr de vouloir supprimer {parent.firstName} {parent.name} ?
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction onClick={handleDeleteParent} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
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
              {(currentPage - 1) * itemsPerPage + 1} à {Math.min(currentPage * itemsPerPage, filteredParents.length)} sur {filteredParents.length} parents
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
                  <TableHead>Parent</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Téléphone</TableHead>
                  <TableHead>Enfants</TableHead>
                  <TableHead>Classe</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedParents.map((parent) => (
                  <TableRow key={parent.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {parent.firstName[0]}{parent.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{parent.firstName} {parent.name}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{parent.email}</TableCell>
                    <TableCell>{parent.phone}</TableCell>
                    <TableCell>{parent.children} enfant(s)</TableCell>
                    <TableCell>{parent.childClass}</TableCell>
                    <TableCell>
                      <Badge variant={parent.status === 'active' ? 'secondary' : 'outline'}>
                        {parent.status === 'active' ? 'Actif' : 'Inactif'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => openEditDialog(parent)}>
                          <Edit className="h-3 w-3 mr-1" />
                          Modifier
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setParentToDelete(parent)}>
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Supprimer le parent</AlertDialogTitle>
                              <AlertDialogDescription>
                                Êtes-vous sûr de vouloir supprimer {parent.firstName} {parent.name} ?
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Annuler</AlertDialogCancel>
                              <AlertDialogAction onClick={handleDeleteParent} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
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
              {(currentPage - 1) * itemsPerPage + 1} à {Math.min(currentPage * itemsPerPage, filteredParents.length)} sur {filteredParents.length} parents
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

