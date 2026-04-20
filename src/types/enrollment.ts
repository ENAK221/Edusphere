// Types pour la gestion des inscriptions

export type EnrollmentType = 'new' | 're_enrollment';

export type EnrollmentStatus = 'draft' | 'pending_payment' | 'paid' | 'confirmed' | 'cancelled';

export type PaymentMethod = 'cash' | 'wave' | 'orange_money';

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export type AdministrativeStatus = 'pending' | 'completed' | 'verified';

export type PedagogicalStatus = 'pending' | 'completed' | 'assigned';

// Période d'inscription pour la planification des inscriptions
export interface EnrollmentPeriod {
  id: string;
  name: string;
  type: EnrollmentType;
  academicYear: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  description?: string;
}

// Informations sur l'étudiant pour l'inscription
export interface EnrollmentStudentInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female';
  address: string;
  previousSchool?: string;
  previousClass?: string;
}

// Informations sur le parent pour l'inscription
export interface EnrollmentParentInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profession?: string;
  address?: string;
  isGuardian: boolean;
}

// Attribution de classe
export interface EnrollmentClassAssignment {
  classId: string;
  className: string;
  level: string;
  capacity: number;
  currentStudents: number;
}

// Informations de paiement
export interface EnrollmentPayment {
  id: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  paymentDate?: string;
  collectedBy?: string;
  notes?: string;
}

// Inscription principale
export interface Enrollment {
  id: string;
  enrollmentNumber: string;
  type: EnrollmentType;
  status: EnrollmentStatus;
  academicYear: string;
  periodId: string;
  
  // Horodatages
  createdAt: string;
  updatedAt: string;
  confirmedAt?: string;
  
  // Administratif
  administrativeStatus: AdministrativeStatus;
  studentInfo: EnrollmentStudentInfo;
  parentInfo: EnrollmentParentInfo;
  
  // Pédagogique
  pedagogicalStatus: PedagogicalStatus;
  classAssignment?: EnrollmentClassAssignment;
  selectedSubjects?: string[];
  
  // Paiement
  payment: EnrollmentPayment;
  
  // ID de l'étudiant (pour la réinscription)
  existingStudentId?: string;
}

// Fee Structure
export interface EnrollmentFee {
  id: string;
  name: string;
  description?: string;
  amount: number;
  isRequired: boolean;
  category: 'registration' | 'tuition' | 'material' | 'transport' | 'canteen' | 'other';
  academicYear: string;
}

// Fee Package for a class
export interface ClassFeePackage {
  id: string;
  classId: string;
  className: string;
  fees: EnrollmentFee[];
  totalAmount: number;
}

// Helper functions
export const formatAmount = (amount: number): string => {
  return amount.toLocaleString() + ' CFA';
};

export const getPaymentMethodLabel = (method: PaymentMethod): string => {
  const labels: Record<PaymentMethod, string> = {
    cash: 'Espèces',
    wave: 'Wave',
    orange_money: 'Orange Money'
  };
  return labels[method];
};

export const getEnrollmentStatusLabel = (status: EnrollmentStatus): string => {
  const labels: Record<EnrollmentStatus, string> = {
    draft: 'Brouillon',
    pending_payment: 'En attente de paiement',
    paid: 'Payé',
    confirmed: 'Confirmé',
    cancelled: 'Annulé'
  };
  return labels[status];
};

export const getEnrollmentTypeLabel = (type: EnrollmentType): string => {
  return type === 'new' ? 'Nouvelle inscription' : 'Réinscription';
};

