import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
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
import {
  GraduationCap,
  UserPlus,
  CreditCard,
  FileText,
  Check,
  X,
  Search,
  Filter,
  Calendar,
  ChevronRight,
  ChevronLeft,
  Banknote,
  Smartphone,
  DollarSign,
  Users,
  Clock,
  School,
  ArrowRight,
  Download,
  Eye,
  Edit,
  Trash2,
  Plus,
  Settings,
  Wallet,
  CheckCircle,
  AlertCircle,
  CalendarDays,
  RefreshCw
} from 'lucide-react';
import { Enrollment, EnrollmentPeriod, EnrollmentType, PaymentMethod, ClassFeePackage, EnrollmentFee } from '@/types/enrollment';
import { mockEnrollments, mockEnrollmentPeriods, mockClassFeePackages, mockExistingStudents, mockClassesForEnrollment, mockSubjectsForEnrollment, mockEnrollmentFees } from '@/data/mockEnrollments';

// Step indicator component
function StepIndicator({ currentStep, steps }: { currentStep: number; steps: string[] }) {
  return (
    <div className="flex items-center justify-center mb-6">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
            currentStep > index + 1 
              ? 'bg-green-500 border-green-500 text-white' 
              : currentStep === index + 1 
                ? 'border-primary bg-primary text-primary-foreground' 
                : 'border-muted bg-muted text-muted-foreground'
          }`}>
            {currentStep > index + 1 ? <Check className="w-5 h-5" /> : index + 1}
          </div>
          <span className={`ml-2 text-sm hidden sm:inline ${
            currentStep === index + 1 ? 'font-medium' : 'text-muted-foreground'
          }`}>{step}</span>
          {index < steps.length - 1 && (
            <div className={`w-8 sm:w-16 h-0.5 mx-2 ${
              currentStep > index + 1 ? 'bg-green-500' : 'bg-muted'
            }`} />
          )}
        </div>
      ))}
    </div>
  );
}

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-700',
    pending_payment: 'bg-yellow-100 text-yellow-700',
    paid: 'bg-blue-100 text-blue-700',
    confirmed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };
  
  const labels: Record<string, string> = {
    draft: 'Brouillon',
    pending_payment: 'En attente',
    paid: 'Payé',
    confirmed: 'Confirmé',
    cancelled: 'Annulé',
  };
  
  return (
    <Badge className={styles[status] || 'bg-gray-100'}>
      {labels[status] || status}
    </Badge>
  );
}

// Payment method icon
function PaymentMethodIcon({ method }: { method: PaymentMethod }) {
  switch (method) {
    case 'cash':
      return <Banknote className="w-5 h-5 text-green-600" />;
    case 'wave':
      return <Smartphone className="w-5 h-5 text-purple-600" />;
    case 'orange_money':
      return <DollarSign className="w-5 h-5 text-orange-500" />;
    default:
      return <CreditCard className="w-5 h-5" />;
  }
}

// Main Enrollments component
export default function Enrollments() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>(mockEnrollments);
  const [periods] = useState<EnrollmentPeriod[]>(mockEnrollmentPeriods);
  const [currentStep, setCurrentStep] = useState(1);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [enrollmentType, setEnrollmentType] = useState<EnrollmentType>('new');
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>('');
  const [selectedClassFee, setSelectedClassFee] = useState<ClassFeePackage | null>(null);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [periodFilter, setPeriodFilter] = useState('all');
  const [classFilter, setClassFilter] = useState('all');
  
  // View dialog
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState<Enrollment | null>(null);
  
  // Payment dialog
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [paymentEnrollment, setPaymentEnrollment] = useState<Enrollment | null>(null);
  
  // Period management dialog
  const [isPeriodDialogOpen, setIsPeriodDialogOpen] = useState(false);
  const [newPeriod, setNewPeriod] = useState({
    name: '',
    type: 'new' as EnrollmentType,
    academicYear: '2025-2026',
    startDate: '',
    endDate: '',
    description: ''
  });

  // Form data for new enrollment
  const [formData, setFormData] = useState({
    // Administrative
    studentFirstName: '',
    studentLastName: '',
    studentEmail: '',
    studentPhone: '',
    studentDateOfBirth: '',
    studentGender: 'male' as 'male' | 'female',
    studentAddress: '',
    studentPreviousSchool: '',
    parentFirstName: '',
    parentLastName: '',
    parentEmail: '',
    parentPhone: '',
    parentProfession: '',
    // Pedagogical
    classId: '',
    selectedSubjects: [] as string[],
    // Existing student for re-enrollment
    existingStudentId: ''
  });

  // Filter enrollments
  const filteredEnrollments = useMemo(() => {
    return enrollments.filter(e => {
      const matchesSearch = searchQuery === '' || 
        e.studentInfo.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.studentInfo.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.enrollmentNumber.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
      const matchesType = typeFilter === 'all' || e.type === typeFilter;
      const matchesPeriod = periodFilter === 'all' || e.periodId === periodFilter;
      const matchesClass = classFilter === 'all' || e.classAssignment?.classId === classFilter;
      
      return matchesSearch && matchesStatus && matchesType && matchesPeriod && matchesClass;
    });
  }, [enrollments, searchQuery, statusFilter, typeFilter, periodFilter, classFilter]);

  // Statistics
  const stats = useMemo(() => {
    const total = enrollments.length;
    const confirmed = enrollments.filter(e => e.status === 'confirmed').length;
    const pending = enrollments.filter(e => e.status === 'pending_payment').length;
    const draft = enrollments.filter(e => e.status === 'draft').length;
    const totalRevenue = enrollments
      .filter(e => e.payment.status === 'completed')
      .reduce((sum, e) => sum + e.payment.amount, 0);
    
    return { total, confirmed, pending, draft, totalRevenue };
  }, [enrollments]);

  // Reset form
  const resetForm = () => {
    setFormData({
      studentFirstName: '',
      studentLastName: '',
      studentEmail: '',
      studentPhone: '',
      studentDateOfBirth: '',
      studentGender: 'male',
      studentAddress: '',
      studentPreviousSchool: '',
      parentFirstName: '',
      parentLastName: '',
      parentEmail: '',
      parentPhone: '',
      parentProfession: '',
      classId: '',
      selectedSubjects: [],
      existingStudentId: ''
    });
    setCurrentStep(1);
    setSelectedClassFee(null);
  };

  // Start new enrollment
  const startEnrollment = (type: EnrollmentType) => {
    setEnrollmentType(type);
    setSelectedPeriodId(type === 'new' ? '1' : '2');
    resetForm();
    setIsWizardOpen(true);
  };

  // Handle class selection
  const handleClassSelect = (classId: string) => {
    const feePackage = mockClassFeePackages.find(f => f.classId === classId);
    setSelectedClassFee(feePackage || null);
    setFormData({ ...formData, classId });
  };

  // Submit enrollment
  const submitEnrollment = () => {
    const newEnrollment: Enrollment = {
      id: Date.now().toString(),
      enrollmentNumber: `INS-2025-${String(enrollments.length + 1).padStart(4, '0')}`,
      type: enrollmentType,
      status: 'pending_payment',
      academicYear: '2025-2026',
      periodId: selectedPeriodId,
      createdAt: new Date().toLocaleDateString('fr-FR'),
      updatedAt: new Date().toLocaleDateString('fr-FR'),
      administrativeStatus: 'completed',
      studentInfo: {
        firstName: formData.studentFirstName,
        lastName: formData.studentLastName,
        email: formData.studentEmail,
        phone: formData.studentPhone,
        dateOfBirth: formData.studentDateOfBirth,
        gender: formData.studentGender,
        address: formData.studentAddress,
        previousSchool: formData.studentPreviousSchool
      },
      parentInfo: {
        firstName: formData.parentFirstName,
        lastName: formData.parentLastName,
        email: formData.parentEmail,
        phone: formData.parentPhone,
        profession: formData.parentProfession,
        isGuardian: true
      },
      pedagogicalStatus: formData.classId ? 'completed' : 'pending',
      classAssignment: selectedClassFee ? {
        classId: selectedClassFee.classId,
        className: selectedClassFee.className,
        level: mockClassesForEnrollment.find(c => c.id === selectedClassFee?.classId)?.level || '',
        capacity: mockClassesForEnrollment.find(c => c.id === selectedClassFee?.classId)?.capacity || 40,
        currentStudents: mockClassesForEnrollment.find(c => c.id === selectedClassFee?.classId)?.currentStudents || 0
      } : undefined,
      selectedSubjects: formData.selectedSubjects,
      payment: {
        id: `p${Date.now()}`,
        amount: selectedClassFee?.totalAmount || 0,
        method: 'cash',
        status: 'pending'
      },
      existingStudentId: enrollmentType === 're_enrollment' ? formData.existingStudentId : undefined
    };
    
    setEnrollments([newEnrollment, ...enrollments]);
    setIsWizardOpen(false);
    resetForm();
  };

  // Process payment
  const processPayment = () => {
    if (!paymentEnrollment) return;
    
    const updatedEnrollments = enrollments.map(e => {
      if (e.id === paymentEnrollment.id) {
        return {
          ...e,
          status: 'paid' as const,
          payment: {
            ...e.payment,
            method: paymentMethod,
            status: 'completed' as const,
            paymentDate: new Date().toLocaleDateString('fr-FR'),
            transactionId: paymentMethod === 'cash' 
              ? undefined 
              : `${paymentMethod.toUpperCase()}-${Date.now()}`,
            collectedBy: paymentMethod === 'cash' ? 'Secrétaire' : undefined
          },
          updatedAt: new Date().toLocaleDateString('fr-FR')
        };
      }
      return e;
    });
    
    setEnrollments(updatedEnrollments);
    setIsPaymentDialogOpen(false);
    setPaymentEnrollment(null);
  };

  // Open payment dialog
  const openPaymentDialog = (enrollment: Enrollment) => {
    setPaymentEnrollment(enrollment);
    setPaymentMethod(enrollment.payment.method || 'cash');
    setIsPaymentDialogOpen(true);
  };

  // View enrollment details
  const viewEnrollment = (enrollment: Enrollment) => {
    setSelectedEnrollment(enrollment);
    setIsViewDialogOpen(true);
  };

  // Create new period
  const createPeriod = () => {
    const period: EnrollmentPeriod = {
      id: Date.now().toString(),
      ...newPeriod,
      isActive: false
    };
    // In a real app, we'd add this to the periods array
    console.log('Creating period:', period);
    setIsPeriodDialogOpen(false);
    setNewPeriod({
      name: '',
      type: 'new',
      academicYear: '2025-2026',
      startDate: '',
      endDate: '',
      description: ''
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Inscriptions & Réinscriptions</h1>
          <p className="text-muted-foreground">
            Gérez les inscriptions et réinscriptions des élèves
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={() => setIsPeriodDialogOpen(true)}>
            <Settings className="h-4 w-4" />
            Périodes
          </Button>
          <Button className="gap-2" onClick={() => startEnrollment('re_enrollment')}>
            <RefreshCw className="h-4 w-4" />
            Réinscription
          </Button>
          <Button className="gap-2" onClick={() => startEnrollment('new')}>
            <UserPlus className="h-4 w-4" />
            Nouvelle Inscription
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{stats.confirmed}</p>
                <p className="text-xs text-muted-foreground">Confirmés</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                <p className="text-xs text-muted-foreground">En attente</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                <FileText className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-600">{stats.draft}</p>
                <p className="text-xs text-muted-foreground">Brouillons</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                <Wallet className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{stats.totalRevenue.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">CFA collectées</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Rechercher par nom ou numéro..." 
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="draft">Brouillon</SelectItem>
                  <SelectItem value="pending_payment">En attente</SelectItem>
                  <SelectItem value="paid">Payé</SelectItem>
                  <SelectItem value="confirmed">Confirmé</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les types</SelectItem>
                  <SelectItem value="new">Nouvelle inscription</SelectItem>
                  <SelectItem value="re_enrollment">Réinscription</SelectItem>
                </SelectContent>
              </Select>
              <Select value={periodFilter} onValueChange={setPeriodFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Période" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les périodes</SelectItem>
                  {periods.map(p => (
                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={classFilter} onValueChange={setClassFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Classe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les classes</SelectItem>
                  {mockClassesForEnrollment.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enrollment List */}
      <div className="grid gap-3">
        {filteredEnrollments.length === 0 ? (
          <Card className="shadow-sm">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <GraduationCap className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Aucune inscription trouvée</p>
            </CardContent>
          </Card>
        ) : (
          filteredEnrollments.map((enrollment) => (
            <Card key={enrollment.id} className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 shrink-0">
                      <span className="text-lg font-semibold text-primary">
                        {enrollment.studentInfo.firstName[0]}{enrollment.studentInfo.lastName[0]}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold truncate">
                          {enrollment.studentInfo.firstName} {enrollment.studentInfo.lastName}
                        </h3>
                        <Badge variant={enrollment.type === 'new' ? 'default' : 'secondary'}>
                          {enrollment.type === 'new' ? 'Nouveau' : 'Réinscription'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {enrollment.enrollmentNumber} • {enrollment.classAssignment?.className || 'Classe non assignée'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Créé le {enrollment.createdAt}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right hidden md:block">
                      <p className="font-semibold">{enrollment.payment.amount.toLocaleString()} CFA</p>
                      <p className="text-xs text-muted-foreground flex items-center justify-end gap-1">
                        <PaymentMethodIcon method={enrollment.payment.method} />
                        {enrollment.payment.method === 'cash' ? 'Espèces' : 
                         enrollment.payment.method === 'wave' ? 'Wave' : 'Orange Money'}
                      </p>
                    </div>
                    <StatusBadge status={enrollment.status} />
                    
                    <div className="flex gap-1">
                      <Button variant="outline" size="icon" onClick={() => viewEnrollment(enrollment)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      {enrollment.status === 'pending_payment' && (
                        <Button variant="default" size="sm" className="gap-1" onClick={() => openPaymentDialog(enrollment)}>
                          <CreditCard className="h-3 w-3" />
                          Payer
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* New Enrollment Wizard Dialog */}
      <Dialog open={isWizardOpen} onOpenChange={setIsWizardOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {enrollmentType === 'new' ? (
                <><UserPlus className="h-5 w-5" /> Nouvelle Inscription</>
              ) : (
                <><RefreshCw className="h-5 w-5" /> Réinscription</>
              )}
            </DialogTitle>
            <DialogDescription>
              {enrollmentType === 'new' 
                ? 'Remplissez les informations pour inscrire un nouvel élève'
                : 'Réinscrivez un élève existant pour la nouvelle année'}
            </DialogDescription>
          </DialogHeader>
          
          <StepIndicator 
            currentStep={currentStep} 
            steps={['Administrative', 'Pédagogique', 'Paiement']} 
          />
          
          {/* Step 1: Administrative */}
          {currentStep === 1 && (
            <div className="space-y-6">
              {enrollmentType === 'new' ? (
                <>
                  {/* Nouvelle inscription - formulaire complet */}
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      Informations de l'élève
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="studentFirstName">Prénom *</Label>
                        <Input 
                          id="studentFirstName"
                          value={formData.studentFirstName}
                          onChange={(e) => setFormData({...formData, studentFirstName: e.target.value})}
                          placeholder="Prénom de l'élève"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="studentLastName">Nom *</Label>
                        <Input 
                          id="studentLastName"
                          value={formData.studentLastName}
                          onChange={(e) => setFormData({...formData, studentLastName: e.target.value})}
                          placeholder="Nom de l'élève"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="studentEmail">Email</Label>
                        <Input 
                          id="studentEmail"
                          type="email"
                          value={formData.studentEmail}
                          onChange={(e) => setFormData({...formData, studentEmail: e.target.value})}
                          placeholder="email@eleve.sn"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="studentPhone">Téléphone *</Label>
                        <Input 
                          id="studentPhone"
                          value={formData.studentPhone}
                          onChange={(e) => setFormData({...formData, studentPhone: e.target.value})}
                          placeholder="+221 77 xxx xx xx"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="studentDateOfBirth">Date de naissance *</Label>
                        <Input 
                          id="studentDateOfBirth"
                          type="date"
                          value={formData.studentDateOfBirth}
                          onChange={(e) => setFormData({...formData, studentDateOfBirth: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="studentGender">Genre *</Label>
                        <Select 
                          value={formData.studentGender} 
                          onValueChange={(v) => setFormData({...formData, studentGender: v as 'male' | 'female'})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Masculin</SelectItem>
                            <SelectItem value="female">Féminin</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="studentAddress">Adresse *</Label>
                        <Input 
                          id="studentAddress"
                          value={formData.studentAddress}
                          onChange={(e) => setFormData({...formData, studentAddress: e.target.value})}
                          placeholder="Adresse complète"
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="studentPreviousSchool">École précédente</Label>
                        <Input 
                          id="studentPreviousSchool"
                          value={formData.studentPreviousSchool}
                          onChange={(e) => setFormData({...formData, studentPreviousSchool: e.target.value})}
                          placeholder="Nom de l'école précédente"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Informations du parent/tuteur
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="parentFirstName">Prénom du parent *</Label>
                        <Input 
                          id="parentFirstName"
                          value={formData.parentFirstName}
                          onChange={(e) => setFormData({...formData, parentFirstName: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parentLastName">Nom du parent *</Label>
                        <Input 
                          id="parentLastName"
                          value={formData.parentLastName}
                          onChange={(e) => setFormData({...formData, parentLastName: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parentEmail">Email</Label>
                        <Input 
                          id="parentEmail"
                          type="email"
                          value={formData.parentEmail}
                          onChange={(e) => setFormData({...formData, parentEmail: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parentPhone">Téléphone *</Label>
                        <Input 
                          id="parentPhone"
                          value={formData.parentPhone}
                          onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="parentProfession">Profession</Label>
                        <Input 
                          id="parentProfession"
                          value={formData.parentProfession}
                          onChange={(e) => setFormData({...formData, parentProfession: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Ré-inscription - sélection de l'élève existant */}
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      Sélectionner l'élève existant
                    </h3>
                    <Select 
                      value={formData.existingStudentId}
                      onValueChange={(v) => {
                        const student = mockExistingStudents.find(s => s.id === v);
                        if (student) {
                          setFormData({
                            ...formData,
                            existingStudentId: v,
                            studentFirstName: student.firstName,
                            studentLastName: student.name,
                            studentEmail: student.email || '',
                            studentPhone: student.phone || '',
                            studentDateOfBirth: student.dateOfBirth || '',
                            studentGender: student.gender || 'male',
                            studentAddress: student.address || '',
                            parentFirstName: student.parentFirstName || '',
                            parentLastName: student.parentLastName || '',
                            parentPhone: student.parentPhone || '',
                            parentEmail: student.parentEmail || '',
                            classId: ''
                          });
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un élève" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockExistingStudents.map(s => (
                          <SelectItem key={s.id} value={s.id}>
                            {s.firstName} {s.name} - {s.class}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {/* Afficher les informations de l'élève sélectionné */}
                  {formData.existingStudentId && (
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <h3 className="font-semibold mb-3 flex items-center gap-2 text-green-800">
                        <Check className="h-4 w-4" />
                        Informations de l'élève (déjà enregistrées)
                      </h3>
                      <div className="grid gap-2 md:grid-cols-2 text-sm">
                        <div><span className="text-muted-foreground">Prénom:</span> {formData.studentFirstName}</div>
                        <div><span className="text-muted-foreground">Nom:</span> {formData.studentLastName}</div>
                        {formData.studentEmail && <div><span className="text-muted-foreground">Email:</span> {formData.studentEmail}</div>}
                        {formData.studentPhone && <div><span className="text-muted-foreground">Téléphone:</span> {formData.studentPhone}</div>}
                        {formData.studentDateOfBirth && <div><span className="text-muted-foreground">Date de naissance:</span> {formData.studentDateOfBirth}</div>}
                        {formData.studentAddress && <div><span className="text-muted-foreground">Adresse:</span> {formData.studentAddress}</div>}
                      </div>
                    </div>
                  )}
                  
                  {formData.existingStudentId && (
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <h3 className="font-semibold mb-3 flex items-center gap-2 text-green-800">
                        <Users className="h-4 w-4" />
                        Informations du parent/tuteur (déjà enregistrées)
                      </h3>
                      <div className="grid gap-2 md:grid-cols-2 text-sm">
                        <div><span className="text-muted-foreground">Prénom:</span> {formData.parentFirstName}</div>
                        <div><span className="text-muted-foreground">Nom:</span> {formData.parentLastName}</div>
                        {formData.parentEmail && <div><span className="text-muted-foreground">Email:</span> {formData.parentEmail}</div>}
                        {formData.parentPhone && <div><span className="text-muted-foreground">Téléphone:</span> {formData.parentPhone}</div>}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
          
          {/* Step 2: Pedagogical */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <School className="h-4 w-4" />
                  Affectation à la classe
                </h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {mockClassesForEnrollment.map((cls) => (
                    <div 
                      key={cls.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-all ${
                        formData.classId === cls.id 
                          ? 'border-primary bg-primary/5' 
                          : 'hover:border-muted-foreground'
                      } ${cls.currentStudents >= cls.capacity ? 'opacity-50 cursor-not-allowed' : ''}`}
                      onClick={() => cls.currentStudents < cls.capacity && handleClassSelect(cls.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{cls.name}</p>
                          <p className="text-sm text-muted-foreground">{cls.level}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{cls.currentStudents}/{cls.capacity}</p>
                          <p className="text-xs text-muted-foreground">places</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {selectedClassFee && (
                <Card className="border-primary">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Frais de scolarité - {selectedClassFee.className}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {selectedClassFee.fees.map((fee) => (
                        <div key={fee.id} className="flex justify-between text-sm">
                          <span>{fee.name}</span>
                          <span className="font-medium">{fee.amount.toLocaleString()} CFA</span>
                        </div>
                      ))}
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between font-semibold">
                          <span>Total</span>
                          <span className="text-primary">{selectedClassFee.totalAmount.toLocaleString()} CFA</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
          
          {/* Step 3: Payment */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Mode de paiement
                </h3>
                <div className="grid gap-3 md:grid-cols-3">
                  <div 
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'cash' 
                        ? 'border-primary bg-primary/5' 
                        : 'hover:border-muted-foreground'
                    }`}
                    onClick={() => setPaymentMethod('cash')}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Banknote className="h-8 w-8 text-green-600" />
                      <span className="font-medium">Espèces</span>
                    </div>
                  </div>
                  <div 
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'wave' 
                        ? 'border-primary bg-primary/5' 
                        : 'hover:border-muted-foreground'
                    }`}
                    onClick={() => setPaymentMethod('wave')}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Smartphone className="h-8 w-8 text-purple-600" />
                      <span className="font-medium">Wave</span>
                    </div>
                  </div>
                  <div 
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'orange_money' 
                        ? 'border-primary bg-primary/5' 
                        : 'hover:border-muted-foreground'
                    }`}
                    onClick={() => setPaymentMethod('orange_money')}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <DollarSign className="h-8 w-8 text-orange-500" />
                      <span className="font-medium">Orange Money</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedClassFee && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Récapitulatif du paiement</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Élève</span>
                        <span className="font-medium">{formData.studentFirstName} {formData.studentLastName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Classe</span>
                        <span className="font-medium">{selectedClassFee.className}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Mode de paiement</span>
                        <span className="font-medium">
                          {paymentMethod === 'cash' ? 'Espèces' : 
                           paymentMethod === 'wave' ? 'Wave' : 'Orange Money'}
                        </span>
                      </div>
                      <div className="border-t pt-3 mt-3">
                        <div className="flex justify-between text-xl font-bold">
                          <span>Total à payer</span>
                          <span className="text-primary">{selectedClassFee.totalAmount.toLocaleString()} CFA</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
          
          <DialogFooter className="gap-2">
            {currentStep > 1 && (
              <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                <ChevronLeft className="h-4 w-4 mr-1" />
                Précédent
              </Button>
            )}
            {currentStep < 3 ? (
              <Button onClick={() => setCurrentStep(currentStep + 1)} disabled={
                (currentStep === 1 && (
                  (enrollmentType === 'new' && (!formData.studentFirstName || !formData.studentLastName || !formData.studentPhone || !formData.parentFirstName || !formData.parentLastName || !formData.parentPhone)) ||
                  (enrollmentType === 're_enrollment' && !formData.existingStudentId)
                )) ||
                (currentStep === 2 && !formData.classId)
              }>
                Suivant
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            ) : (
              <Button onClick={submitEnrollment}>
                <Check className="h-4 w-4 mr-1" />
                Soumettre l'inscription
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Enrollment Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedEnrollment && (
            <>
              <DialogHeader>
                <DialogTitle>Détails de l'inscription</DialogTitle>
                <DialogDescription>
                  {selectedEnrollment.enrollmentNumber}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                {/* Status */}
                <div className="flex items-center justify-between">
                  <StatusBadge status={selectedEnrollment.status} />
                  <Badge variant={selectedEnrollment.type === 'new' ? 'default' : 'secondary'}>
                    {selectedEnrollment.type === 'new' ? 'Nouvelle inscription' : 'Réinscription'}
                  </Badge>
                </div>
                
                {/* Student Info */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Informations de l'élève</h4>
                  <div className="grid gap-2 md:grid-cols-2 text-sm">
                    <div><span className="text-muted-foreground">Nom:</span> {selectedEnrollment.studentInfo.firstName} {selectedEnrollment.studentInfo.lastName}</div>
                    <div><span className="text-muted-foreground">Téléphone:</span> {selectedEnrollment.studentInfo.phone}</div>
                    <div><span className="text-muted-foreground">Date de naissance:</span> {selectedEnrollment.studentInfo.dateOfBirth}</div>
                    <div><span className="text-muted-foreground">Adresse:</span> {selectedEnrollment.studentInfo.address}</div>
                  </div>
                </div>
                
                {/* Parent Info */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Informations du parent</h4>
                  <div className="grid gap-2 md:grid-cols-2 text-sm">
                    <div><span className="text-muted-foreground">Nom:</span> {selectedEnrollment.parentInfo.firstName} {selectedEnrollment.parentInfo.lastName}</div>
                    <div><span className="text-muted-foreground">Téléphone:</span> {selectedEnrollment.parentInfo.phone}</div>
                    <div><span className="text-muted-foreground">Email:</span> {selectedEnrollment.parentInfo.email || '-'}</div>
                    <div><span className="text-muted-foreground">Profession:</span> {selectedEnrollment.parentInfo.profession || '-'}</div>
                  </div>
                </div>
                
                {/* Class Assignment */}
                {selectedEnrollment.classAssignment && (
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Affectation pédagogique</h4>
                    <div className="grid gap-2 md:grid-cols-2 text-sm">
                      <div><span className="text-muted-foreground">Classe:</span> {selectedEnrollment.classAssignment.className}</div>
                      <div><span className="text-muted-foreground">Niveau:</span> {selectedEnrollment.classAssignment.level}</div>
                    </div>
                  </div>
                )}
                
                {/* Payment Info */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Informations de paiement</h4>
                  <div className="grid gap-2 md:grid-cols-2 text-sm">
                    <div><span className="text-muted-foreground">Montant:</span> <span className="font-semibold">{selectedEnrollment.payment.amount.toLocaleString()} CFA</span></div>
                    <div><span className="text-muted-foreground">Mode:</span> {selectedEnrollment.payment.method === 'cash' ? 'Espèces' : selectedEnrollment.payment.method === 'wave' ? 'Wave' : 'Orange Money'}</div>
                    <div><span className="text-muted-foreground">Statut:</span> <StatusBadge status={selectedEnrollment.payment.status === 'completed' ? 'paid' : 'pending'} /></div>
                    {selectedEnrollment.payment.paymentDate && (
                      <div><span className="text-muted-foreground">Date:</span> {selectedEnrollment.payment.paymentDate}</div>
                    )}
                    {selectedEnrollment.payment.transactionId && (
                      <div className="md:col-span-2"><span className="text-muted-foreground">Transaction:</span> {selectedEnrollment.payment.transactionId}</div>
                    )}
                  </div>
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>Fermer</Button>
                {selectedEnrollment.status === 'pending_payment' && (
                  <Button onClick={() => {
                    setIsViewDialogOpen(false);
                    openPaymentDialog(selectedEnrollment);
                  }}>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Procéder au paiement
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Payment Dialog */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Paiement des frais de scolarité</DialogTitle>
            <DialogDescription>
              Montant à payer: <span className="font-bold text-primary">{paymentEnrollment?.payment.amount.toLocaleString()} CFA</span>
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid gap-3">
              <div 
                className={`p-3 border rounded-lg cursor-pointer transition-all ${
                  paymentMethod === 'cash' ? 'border-green-500 bg-green-50' : ''
                }`}
                onClick={() => setPaymentMethod('cash')}
              >
                <div className="flex items-center gap-3">
                  <Banknote className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-medium">Espèces</p>
                    <p className="text-xs text-muted-foreground">Paiement en numéraire au bureau</p>
                  </div>
                </div>
              </div>
              <div 
                className={`p-3 border rounded-lg cursor-pointer transition-all ${
                  paymentMethod === 'wave' ? 'border-purple-500 bg-purple-50' : ''
                }`}
                onClick={() => setPaymentMethod('wave')}
              >
                <div className="flex items-center gap-3">
                  <Smartphone className="h-6 w-6 text-purple-600" />
                  <div>
                    <p className="font-medium">Wave</p>
                    <p className="text-xs text-muted-foreground">Paiement via application Wave</p>
                  </div>
                </div>
              </div>
              <div 
                className={`p-3 border rounded-lg cursor-pointer transition-all ${
                  paymentMethod === 'orange_money' ? 'border-orange-500 bg-orange-50' : ''
                }`}
                onClick={() => setPaymentMethod('orange_money')}
              >
                <div className="flex items-center gap-3">
                  <DollarSign className="h-6 w-6 text-orange-500" />
                  <div>
                    <p className="font-medium">Orange Money</p>
                    <p className="text-xs text-muted-foreground">Paiement via Orange Money</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>Annuler</Button>
            <Button onClick={processPayment}>
              <Check className="h-4 w-4 mr-2" />
              Confirmer le paiement
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Period Management Dialog */}
      <Dialog open={isPeriodDialogOpen} onOpenChange={setIsPeriodDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Gestion des périodes d'inscription</DialogTitle>
            <DialogDescription>
              Planifiez les périodes d'inscription et de réinscription
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Existing Periods */}
            <div className="space-y-2">
              <h4 className="font-semibold">Périodes existantes</h4>
              {periods.map(period => (
                <div key={period.id} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{period.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {period.startDate} - {period.endDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={period.isActive ? 'default' : 'outline'}>
                        {period.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                      <Badge variant="secondary">
                        {period.type === 'new' ? 'Nouveau' : 'Réinscription'}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Add New Period */}
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">Nouvelle période</h4>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Nom</Label>
                  <Input 
                    value={newPeriod.name}
                    onChange={(e) => setNewPeriod({...newPeriod, name: e.target.value})}
                    placeholder="Ex: Inscription 2026-2027"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select 
                    value={newPeriod.type}
                    onValueChange={(v) => setNewPeriod({...newPeriod, type: v as EnrollmentType})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">Nouvelle inscription</SelectItem>
                      <SelectItem value="re_enrollment">Réinscription</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Date de début</Label>
                  <Input 
                    type="date"
                    value={newPeriod.startDate}
                    onChange={(e) => setNewPeriod({...newPeriod, startDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Date de fin</Label>
                  <Input 
                    type="date"
                    value={newPeriod.endDate}
                    onChange={(e) => setNewPeriod({...newPeriod, endDate: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPeriodDialogOpen(false)}>Fermer</Button>
            <Button onClick={createPeriod} disabled={!newPeriod.name || !newPeriod.startDate || !newPeriod.endDate}>
              <Plus className="h-4 w-4 mr-2" />
              Créer la période
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

