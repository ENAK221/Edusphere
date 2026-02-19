// Données mock pour le système d'Emplois du Temps (EDT)
import { 
  AcademicYear, 
  Semester, 
  Class, 
  Teacher, 
  Subject, 
  TimeSlot, 
  Timetable,
  TimetableEntry,
  DAYS_OF_WEEK,
  DEFAULT_TIME_SLOTS
} from '@/types/timetable';

// Années académiques
export const mockAcademicYears: AcademicYear[] = [
  { id: '1', name: '2024-2025', status: 'active', startDate: '01/10/2024', endDate: '30/06/2025' },
  { id: '2', name: '2023-2024', status: 'completed', startDate: '01/10/2023', endDate: '30/06/2024' },
  { id: '3', name: '2025-2026', status: 'draft', startDate: '01/10/2025', endDate: '30/06/2026' },
];

// Semestres
export const mockSemesters: Semester[] = [
  { id: '1', name: 'Semestre 1', academicYearId: '1', academicYearName: '2024-2025', startDate: '01/10/2024', endDate: '28/02/2025', status: 'completed' },
  { id: '2', name: 'Semestre 2', academicYearId: '1', academicYearName: '2024-2025', startDate: '01/03/2025', endDate: '30/06/2025', status: 'active' },
  { id: '3', name: 'Semestre 1', academicYearId: '2', academicYearName: '2023-2024', startDate: '01/10/2023', endDate: '28/02/2024', status: 'completed' },
  { id: '4', name: 'Semestre 2', academicYearId: '2', academicYearName: '2023-2024', startDate: '01/03/2024', endDate: '30/06/2024', status: 'completed' },
];

// Classes
export const mockClasses: Class[] = [
  { id: '1', name: 'Terminale S1', level: 'Terminale', capacity: 40 },
  { id: '2', name: 'Terminale S2', level: 'Terminale', capacity: 40 },
  { id: '3', name: '1ère S1', level: 'Première', capacity: 40 },
  { id: '4', name: '1ère L', level: 'Première', capacity: 35 },
  { id: '5', name: '2nde A', level: 'Seconde', capacity: 40 },
  { id: '6', name: '2nde C', level: 'Seconde', capacity: 40 },
  { id: '7', name: '3ème A', level: 'Troisième', capacity: 40 },
  { id: '8', name: '4ème B', level: 'Quatrième', capacity: 38 },
  { id: '9', name: '5ème A', level: 'Cinquième', capacity: 40 },
  { id: '10', name: '6ème A', level: 'Sixième', capacity: 42 },
];

// Professeurs
export const mockTeachers: Teacher[] = [
  { id: '1', firstName: 'Mamadou', name: 'Diop', email: 'm.diop@ecole.sn', subject: 'Mathématiques', subjectId: '1' },
  { id: '2', firstName: 'Fatou', name: 'Ba', email: 'f.ba@ecole.sn', subject: 'Français', subjectId: '2' },
  { id: '3', firstName: 'Ibrahima', name: 'Ndiaye', email: 'i.ndiaye@ecole.sn', subject: 'Physique', subjectId: '3' },
  { id: '4', firstName: 'Aïssatou', name: 'Sow', email: 'a.sow@ecole.sn', subject: 'Anglais', subjectId: '4' },
  { id: '5', firstName: 'Ousmane', name: 'Fall', email: 'o.fall@ecole.sn', subject: 'Histoire-Géo', subjectId: '5' },
  { id: '6', firstName: 'Mariam', name: 'Sy', email: 'm.sy@ecole.sn', subject: 'Philosophie', subjectId: '6' },
  { id: '7', firstName: 'Cheikh', name: 'Touré', email: 'c.toure@ecole.sn', subject: 'SVT', subjectId: '7' },
  { id: '8', firstName: 'Moussa', name: 'Kané', email: 'm.kane@ecole.sn', subject: 'EPS', subjectId: '8' },
  { id: '9', firstName: 'Ndeye', name: 'Diop', email: 'n.diop@ecole.sn', subject: 'Physique', subjectId: '3' },
];

// Matières
export const mockSubjects: Subject[] = [
  { id: '1', name: 'Mathématiques', coefficient: 5 },
  { id: '2', name: 'Français', coefficient: 4 },
  { id: '3', name: 'Physique', coefficient: 4 },
  { id: '4', name: 'Anglais', coefficient: 3 },
  { id: '5', name: 'Histoire-Géo', coefficient: 2 },
  { id: '6', name: 'Philosophie', coefficient: 3 },
  { id: '7', name: 'SVT', coefficient: 4 },
  { id: '8', name: 'EPS', coefficient: 2 },
  { id: '9', name: 'Espagnol', coefficient: 2 },
  { id: '10', name: 'Dessin', coefficient: 1 },
];

// Créneaux horaires
export const mockTimeSlots: TimeSlot[] = DEFAULT_TIME_SLOTS;

