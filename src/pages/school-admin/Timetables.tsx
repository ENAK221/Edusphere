import { useState, useMemo } from 'react';
import { 
  Timetable, 
  TimetableEntry, 
  AcademicYear, 
  Semester, 
  Class,
  TimeSlot,
  DAYS_OF_WEEK 
} from '@/types/timetable';
import { 
  mockTimetables, 
  mockAcademicYears, 
  mockSemesters, 
  mockClasses, 
  mockTimeSlots,
  mockSubjects,
  mockTeachers
} from '@/data/mockTimetable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataList, Column } from '@/components/ui/data-list';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { TimetableGrid } from '@/components/timetable/TimetableGrid';
import { TimeSlotModal, TimeSlotFormData, ConfirmDeleteDialog } from '@/components/timetable/TimeSlotModal';
import { 
  Calendar, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Copy,
  ToggleLeft,
  ToggleRight,
  Search,
  Filter,
  Clock,
  BookOpen,
  Users,
  AlertTriangle
} from 'lucide-react';

export default function Timetables() {
  // State
  const [timetables, setTimetables] = useState<Timetable[]>(mockTimetables);
  const [selectedTimetable, setSelectedTimetable] = useState<Timetable | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isTimeSlotModalOpen, setIsTimeSlotModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [timetableToDelete, setTimetableToDelete] = useState<Timetable | null>(null);
  const [selectedEntry, setSelectedEntry] = useState<TimetableEntry | null>(null);
  const [timeSlotMode, setTimeSlotMode] = useState<'create' | 'edit' | 'view'>('create');
  const [newTimeSlot, setNewTimeSlot] = useState<{ day: string; timeSlot: TimeSlot } | null>(null);
  
  // Filters
  const [filters, setFilters] = useState({
    academicYearId: 'all',
    semesterId: 'all',
    classId: 'all',
    search: '',
  });

  // Create form state
  const [createForm, setCreateForm] = useState({
    academicYearId: '',
    semesterId: '',
    classId: '',
  });

  // Filtered timetables
  const filteredTimetables = useMemo(() => {
    return timetables.filter(timetable => {
      if (filters.academicYearId !== 'all' && timetable.academicYearId !== filters.academicYearId) return false;
      if (filters.semesterId !== 'all' && timetable.semesterId !== filters.semesterId) return false;
      if (filters.classId !== 'all' && timetable.classId !== filters.classId) return false;
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        if (!timetable.class.name.toLowerCase().includes(searchLower) &&
            !timetable.academicYear.name.toLowerCase().includes(searchLower) &&
            !timetable.semester.name.toLowerCase().includes(searchLower)) {
          return false;
        }
      }
      return true;
    });
  }, [timetables, filters]);

  // Get active semesters for selected academic year
  const availableSemesters = useMemo(() => {
    if (!createForm.academicYearId) return [];
    return mockSemesters.filter(s => s.academicYearId === createForm.academicYearId);
  }, [createForm.academicYearId]);

  // Reset semester when academic year changes
  const handleAcademicYearChange = (yearId: string) => {
    setCreateForm({
      ...createForm,
      academicYearId: yearId,
      semesterId: '',
    });
  };

  // Create new timetable
  const handleCreateTimetable = () => {
    const academicYear = mockAcademicYears.find(y => y.id === createForm.academicYearId);
    const semester = mockSemesters.find(s => s.id === createForm.semesterId);
    const classData = mockClasses.find(c => c.id === createForm.classId);

    if (!academicYear || !semester || !classData) return;

    const newTimetable: Timetable = {
      id: Date.now().toString(),
      academicYearId: createForm.academicYearId,
      academicYear,
      semesterId: createForm.semesterId,
      semester,
      classId: createForm.classId,
      class: classData,
      status: 'active',
      entries: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setTimetables([...timetables, newTimetable]);
    setIsCreateDialogOpen(false);
    setCreateForm({ academicYearId: '', semesterId: '', classId: '' });
  };

  // View timetable details
  const handleViewTimetable = (timetable: Timetable) => {
    setSelectedTimetable(timetable);
    setIsViewDialogOpen(true);
  };

  // Edit entry
  const handleEditEntry = (entry: TimetableEntry) => {
    setSelectedEntry(entry);
    setTimeSlotMode('edit');
    setIsTimeSlotModalOpen(true);
  };

  // Add new entry
  const handleAddEntry = (day: string, timeSlot: TimeSlot) => {
    setSelectedEntry(null);
    setNewTimeSlot({ day, timeSlot });
    setTimeSlotMode('create');
    setIsTimeSlotModalOpen(true);
  };

  // View entry details
  const handleViewEntry = (entry: TimetableEntry) => {
    setSelectedEntry(entry);
    setTimeSlotMode('view');
    setIsTimeSlotModalOpen(true);
  };

  // Save time slot (create or edit)
  const handleSaveTimeSlot = (data: TimeSlotFormData) => {
    if (!selectedTimetable) return;

    const subject = mockSubjects.find(s => s.id === data.subjectId);
    const teacher = mockTeachers.find(t => t.id === data.teacherId);
    const timeSlot = mockTimeSlots.find(t => t.id === data.timeSlotId);
    const classData = mockClasses.find(c => c.id === data.classId);

    if (!subject || !teacher || !timeSlot || !classData) return;

    const entryData: TimetableEntry = {
      id: data.id || Date.now().toString(),
      timetableId: selectedTimetable.id,
      day: data.day as typeof DAYS_OF_WEEK[number],
      timeSlotId: data.timeSlotId,
      timeSlot,
      subjectId: data.subjectId,
      subject,
      teacherId: data.teacherId,
      teacher,
      classId: data.classId,
      class: classData,
      room: data.room,
    };

    let updatedTimetable: Timetable;

    if (timeSlotMode === 'create') {
      // Add new entry
      updatedTimetable = {
        ...selectedTimetable,
        entries: [...selectedTimetable.entries, entryData],
        updatedAt: new Date().toISOString(),
      };
    } else {
      // Edit existing entry
      updatedTimetable = {
        ...selectedTimetable,
        entries: selectedTimetable.entries.map(e => 
          e.id === data.id ? entryData : e
        ),
        updatedAt: new Date().toISOString(),
      };
    }

    // Update state
    setTimetables(timetables.map(t => 
      t.id === selectedTimetable.id ? updatedTimetable : t
    ));
    setSelectedTimetable(updatedTimetable);
  };

  // Delete entry
  const handleDeleteEntry = (entryId: string) => {
    if (!selectedTimetable) return;

    const updatedTimetable: Timetable = {
      ...selectedTimetable,
      entries: selectedTimetable.entries.filter(e => e.id !== entryId),
      updatedAt: new Date().toISOString(),
    };

    setTimetables(timetables.map(t => 
      t.id === selectedTimetable.id ? updatedTimetable : t
    ));
    setSelectedTimetable(updatedTimetable);
    setIsTimeSlotModalOpen(false);
  };

  // Delete timetable
  const handleDeleteTimetable = () => {
    if (!timetableToDelete) return;
    setTimetables(timetables.filter(t => t.id !== timetableToDelete.id));
    setTimetableToDelete(null);
  };

  // Toggle timetable status
  const handleToggleStatus = (timetable: Timetable) => {
    const updatedTimetables = timetables.map(t => {
      if (t.id === timetable.id) {
        return {
          ...t,
          status: t.status === 'active' ? 'inactive' as const : 'active' as const,
          updatedAt: new Date().toISOString(),
        };
      }
      return t;
    });
    setTimetables(updatedTimetables);
  };

  // Duplicate timetable to another semester
  const handleDuplicateTimetable = (timetable: Timetable, targetSemesterId: string) => {
    const targetSemester = mockSemesters.find(s => s.id === targetSemesterId);
    if (!targetSemester) return;

    // Check if timetable already exists for target semester
    const exists = timetables.find(t => 
      t.classId === timetable.classId && t.semesterId === targetSemesterId
    );

    if (exists) {
      alert('Un emploi du temps existe déjà pour ce semestre');
      return;
    }

    const newTimetable: Timetable = {
      ...timetable,
      id: Date.now().toString(),
      semesterId: targetSemesterId,
      semester: targetSemester,
      status: 'active',
      entries: timetable.entries.map(e => ({
        ...e,
        id: `${Date.now()}-${Math.random()}`,
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setTimetables([...timetables, newTimetable]);
  };

  // DataList columns
  const columns: Column<Timetable>[] = [
    {
      key: 'class',
      label: 'Classe',
      sortable: true,
      render: (timetable) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Users className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{timetable.class.name}</p>
            <p className="text-xs text-muted-foreground">{timetable.class.level}</p>
          </div>
        </div>
      )
    },
    {
      key: 'semester',
      label: 'Période',
      render: (timetable) => (
        <div>
          <p className="font-medium">{timetable.semester.name}</p>
          <p className="text-xs text-muted-foreground">{timetable.academicYear.name}</p>
        </div>
      )
    },
    {
      key: 'entries',
      label: 'Cours',
      render: (timetable) => (
        <span className="flex items-center gap-1">
          <BookOpen className="h-3 w-3" />
          {timetable.entries.length} cours
        </span>
      )
    },
    {
      key: 'status',
      label: 'Statut',
      render: (timetable) => (
        <Badge variant={timetable.status === 'active' ? 'default' : 'secondary'}>
          {timetable.status === 'active' ? 'Actif' : 'Inactif'}
        </Badge>
      )
    },
  ];

  // Grid item
  const gridItem = (timetable: Timetable) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Calendar className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{timetable.class.name}</h3>
            <Badge variant={timetable.status === 'active' ? 'default' : 'secondary'}>
              {timetable.status === 'active' ? 'Actif' : 'Inactif'}
            </Badge>
          </div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {timetable.semester.name} - {timetable.academicYear.name}
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          {timetable.entries.length} cours programmés
        </span>
      </div>
      <div className="flex gap-2 pt-2">
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => handleViewTimetable(timetable)}>
          <Eye className="h-3 w-3" />
          Voir
        </Button>
        <Button variant="outline" size="sm" className="gap-1 flex-1" onClick={() => handleToggleStatus(timetable)}>
          {timetable.status === 'active' ? <ToggleRight className="h-3 w-3" /> : <ToggleLeft className="h-3 w-3" />}
          {timetable.status === 'active' ? 'Désactiver' : 'Activer'}
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setTimetableToDelete(timetable)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer l'emploi du temps</AlertDialogTitle>
              <AlertDialogDescription>
                Êtes-vous sûr de vouloir supprimer l'emploi du temps de {timetable.class.name} pour {timetable.semester.name} ? Cette action est irréversible.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteTimetable} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Supprimer
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );

  // Filter options
  const filterOptions = [
    {
      key: 'academicYearId',
      label: 'Année académique',
      options: [
        { value: 'all', label: 'Toutes' },
        ...mockAcademicYears.map(y => ({ value: y.id, label: y.name }))
      ]
    },
    {
      key: 'semesterId',
      label: 'Semestre',
      options: [
        { value: 'all', label: 'Tous' },
        ...mockSemesters.map(s => ({ value: s.id, label: `${s.name} - ${s.academicYearName}` }))
      ]
    },
    {
      key: 'classId',
      label: 'Classe',
      options: [
        { value: 'all', label: 'Toutes' },
        ...mockClasses.map(c => ({ value: c.id, label: c.name }))
      ]
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Emplois du Temps</h1>
          <p className="text-muted-foreground">
            Gérez les emplois du temps des classes
          </p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={() => setCreateForm({ academicYearId: '', semesterId: '', classId: '' })}>
              <Plus className="h-4 w-4" />
              Nouvel Emploi du Temps
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Créer un nouvel emploi du temps</DialogTitle>
              <DialogDescription>
                Sélectionnez la classe, l'année académique et le semestre
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="academicYear">Année académique</Label>
                <Select 
                  value={createForm.academicYearId} 
                  onValueChange={handleAcademicYearChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une année" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockAcademicYears.map(year => (
                      <SelectItem key={year.id} value={year.id}>{year.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="semester">Semestre</Label>
                <Select 
                  value={createForm.semesterId}
                  onValueChange={(value) => setCreateForm({...createForm, semesterId: value})}
                  disabled={!createForm.academicYearId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un semestre" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableSemesters.map(semester => (
                      <SelectItem key={semester.id} value={semester.id}>{semester.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="class">Classe</Label>
                <Select 
                  value={createForm.classId}
                  onValueChange={(value) => setCreateForm({...createForm, classId: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une classe" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockClasses.map(cls => (
                      <SelectItem key={cls.id} value={cls.id}>{cls.name} - {cls.level}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Annuler</Button>
              <Button 
                onClick={handleCreateTimetable}
                disabled={!createForm.academicYearId || !createForm.semesterId || !createForm.classId}
              >
                Créer l'emploi du temps
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher..."
            className="pl-10"
            value={filters.search}
            onChange={(e) => setFilters({...filters, search: e.target.value})}
          />
        </div>
        <Select
          value={filters.academicYearId}
          onValueChange={(value) => setFilters({...filters, academicYearId: value})}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Année académique" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les années</SelectItem>
            {mockAcademicYears.map(year => (
              <SelectItem key={year.id} value={year.id}>{year.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={filters.semesterId}
          onValueChange={(value) => setFilters({...filters, semesterId: value})}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Semestre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les semestres</SelectItem>
            {mockSemesters.map(semester => (
              <SelectItem key={semester.id} value={semester.id}>{semester.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={filters.classId}
          onValueChange={(value) => setFilters({...filters, classId: value})}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Classe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les classes</SelectItem>
            {mockClasses.map(cls => (
              <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Timetables List */}
      <DataList
        data={filteredTimetables}
        columns={columns}
        defaultView="grid"
        gridItem={gridItem}
        emptyMessage="Aucun emploi du temps trouvé"
        itemsPerPage={6}
      />

      {/* View/Edit Timetable Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[90vw] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Emploi du Temps - {selectedTimetable?.class.name}
            </DialogTitle>
            <DialogDescription>
              {selectedTimetable?.semester.name} - {selectedTimetable?.academicYear.name}
            </DialogDescription>
          </DialogHeader>
          
          {selectedTimetable && (
            <div className="space-y-4">
              {/* Quick Actions */}
              <div className="flex gap-2 flex-wrap">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-1">
                      <Copy className="h-4 w-4" />
                      Dupliquer vers...
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Dupliquer l'emploi du temps</DialogTitle>
                      <DialogDescription>
                        Vers quel semestre souhaitez-vous dupliquer cet emploi du temps ?
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2 py-4">
                      {mockSemesters
                        .filter(s => s.id !== selectedTimetable.semesterId)
                        .map(semester => (
                          <Button
                            key={semester.id}
                            variant="outline"
                            className="w-full justify-start"
                            onClick={() => {
                              handleDuplicateTimetable(selectedTimetable, semester.id);
                            }}
                          >
                            {semester.name} - {semester.academicYearName}
                          </Button>
                        ))}
                    </div>
                  </DialogContent>
                </Dialog>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-1"
                  onClick={() => handleToggleStatus(selectedTimetable)}
                >
                  {selectedTimetable.status === 'active' ? (
                    <>Désactiver</>
                  ) : (
                    <>Activer</>
                  )}
                </Button>
              </div>

              {/* Timetable Grid */}
              <TimetableGrid
                entries={selectedTimetable.entries}
                timeSlots={mockTimeSlots}
                editable={true}
                onEditEntry={handleEditEntry}
                onAddEntry={handleAddEntry}
                onEntryClick={handleViewEntry}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Time Slot Modal */}
      <TimeSlotModal
        open={isTimeSlotModalOpen}
        onOpenChange={setIsTimeSlotModalOpen}
        entry={selectedEntry}
        day={newTimeSlot?.day}
        timeSlot={newTimeSlot?.timeSlot}
        classId={selectedTimetable?.classId}
        mode={timeSlotMode}
        onSave={handleSaveTimeSlot}
        onDelete={handleDeleteEntry}
      />

      {/* Delete Confirmation */}
      <ConfirmDeleteDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleDeleteTimetable}
        title="Supprimer l'emploi du temps"
        description={`Êtes-vous sûr de vouloir supprimer l'emploi du temps de ${timetableToDelete?.class.name} pour ${timetableToDelete?.semester.name} ? Cette action est irréversible.`}
      />
    </div>
  );
}

