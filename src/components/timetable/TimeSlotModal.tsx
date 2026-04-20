import { useState, useEffect } from 'react';
import { 
  TimetableEntry, 
  TimeSlot, 
  DAYS_OF_WEEK,
  Class,
  Teacher,
  Subject
} from '@/types/timetable';
import { mockClasses, mockTeachers, mockSubjects, mockTimeSlots, checkTimeSlotConflict } from '@/data/mockTimetable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { 
  Clock, 
  MapPin, 
  User, 
  BookOpen, 
  AlertTriangle,
  Trash2
} from 'lucide-react';

interface TimeSlotModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entry?: TimetableEntry | null;
  day?: string;
  timeSlot?: TimeSlot;
  classId?: string;
  mode: 'create' | 'edit' | 'view';
  onSave: (data: TimeSlotFormData) => void;
  onDelete?: (entryId: string) => void;
}

export interface TimeSlotFormData {
  id?: string;
  day: string;
  timeSlotId: string;
  classId: string;
  subjectId: string;
  teacherId: string;
  room?: string;
}

export function TimeSlotModal({
  open,
  onOpenChange,
  entry,
  day: initialDay,
  timeSlot: initialTimeSlot,
  classId: initialClassId,
  mode,
  onSave,
  onDelete
}: TimeSlotModalProps) {
  const [formData, setFormData] = useState<TimeSlotFormData>({
    day: initialDay || 'Lundi',
    timeSlotId: initialTimeSlot?.id || '1',
    classId: initialClassId || '',
    subjectId: '',
    teacherId: '',
    room: '',
  });
  const [conflict, setConflict] = useState<{ hasConflict: boolean; message: string }>({ hasConflict: false, message: '' });

  // Réinitialiser le formulaire lorsque la modal s'ouvre avec de nouvelles données
  useEffect(() => {
    if (open) {
      if (entry && mode === 'edit') {
        setFormData({
          id: entry.id,
          day: entry.day,
          timeSlotId: entry.timeSlotId,
          classId: entry.classId,
          subjectId: entry.subjectId,
          teacherId: entry.teacherId,
          room: entry.room || '',
        });
      } else if (mode === 'create') {
        setFormData({
          day: initialDay || 'Lundi',
          timeSlotId: initialTimeSlot?.id || '1',
          classId: initialClassId || '',
          subjectId: '',
          teacherId: '',
          room: '',
        });
      }
      setConflict({ hasConflict: false, message: '' });
    }
  }, [open, entry, mode, initialDay, initialTimeSlot, initialClassId]);

  // Vérifier les conflits lorsque les champs pertinents changent
  useEffect(() => {
    if (mode === 'create' && formData.classId && formData.teacherId && formData.day && formData.timeSlotId) {
      const result = checkTimeSlotConflict(
        formData.day,
        formData.timeSlotId,
        formData.classId,
        formData.teacherId
      );
      setConflict(result);
    } else if (mode === 'edit' && formData.classId && formData.teacherId && formData.day && formData.timeSlotId && entry) {
      const result = checkTimeSlotConflict(
        formData.day,
        formData.timeSlotId,
        formData.classId,
        formData.teacherId,
        entry.id
      );
      setConflict(result);
    }
  }, [formData.day, formData.timeSlotId, formData.classId, formData.teacherId, mode, entry]);

  const handleSubmit = () => {
    if (conflict.hasConflict) {
      return; // Ne pas sauvegarder s'il y a un conflit
    }
    onSave(formData);
    onOpenChange(false);
  };

  const handleDelete = () => {
    if (entry && onDelete) {
      onDelete(entry.id);
      onOpenChange(false);
    }
  };

  const getSelectedTimeSlot = () => {
    return mockTimeSlots.find(t => t.id === formData.timeSlotId);
  };

  const getSelectedClass = () => {
    return mockClasses.find(c => c.id === formData.classId);
  };

  const getSelectedSubject = () => {
    return mockSubjects.find(s => s.id === formData.subjectId);
  };

  const getSelectedTeacher = () => {
    return mockTeachers.find(t => t.id === formData.teacherId);
  };

  const isReadOnly = mode === 'view';
  const canEdit = mode === 'edit' || mode === 'create';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === 'create' ? 'Ajouter un créneau' : 
             mode === 'edit' ? 'Modifier le créneau' : 
             'Détails du cours'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'create' ? 'Ajoutez un nouveau cours à l\'emploi du temps' : 
             mode === 'edit' ? 'Modifiez les informations du cours' : 
             'Informations sur le cours'}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          {/* Conflict Alert */}
          {conflict.hasConflict && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Conflit détecté</AlertTitle>
              <AlertDescription>{conflict.message}</AlertDescription>
            </Alert>
          )}

          {/* View Mode - Display Info */}
          {isReadOnly && entry ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-lg">{entry.subject.name}</p>
                  <p className="text-sm text-muted-foreground">{entry.class.name}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Jour</Label>
                  <p className="font-medium">{entry.day}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Horaire</Label>
                  <p className="font-medium flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {entry.timeSlot.startTime} - {entry.timeSlot.endTime}
                  </p>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Professeur</Label>
                  <p className="font-medium flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {entry.teacher.firstName} {entry.teacher.name}
                  </p>
                </div>
                {entry.room && (
                  <div className="space-y-1">
                    <Label className="text-muted-foreground">Salle</Label>
                    <p className="font-medium flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {entry.room}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Edit/Create Mode */
            <>
              {/* Day */}
              <div className="space-y-2">
                <Label htmlFor="day">Jour</Label>
                <Select 
                  value={formData.day} 
                  onValueChange={(value) => setFormData({...formData, day: value})}
                  disabled={!canEdit}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un jour" />
                  </SelectTrigger>
                  <SelectContent>
                    {DAYS_OF_WEEK.map(day => (
                      <SelectItem key={day} value={day}>{day}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Time Slot */}
              <div className="space-y-2">
                <Label htmlFor="timeSlot">Créneau horaire</Label>
                <Select 
                  value={formData.timeSlotId} 
                  onValueChange={(value) => setFormData({...formData, timeSlotId: value})}
                  disabled={!canEdit}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un créneau" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockTimeSlots.map(slot => (
                      <SelectItem key={slot.id} value={slot.id}>
                        {slot.startTime} - {slot.endTime}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Class */}
              <div className="space-y-2">
                <Label htmlFor="class">Classe</Label>
                <Select 
                  value={formData.classId} 
                  onValueChange={(value) => setFormData({...formData, classId: value})}
                  disabled={!canEdit}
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

              {/* Subject */}
              <div className="space-y-2">
                <Label htmlFor="subject">Matière</Label>
                <Select 
                  value={formData.subjectId} 
                  onValueChange={(value) => setFormData({...formData, subjectId: value})}
                  disabled={!canEdit}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une matière" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockSubjects.map(subject => (
                      <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Teacher */}
              <div className="space-y-2">
                <Label htmlFor="teacher">Professeur</Label>
                <Select 
                  value={formData.teacherId} 
                  onValueChange={(value) => setFormData({...formData, teacherId: value})}
                  disabled={!canEdit}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un professeur" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockTeachers.map(teacher => (
                      <SelectItem key={teacher.id} value={teacher.id}>
                        {teacher.firstName} {teacher.name} - {teacher.subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Room (Optional) */}
              <div className="space-y-2">
                <Label htmlFor="room">Salle (optionnel)</Label>
                <Input 
                  id="room" 
                  value={formData.room}
                  onChange={(e) => setFormData({...formData, room: e.target.value})}
                  placeholder="Ex: Salle 101, Labo Physique"
                  disabled={!canEdit}
                />
              </div>
            </>
          )}
        </div>

        <DialogFooter className="flex-row gap-2 justify-end">
          {mode === 'edit' && onDelete && (
            <Button 
              variant="destructive" 
              onClick={handleDelete}
              className="gap-1"
            >
              <Trash2 className="h-4 w-4" />
              Supprimer
            </Button>
          )}
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {isReadOnly ? 'Fermer' : 'Annuler'}
          </Button>
          {canEdit && (
            <Button 
              onClick={handleSubmit}
              disabled={
                !formData.day || 
                !formData.timeSlotId || 
                !formData.classId || 
                !formData.subjectId || 
                !formData.teacherId ||
                conflict.hasConflict
              }
            >
              {mode === 'create' ? 'Ajouter' : 'Enregistrer'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Boîte de dialogue de confirmation pour la suppression
interface ConfirmDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
}

export function ConfirmDeleteDialog({
  open,
  onOpenChange,
  onConfirm,
  title = 'Confirmer la suppression',
  description = 'Êtes-vous sûr de vouloir supprimer cet élément ? Cette action est irréversible.'
}: ConfirmDeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button variant="destructive" onClick={() => {
            onConfirm();
            onOpenChange(false);
          }}>
            Supprimer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