// Fonction pour générer des entrées d'EDT
function generateTimetableEntries(timetableId: string, classId: string, semesterId: string): TimetableEntry[] {
  const entries: TimetableEntry[] = [];
  const classData = mockClasses.find(c => c.id === classId);
  
  // Schedule definitions for different class levels
  const schedules: Record<string, { day: typeof DAYS_OF_WEEK[number]; timeSlotId: string; subjectId: string; teacherId: string; room?: string }[]> = {
    '1': [ // Terminale S1
      { day: 'Lundi', timeSlotId: '1', subjectId: '1', teacherId: '1', room: 'Salle 101' },
      { day: 'Lundi', timeSlotId: '2', subjectId: '1', teacherId: '1', room: 'Salle 101' },
      { day: 'Lundi', timeSlotId: '3', subjectId: '3', teacherId: '3', room: 'Labo Physique' },
      { day: 'Mardi', timeSlotId: '1', subjectId: '2', teacherId: '2', room: 'Salle 102' },
      { day: 'Mardi', timeSlotId: '2', subjectId: '2', teacherId: '2', room: 'Salle 102' },
      { day: 'Mardi', timeSlotId: '4', subjectId: '6', teacherId: '6', room: 'Salle 103' },
      { day: 'Mercredi', timeSlotId: '1', subjectId: '7', teacherId: '7', room: 'Labo SVT' },
      { day: 'Mercredi', timeSlotId: '2', subjectId: '4', teacherId: '4', room: 'Salle 104' },
      { day: 'Mercredi', timeSlotId: '3', subjectId: '1', teacherId: '1', room: 'Salle 101' },
      { day: 'Jeudi', timeSlotId: '1', subjectId: '3', teacherId: '3', room: 'Labo Physique' },
      { day: 'Jeudi', timeSlotId: '2', subjectId: '5', teacherId: '5', room: 'Salle 105' },
      { day: 'Vendredi', timeSlotId: '1', subjectId: '1', teacherId: '1', room: 'Salle 101' },
      { day: 'Vendredi', timeSlotId: '2', subjectId: '8', teacherId: '8', room: 'Gymnase' },
    ],
    '2': [ // Terminale S2
      { day: 'Lundi', timeSlotId: '1', subjectId: '1', teacherId: '1', room: 'Salle 201' },
      { day: 'Lundi', timeSlotId: '2', subjectId: '6', teacherId: '6', room: 'Salle 202' },
      { day: 'Mardi', timeSlotId: '1', subjectId: '2', teacherId: '2', room: 'Salle 203' },
      { day: 'Mardi', timeSlotId: '2', subjectId: '3', teacherId: '9', room: 'Labo Physique' },
      { day: 'Mercredi', timeSlotId: '1', subjectId: '4', teacherId: '4', room: 'Salle 204' },
      { day: 'Mercredi', timeSlotId: '2', subjectId: '1', teacherId: '1', room: 'Salle 201' },
      { day: 'Jeudi', timeSlotId: '1', subjectId: '5', teacherId: '5', room: 'Salle 205' },
      { day: 'Jeudi', timeSlotId: '2', subjectId: '2', teacherId: '2', room: 'Salle 203' },
      { day: 'Vendredi', timeSlotId: '1', subjectId: '7', teacherId: '7', room: 'Labo SVT' },
      { day: 'Vendredi', timeSlotId: '2', subjectId: '8', teacherId: '8', room: 'Gymnase' },
    ],
    '3': [ // 1ère S1
      { day: 'Lundi', timeSlotId: '1', subjectId: '1', teacherId: '1', room: 'Salle 301' },
      { day: 'Lundi', timeSlotId: '2', subjectId: '2', teacherId: '2', room: 'Salle 302' },
      { day: 'Mardi', timeSlotId: '1', subjectId: '3', teacherId: '3', room: 'Labo Physique' },
      { day: 'Mardi', timeSlotId: '2', subjectId: '7', teacherId: '7', room: 'Labo SVT' },
      { day: 'Mercredi', timeSlotId: '1', subjectId: '4', teacherId: '4', room: 'Salle 304' },
      { day: 'Mercredi', timeSlotId: '2', subjectId: '5', teacherId: '5', room: 'Salle 305' },
      { day: 'Jeudi', timeSlotId: '1', subjectId: '1', teacherId: '1', room: 'Salle 301' },
      { day: 'Jeudi', timeSlotId: '2', subjectId: '3', teacherId: '3', room: 'Labo Physique' },
      { day: 'Vendredi', timeSlotId: '1', subjectId: '2', teacherId: '2', room: 'Salle 302' },
      { day: 'Vendredi', timeSlotId: '2', subjectId: '8', teacherId: '8', room: 'Gymnase' },
    ],
  };

  const schedule = schedules[classId] || schedules['1'];

  schedule.forEach((item, index) => {
    const timeSlot = mockTimeSlots.find(t => t.id === item.timeSlotId);
    const subject = mockSubjects.find(s => s.id === item.subjectId);
    const teacher = mockTeachers.find(t => t.id === item.teacherId);

    if (timeSlot && subject && teacher && classData) {
      entries.push({
        id: `${timetableId}-entry-${index + 1}`,
        timetableId,
        day: item.day,
        timeSlotId: item.timeSlotId,
        timeSlot,
        subjectId: item.subjectId,
        subject,
        teacherId: item.teacherId,
        teacher,
        classId,
        class: classData,
        room: item.room,
      });
    }
  });

  return entries;
}

// Emplois du temps
export const mockTimetables: Timetable[] = [
  {
    id: '1',
    academicYearId: '1',
    academicYear: mockAcademicYears[0],
    semesterId: '1',
    semester: mockSemesters[0],
    classId: '1',
    class: mockClasses[0],
    status: 'active',
    entries: generateTimetableEntries('1', '1', '1'),
    createdAt: '2024-09-15',
    updatedAt: '2024-10-01',
  },
  {
    id: '2',
    academicYearId: '1',
    academicYear: mockAcademicYears[0],
    semesterId: '2',
    semester: mockSemesters[1],
    classId: '1',
    class: mockClasses[0],
    status: 'active',
    entries: generateTimetableEntries('2', '1', '2'),
    createdAt: '2024-02-01',
    updatedAt: '2024-03-01',
  },
  {
    id: '3',
    academicYearId: '1',
    academicYear: mockAcademicYears[0],
    semesterId: '1',
    semester: mockSemesters[0],
    classId: '2',
    class: mockClasses[1],
    status: 'active',
    entries: generateTimetableEntries('3', '2', '1'),
    createdAt: '2024-09-15',
    updatedAt: '2024-10-01',
  },
  {
    id: '4',
    academicYearId: '1',
    academicYear: mockAcademicYears[0],
    semesterId: '2',
    semester: mockSemesters[1],
    classId: '3',
    class: mockClasses[2],
    status: 'active',
    entries: generateTimetableEntries('4', '3', '2'),
    createdAt: '2024-02-01',
    updatedAt: '2024-03-01',
  },
  {
    id: '5',
    academicYearId: '2',
    academicYear: mockAcademicYears[1],
    semesterId: '3',
    semester: mockSemesters[2],
    classId: '1',
    class: mockClasses[0],
    status: 'inactive',
    entries: generateTimetableEntries('5', '1', '3'),
    createdAt: '2023-09-15',
    updatedAt: '2024-02-01',
  },
];

// Fonction pour obtenir l'EDT actif d'un professeur
export function getTeacherTimetable(teacherId: string, semesterId?: string): TimetableEntry[] {
  const entries: TimetableEntry[] = [];
  
  mockTimetables.forEach(timetable => {
    if (timetable.status === 'active' && (!semesterId || timetable.semesterId === semesterId)) {
      timetable.entries.forEach(entry => {
        if (entry.teacherId === teacherId) {
          entries.push(entry);
        }
      });
    }
  });
  
  return entries;
}

// Fonction pour obtenir l'EDT d'une classe
export function getClassTimetable(classId: string, semesterId?: string): TimetableEntry[] {
  const timetable = mockTimetables.find(t => 
    t.classId === classId && 
    t.status === 'active' &&
    (!semesterId || t.semesterId === semesterId)
  );
  
  return timetable?.entries || [];
}

// Fonction pour vérifier les conflits horaires
export function checkTimeSlotConflict(
  day: string,
  timeSlotId: string,
  classId: string,
  teacherId: string,
  excludeEntryId?: string
): { hasConflict: boolean; message: string } {
  // Vérifier chevauchement pour la même classe
  mockTimetables.forEach(timetable => {
    if (timetable.classId === classId && timetable.status === 'active') {
      const conflict = timetable.entries.find(entry =>
        entry.day === day &&
        entry.timeSlotId === timeSlotId &&
        entry.id !== excludeEntryId
      );
      
      if (conflict) {
        return { 
          hasConflict: true, 
          message: `Conflit: ${conflict.subject.name} est déjà prévu à ce créneau pour cette classe` 
        };
      }
    }
  });

  // Vérifier si le professeur est déjà occupé
  mockTimetables.forEach(timetable => {
    if (timetable.status === 'active') {
      const teacherConflict = timetable.entries.find(entry =>
        entry.teacherId === teacherId &&
        entry.day === day &&
        entry.timeSlotId === timeSlotId &&
        entry.id !== excludeEntryId
      );
      
      if (teacherConflict) {
        return { 
          hasConflict: true, 
          message: `Conflit: ${teacherConflict.teacher.firstName} ${teacherConflict.teacher.name} enseigne déjà ${teacherConflict.subject.name} en ${teacherConflict.class.name} à ce créneau` 
        };
      }
    }
  });

  return { hasConflict: false, message: '' };
}

