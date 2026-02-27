# EduSphere - Modélisation UML

## Document de modélisation du système de gestion multi-école

---

# 1. Diagramme de Contexte

## 1.1 Description du Système Principal

**EduSphere** est une plateforme de gestion scolaire multi-école (SaaS). Elle permet la gestion centralisée de plusieurs établissements scolaires avec des fonctionnalités complètes incluant la gestion administrative, pédagogique, financière et la communication entre les acteurs du système éducatif.

Le système est conçu selon une architecture multi-école où :
- Un **Super Admin** gère la plateforme centrale et l'ensemble des écoles
- Chaque école dispose de son propre environnement avec des **Admin École**, **Enseignants**, **Élèves**, **Parents** et **Comptables**

## 1.2 Acteurs Externes

| Acteur | Description | Système cible |
|--------|-------------|---------------|
| **Super Admin** | Administrateur de la plateforme centrale EduSphere | EduSphere (Global) |
| **Admin École** | Administrateur d'un établissement scolaire spécifique | EduSphere (École) |
| **Enseignant** | Corps professoral | EduSphere (École) |
| **Élève** | Apprenant inscrit | EduSphere (École) |
| **Parent** | Tuteur légal d'un élève | EduSphere (École) |
| **Comptable** | Responsable financier de l'école | EduSphere (École) |

## 1.3 Interactions Principales

### Super Admin <-> EduSphere
- Gestion du cycle de vie des écoles (création, suspension, activation)
- Gestion des administrateurs d'écoles
- Surveillance des statistiques globales
- Audit des logs système et sécurité
- Configuration des paramètres globaux

### Admin École <-> EduSphere
- Configuration de l'année scolaire et des semestres
- Gestion des classes, matières et emplois du temps
- Supervision pédagogique (devoirs, examens, bulletins)
- Gestion des utilisateurs (enseignants, élèves, parents, personnel)
- Gestion des inscriptions et réinscriptions
- Suivi des rapports académiques et financiers

### Enseignant <-> EduSphere
- Consultation de l'emploi du temps
- Gestion du cahier de texte (lesson logs)
- Saisie des présences
- Création et correction des devoirs
- Création et surveillance des examens
- Saisie et publication des notes
- Communication avec les élèves et parents

### Élève <-> EduSphere
- Consultation de l'emploi du temps
- Consultation des devoirs et soumissions
- Consultation des examens et résultats
- Consultation des notes et bulletins
- Consultation de l'historique académique
- Suivi des présences
- Consultation des paiements

### Parent <-> EduSphere
- Consultation des informations des enfants
- Suivi des notes et bulletins des enfants
- Consultation de l'emploi du temps
- Suivi des présences
- Gestion des paiements (frais de scolarité)
- Réception des notifications

### Comptable <-> EduSphere
- Enregistrement des paiements
- Gestion des frais de scolarité
- Suivi des encaissements
- Génération des rapports financiers
- Gestion des relances

---

# 2. Diagrammes de Use Case (Par Acteur)

## 2.1 Super Admin

### Cas d'utilisation principaux

| Use Case | Description | Priorité |
|----------|-------------|----------|
| **Gérer les écoles** | Consulter, créer, modifier, suspendre, activer des écoles | Critique |
| **Gérer les admins école** | Créer, modifier, attribuer des admins aux écoles | Critique |
| **Consulter les statistiques globales** | Voir les stats agrégées de toutes les écoles | Moyenne |
| **Consulter les logs système** | Surveiller les activités et événements système | Moyenne |
| **Configurer les paramètres globaux** | Définir les politiques de sécurité et paramètres | Moyenne |

### Cas d'utilisation secondaires

| Use Case | Description |
|----------|-------------|
| **Exporter les données** | Exporter les statistiques en PDF/Excel |
| **Consulter les rapports** | Générer des rapports globaux |
| **Auditer les actions** | Suivre les actions des admins école |

## 2.2 Admin École

### Cas d'utilisation principaux

| Use Case | Description | Priorité |
|----------|-------------|----------|
| **Gérer l'année scolaire** | Créer, activer, configurer les années scolaires | Critique |
| **Gérer les semestres** | Créer et configurer les semestres | Critique |
| **Gérer les classes** | Créer, modifier, supprimer des classes, définir les capacités | Critique |
| **Gérer les matières** | Créer le catalogue des matières, définir les coefficients | Critique |
| **Gérer les emploi du temps** | Créer et planifier les EDT par classe | Critique |
| **Gérer les inscriptions** | Effectuer les inscriptions administratives | Critique |
| **Gérer les réinscriptions** | Gérer les réinscriptions annuelles | Critique |
| **Gérer les enseignants** | Ajouter, modifier, attribuer aux classes | Haute |
| **Gérer les élèves** | Ajouter, modifier, radier des élèves | Haute |
| **Gérer les parents** | Créer et associer les comptes parents | Haute |
| **Gérer le personnel** | Gérer le personnel administratif | Moyenne |

### Cas d'utilisation pédagogiques

| Use Case | Description | Priorité |
|----------|-------------|----------|
| **Gérer les devoirs** | Créer, modifier, supprimer les devoirs | Haute |
| **Gérer les examens** | Planifier, créer les compositions | Haute |
| **Générer les bulletins** | Générer et valider les bulletins | Haute |
| **Consulter les lesson logs** | Superviser le cahier de texte | Moyenne |
| **Consulter les présences** | Suivre les statistiques de présence | Moyenne |

### Cas d'utilisation financiers

| Use Case | Description | Priorité |
|----------|-------------|----------|
| **Définir les frais** | Configurer les frais de scolarité par classe | Haute |
| **Consulter les paiements** | Voir l'état des paiements | Haute |
| **Consulter les rapports financiers** | Générer des rapports financiers | Moyenne |

### Cas d'utilisation secondaires

| Use Case | Description |
|----------|-------------|
| **Consulter les statistiques** | Voir les statistiques de l'école |
| **Exporter les données** | Exporter en PDF/Excel |
| **Gérer les paramètres** | Configurer le profil de l'école |

## 2.3 Enseignant

### Cas d'utilisation principaux

| Use Case | Description | Priorité |
|----------|-------------|----------|
| **Consulter mes classes** | Voir les classes attribuées | Critique |
| **Consulter l'emploi du temps** | Voir mon planning hebdomadaire | Critique |
| **Gérer le cahier de texte** | Rédiger et publier les cours | Critique |
| **Gérer les présences** | Saisir les présences par cours | Critique |
| **Créer des devoirs** | Créer et publier des devoirs | Haute |
| **Corriger les devoirs** | Noter et commenter les devoirs | Haute |
| **Créer des examens** | Créer des compositions | Haute |
| **Saisir les notes** | Enregistrer les notes d'évaluations | Critique |
| **Publier les résultats** | Mettre en ligne les notes | Haute |

### Cas d'utilisation secondaires

| Use Case | Description |
|----------|-------------|
| **Consulter l'historique** | Voir les cours passés |
| **Envoyer des messages** | Communiquer via la messagerie |
| **Consulter les statistiques** | Voir les performances des classes |

## 2.4 Élève

### Cas d'utilisation principaux

| Use Case | Description | Priorité |
|----------|-------------|----------|
| **Consulter l'emploi du temps** | Voir mon planning hebdomadaire | Critique |
| **Consulter les devoirs** | Voir les devoirs assignés | Critique |
| **Soumettre les devoirs** | Remettre les travaux | Haute |
| **Consulter les examens** | Voir le calendrier des compositions | Haute |
| **Consulter mes notes** | Voir l'historique des notes | Critique |
| **Consulter les bulletins** | Voir mes bulletins | Critique |
| **Consulter l'historique académique** | Voir le parcours complet | Moyenne |
| **Consulter mes présences** | Voir l'historique des présences | Moyenne |
| **Consulter mes paiements** | Voir l'état des paiements | Moyenne |

### Cas d'utilisation secondaires

| Use Case | Description |
|----------|-------------|
| **Consulter les notifications** | Voir les alertes |
| **Mettre à jour le profil** | Modifier mes informations |

## 2.5 Parent

### Cas d'utilisation principaux

| Use Case | Description | Priorité |
|----------|-------------|----------|
| **Consulter mes enfants** | Voir la liste des enfants inscrits | Critique |
| **Consulter les notes des enfants** | Suivre les performances | Critique |
| **Consulter les bulletins** | Voir les bulletins | Critique |
| **Consulter l'emploi du temps** | Voir l'EDT des enfants | Moyenne |
| **Consulter les présences** | Suivre les absences/retards | Moyenne |
| **Gérer les paiements** | Payer les frais de scolarité | Critique |
| **Consulter les reçus** | Télécharger les reçus | Haute |

### Cas d'utilisation secondaires

| Use Case | Description |
|----------|-------------|
| **Consulter les notifications** | Voir les alertes |
| **Mettre à jour le profil** | Modifier mes informations |

## 2.6 Comptable

### Cas d'utilisation principaux

| Use Case | Description | Priorité |
|----------|-------------|----------|
| **Enregistrer les paiements** | Saisir les règlements (espèces, Wave, Orange Money) | Critique |
| **Suivre les encaissements** | Historique des recettes | Critique |
| **Gérer les frais** | Définir les tarifs par classe | Haute |
| **Gérer les relances** | Suivre les retards de paiement | Haute |
| **Générer les rapports financiers** | Bilans, états des recettes/dépenses | Haute |

### Cas d'utilisation secondaires

| Use Case | Description |
|----------|-------------|
| **Exporter les données** | Export PDF/Excel |
| **Consulter le dashboard** | Vue d'ensemble financière |

---

# 3. Diagramme de Classe d'Analyse

## 3.1 Entités Métier Principales

### Établissement (School)
**Description** : Représente une école ou établissement scolaire sur la plateforme

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| name | String | Nom de l'établissement |
| type | SchoolType | Type (public, private, college, lycee, university, institute, coranic) |
| status | SchoolStatus | Statut (active, suspended, pending) |
| logo | String | URL du logo |
| country | String | Pays |
| city | String | Ville |
| address | String | Adresse |
| phone | String | Téléphone |
| email | String | Email |
| studentCount | Number | Nombre d'élèves |
| teacherCount | Number | Nombre d'enseignants |
| adminEmail | String | Email de l'admin |
| createdAt | Date | Date de création |

### Année Scolaire (AcademicYear)
**Description** : Période académique d'une école

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| name | String | Nom (ex: 2024-2025) |
| status | AcademicYearStatus | Statut (active, completed, draft) |
| startDate | Date | Date de début |
| endDate | Date | Date de fin |
| schoolId | String | Référence école |

### Semestre (Semester)
**Description** : Division de l'année scolaire

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| name | String | Nom (ex: S1, S2) |
| academicYearId | String | Référence année scolaire |
| startDate | Date | Date de début |
| endDate | Date | Date de fin |
| status | SemesterStatus | Statut (active, completed, locked) |

### Classe (Class)
**Description** : Représente une classe au sein d'une école

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| name | String | Nom (ex: Terminale S1) |
| level | String | Niveau |
| capacity | Number | Capacité maximale |
| academicYearId | String | Année scolaire |
| schoolId | String | École |

### Matière (Subject)
**Description** : Matière enseignée

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| name | String | Nom de la matière |
| coefficient | Number | Coefficient |
| schoolId | String | École |

### Utilisateur (User)
**Description** : Utilisateur base du système

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| email | String | Email |
| firstName | String | Prénom |
| lastName | String | Nom |
| role | UserRole | Rôle |
| avatar | String | URL avatar |
| schoolId | String | École (si applicable) |
| phone | String | Téléphone |
| address | String | Adresse |
| createdAt | Date | Date de création |

### Enseignant (Teacher)
**Description** : Extension de User pour les enseignants

| Attribut | Type | Description |
|----------|------|-------------|
| userId | String | Référence User |
| subjects | Subject[] | Matières enseignées |
| classes | Class[] | Classes attribuées |

### Élève (Student)
**Description** : Extension de User pour les élèves

| Attribut | Type | Description |
|----------|------|-------------|
| userId | String | Référence User |
| classId | String | Classe actuelle |
| dateOfBirth | Date | Date de naissance |
| gender | Gender | Genre |
| parentId | String | Référence parent |

### Parent (Parent)
**Description** : Extension de User pour les parents

| Attribut | Type | Description |
|----------|------|-------------|
| userId | String | Référence User |
| children | Student[] | Enfants associés |
| profession | String | Profession |
| isGuardian | Boolean | Est tuteur légal |

### Inscription (Enrollment)
**Description** : Inscription ou réinscription d'un élève

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| enrollmentNumber | String | Numéro d'inscription |
| type | EnrollmentType | Type (new, re_enrollment) |
| status | EnrollmentStatus | Statut |
| academicYearId | String | Année scolaire |
| periodId | String | Période d'inscription |
| studentInfo | StudentInfo | Informations élève |
| parentInfo | ParentInfo | Informations parent |
| pedagogicalStatus | PedagogicalStatus | Statut pédagogique |
| classAssignment | ClassAssignment | Classe assignée |
| payment | Payment | Informations paiement |
| createdAt | Date | Date de création |
| confirmedAt | Date | Date de confirmation |

### Paiement (Payment)
**Description** : Transaction financière

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| amount | Number | Montant |
| method | PaymentMethod | Mode (cash, wave, orange_money) |
| status | PaymentStatus | Statut |
| transactionId | String | ID transaction |
| paymentDate | Date | Date du paiement |
| collectedBy | String | Perçu par |
| studentId | String | Élève |
| enrollmentId | String | Inscription |
| notes | String | Notes |

### Emploi du Temps (Timetable)
**Description** : Planning hebdomadaire d'une classe

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| academicYearId | String | Année scolaire |
| semesterId | String | Semestre |
| classId | String | Classe |
| status | TimetableStatus | Statut |
| entries | TimetableEntry[] | Créneaux |
| createdAt | Date | Date de création |

### Créneau Horaire (TimeSlot)
**Description** : Créneau dans l'emploi du temps

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| name | String | Nom |
| startTime | Time | Heure de début |
| endTime | Time | Heure de fin |

### Devoir (Assignment)
**Description** : Travail à faire

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| title | String | Titre |
| description | String | Description |
| classId | String | Classe |
| subjectId | String | Matière |
| teacherId | String | Enseignant |
| dueDate | Date | Date limite |
| status | AssignmentStatus | Statut |
| createdAt | Date | Date de création |

### Examen (Exam)
**Description** : Composition ou évaluation

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| title | String | Titre |
| classId | String | Classe |
| subjectId | String | Matière |
| teacherId | String | Enseignant |
| examDate | Date | Date de l'examen |
| duration | Number | Durée (minutes) |
| room | String | Salle |
| status | ExamStatus | Statut |

### Note (Grade)
**Description** : Évaluation d'un élève

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| studentId | String | Élève |
| examId | String | Examen (optionnel) |
| assignmentId | String | Devoir (optionnel) |
| subjectId | String | Matière |
| value | Number | Note |
| coefficient | Number | Coefficient |
| comment | String | Commentaire |
| createdAt | Date | Date de création |

### Bulletin (Bulletin)
**Description** : Document récapitulatif des résultats

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| studentId | String | Élève |
| semesterId | String | Semestre |
| classId | String | Classe |
| average | Number | Moyenne générale |
| ranking | Number | Classement |
| status | BulletinStatus | Statut |
| generatedAt | Date | Date de génération |
| validatedAt | Date | Date de validation |

### Cahier de Texte (LessonLog)
**Description** : Journal de bord du cours

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| classId | String | Classe |
| subjectId | String | Matière |
| teacherId | String | Enseignant |
| date | Date | Date du cours |
| startTime | Time | Heure de début |
| endTime | Time | Heure de fin |
| title | String | Titre du cours |
| objectives | String[] | Objectifs |
| content | String | Contenu |
| homework | String | Devoirs |
| materials | String[] | Matériel |
| status | LessonLogStatus | Statut |

### Présence (Attendance)
**Description** : Enregistrement de présence

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| studentId | String | Élève |
| classId | String | Classe |
| date | Date | Date |
| status | AttendanceStatus | Statut (present, absent, late, excused) |
| notes | String | Notes |
| recordedBy | String | Enseignant |

### Période d'Inscription (EnrollmentPeriod)
**Description** : Fenêtre temporelle pour les inscriptions

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| name | String | Nom |
| type | EnrollmentType | Type |
| academicYearId | String | Année scolaire |
| startDate | Date | Date de début |
| endDate | Date | Date de fin |
| isActive | Boolean | Active |

### Frais de Scolarité (EnrollmentFee)
**Description** : Type de frais

| Attribut | Type | Description |
|----------|------|-------------|
| id | String | Identifiant unique |
| name | String | Nom |
| description | String | Description |
| amount | Number | Montant |
| isRequired | Boolean | Obligatoire |
| category | FeeCategory | Catégorie |
| academicYearId | String | Année scolaire |
| classId | String | Classe |

## 3.2 Relations entre Entités

### Associations

| Relation | Type | Description |
|----------|------|-------------|
| School → AcademicYear | 1..* | Une école a plusieurs années scolaires |
| AcademicYear → Semester | 1..* | Une année a plusieurs semestres |
| School → Class | 1..* | Une école a plusieurs classes |
| Class → Student | 1..* | Une classe a plusieurs élèves |
| School → Subject | 1..* | Une école a plusieurs matières |
| Teacher → Subject | 1..* | Un enseignant peut enseigner plusieurs matières |
| Teacher → Class | 1..* | Un enseignant peut avoir plusieurs classes |
| Student → Parent | *..* | Un élève peut avoir plusieurs parents |
| Parent → Student | *..* | Un parent peut avoir plusieurs enfants |
| Enrollment → Student | 0..1 | Une inscription peut être liée à un élève existant |
| Enrollment → Class | 0..1 | Une inscription implique une affectation de classe |
| Enrollment → Payment | 1 | Une inscription a un paiement |
| Timetable → Class | 1 | Un EDT appartient à une classe |
| Timetable → TimetableEntry | 1..* | Un EDT a plusieurs entrées |
| Assignment → Class | *..1 | Un devoir appartient à une classe |
| Assignment → Subject | *..1 | Un devoir porte sur une matière |
| Exam → Class | *..1 | Un examen appartient à une classe |
| Grade → Student | *..1 | Une note appartient à un élève |
| Grade → Subject | *..1 | Une note porte sur une matière |
| Bulletin → Student | *..1 | Un bulletin appartient à un élève |
| Bulletin → Semester | *..1 | Un bulletin est pour un semestre |
| LessonLog → Class | *..1 | Un cours est pour une classe |
| LessonLog → Subject | *..1 | Un cours est de |
| LessonLog → Teacher | *..1 | Un cours est donné par |
| Attendance → Student | *..1 | Une présence est pour un élève |
| Attendance → Class | *..1 | Une présence est pour une classe |

### Héritages

| Classe Parent | Classes Enfants |
|---------------|-----------------|
| User | Teacher, Student, Parent, SchoolAdmin, Accountant |

---

# 4. Diagramme de Classe de Conception

## 4.1 Architecture des Contrôleurs (Controllers)

### AuthController
**Responsabilité** : Gestion de l'authentification et des sessions

| Méthode | Description |
|---------|-------------|
| login(email, password, role) | Connexion utilisateur |
| logout() | Déconnexion |
| switchRole(role) | Changement de rôle (démo) |
| getCurrentUser() | Retourne l'utilisateur courant |
| refreshToken() | Rafraîchissement du token |

### SchoolController
**Responsabilité** : Gestion des écoles

| Méthode | Description |
|---------|-------------|
| getAllSchools() | Liste toutes les écoles |
| getSchoolById(id) | Retourne une école |
| createSchool(data) | Crée une nouvelle école |
| updateSchool(id, data) | Met à jour une école |
| updateSchoolStatus(id, status) | Met à jour le statut |

### UserController
**Responsabilité** : Gestion des utilisateurs

| Méthode | Description |
|---------|-------------|
| getUsersBySchool(schoolId) | Liste les utilisateurs d'une école |
| getTeachersBySchool(schoolId) | Liste les enseignants |
| getStudentsBySchool(schoolId) | Liste les élèves |
| getParentsBySchool(schoolId) | Liste les parents |
| createUser(data) | Crée un utilisateur |
| updateUser(id, data) | Met à jour un utilisateur |
| assignStudentToParent(studentId, parentId) | Associe élève-parent |
| assignTeacherToClass(teacherId, classId) | Assigne un enseignant à une classe |

### AcademicController
**Responsabilité** : Gestion académique

| Méthode | Description |
|---------|-------------|
| createAcademicYear(data) | Crée une année scolaire |
| setActiveAcademicYear(id) | Définit l'année active |
| createSemester(data) | Crée un semestre |
| updateSemesterStatus(id, status) | Met à jour le statut |
| getClassesByYear(yearId) | Liste les classes |
| createClass(data) | Crée une classe |
| updateClass(id, data) | Met à jour une classe |

### EnrollmentController
**Responsabilité** : Gestion des inscriptions

| Méthode | Description |
|---------|-------------|
| createEnrollment(data) | Crée une inscription |
| updateEnrollment(id, data) | Met à jour |
| confirmEnrollment(id) | Confirme l'inscription |
| cancelEnrollment(id) | Annule l'inscription |
| processPayment(enrollmentId, method) | Traite le paiement |
| getEnrollmentsByStatus(status) | Filtre par statut |
| createEnrollmentPeriod(data) | Crée une période |
| getEnrollmentPeriods() | Liste les périodes |

### TimetableController
**Responsabilité** : Gestion des emplois du temps

| Méthode | Description |
|---------|-------------|
| createTimetable(data) | Crée un EDT |
| updateTimetableEntry(entryId, data) | Met à jour une entrée |
| getTimetableByClass(classId) | Retourne l'EDT d'une classe |
| getTeacherTimetable(teacherId) | Retourne l'EDT d'un enseignant |
| getStudentTimetable(studentId) | Retourne l'EDT d'un élève |

### GradeController
**Responsabilité** : Gestion des notes

| Méthode | Description |
|---------|-------------|
| createGrade(data) | Enregistre une note |
| updateGrade(id, data) | Met à jour une note |
| getGradesByStudent(studentId) | Notes d'un élève |
| getGradesByClass(classId, subjectId) | Notes d'une classe |
| calculateAverage(studentId, semesterId) | Calcule la moyenne |
| publishGrades(examId) | Publie les notes |

### AttendanceController
**Responsabilité** : Gestion des présences

| Méthode | Description |
|---------|-------------|
| recordAttendance(data) | Enregistre une présence |
| getAttendanceByDate(classId, date) | Présences par date |
| getAttendanceByStudent(studentId) | Historique d'un élève |
| getAttendanceStats(classId) | Statistiques de présence |

### PaymentController
**Responsabilité** : Gestion des paiements

| Méthode | Description |
|---------|-------------|
| createPayment(data) | Enregistre un paiement |
| updatePaymentStatus(id, status) | Met à jour le statut |
| getPaymentsByStudent(studentId) | Paiements d'un élève |
| getPendingPayments() | Paiements en attente |
| processCashPayment(data) | Paiement espèces |
| processMobileMoneyPayment(data, method) | Paiement mobile |

### LessonLogController
**Responsabilité** : Gestion du cahier de texte

| Méthode | Description |
|---------|-------------|
| createLessonLog(data) | Crée une entrée |
| updateLessonLog(id, data) | Met à jour |
| publishLessonLog(id) | Publie le cours |
| getLessonLogsByClass(classId, date) | Cours d'une classe |
| getTeacherLessonLogs(teacherId) | Cours d'un enseignant |

### BulletinController
**Responsabilité** : Gestion des bulletins

| Méthode | Description |
|---------|-------------|
| generateBulletin(data) | Génère un bulletin |
| validateBulletin(id) | Valide un bulletin |
| getBulletinByStudent(studentId, semesterId) | Bulletin d'un élève |
| exportBulletinPDF(id) | Exporte en PDF |

## 4.2 Services

### AuthService
- login(credentials): Promise<User>
- logout(): void
- validateToken(token): Promise<boolean>

### SchoolService
- createSchool(data): Promise<School>
- updateSchool(id, data): Promise<School>
- getSchoolStatistics(id): Promise<Statistics>

### EnrollmentService
- processEnrollment(data): Promise<Enrollment>
- calculateFees(student, class): Promise<FeeBreakdown>
- validateEnrollment(data): Promise<ValidationResult>

### PaymentService
- processPayment(data): Promise<Payment>
- generateTransactionId(method): string
- sendReceipt(payment): Promise<void>

### GradeCalculationService
- calculateSubjectAverage(studentId, subjectId): number
- calculateClassAverage(classId, subjectId): number
- calculateSemesterAverage(studentId, semesterId): number
- calculateGeneralAverage(studentId): number

### NotificationService
- sendNotification(userId, notification): Promise<void>
- getUnreadNotifications(userId): Promise<Notification[]>

### MessagingService
- sendMessage(senderId, receiverId, content): Promise<Message>
- getConversation(user1Id, user2Id): Promise<Message[]>

### ReportService
- generateAcademicReport(schoolId, period): Promise<Report>
- generateFinancialReport(schoolId, period): Promise<Report>
- exportToPDF(reportId): Promise<Buffer>

## 4.3 Architecture Multi-École

```
┌─────────────────────────────────────────────────────────────────┐
│                        EDUSPHERE PLATFORM                        │
├─────────────────────────────────────────────────────────────────┤
│  Super Admin Layer                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │ School      │  │ Global      │  │ Platform Settings       │ │
│  │ Management  │  │ Statistics  │  │ & Configuration         │ │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│  School Instance (Par École)                                    │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ┌──────────────┐ ┌──────────────┐ ┌──────────────────────┐││
│  │ │ Academic     │ │ Financial    │ │ Communication        │││
│  │ │ Management   │ │ Management   │ │ Module               │││
│  │ │              │ │              │ │                      │││
│  │ │ • Years      │ │ • Payments   │ │ • Notifications      │││
│  │ │ • Semesters  │ │ • Fees       │ │ • Messages           │││
│  │ │ • Classes    │ │ • Reports    │ │ • Alerts             │││
│  │ │ • Subjects   │ │ • Analytics  │ │                      │││
│  │ │ • Timetables │ │              │ │                      │││
│  │ └──────────────┘ └──────────────┘ └──────────────────────┘││
│  └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│  Role-Based Access Control (RBAC)                              │
│  ┌─────────┐ ┌─────────┐ ┌───────┐ ┌─────────┐               │
│  │ School  │ │Teacher  │ │Student│ │ Parent  │               │
│  │ Admin   │ │         │ │       │ │         │               │
│  └─────────┘ └─────────┘ └───────┘ └─────────┘               │
└─────────────────────────────────────────────────────────────────┘
```

---

# 5. Analyse Critique et Corrections

## 5.1 Incohérences Fonctionnelles Détectées

### 1. Gestion des statuts de paiement dispersée
**Problème** : Les statuts de paiement sont gérés différemment dans Enrollment (paid, pending) et dans Payment (completed, pending, failed).

**Recommandation** : Unifier les statuts de paiement dans une enum unique.

### 2. Absence de validation des capacités de classes
**Problème** : Le système permet d'inscrire plus d'élèves que la capacité définie dans une classe.

**Recommandation** : Implémenter une validation bloquante lors de l'affectation de classe.

### 3. Relations Parent-Enfant non automatisées
**Problème** : La création de compte parent n'est pas liée automatiquement aux élèves lors de l'inscription.

**Recommandation** : Permettre la création automatique du compte parent lors de l'inscription.

## 5.2 Manques Fonctionnels Majeurs

### 1. Système de messages complet
**Manque** : L'implémentation de la messagerie est incomplète. Seul l'enseignant dispose d'une page Messages.

### 2. Gestion des ressources
**Manque** : Aucune gestion des salles, du matériel scolaire, ou de la bibliothèque.

### 3. Système de notifications complet
**Manque** : Les notifications existent mais le système d'envoi automatisé n'est pas implémenté.

### 4. Workflow de validation des bulletins
**Manque** : Processus de validation des bulletins avant publication aux parents.

### 5. Gestion des retards et excuses
**Manque** : Système de gestion des retards avec temps de retard et système de justification des absences.

## 5.3 Améliorations Recommandées

### 1. Système de permissions granulaire
**Amélioration** : Implémenter un système de permissions par action (create, read, update, delete).

### 2. API REST complète
**Amélioration** : Créer une vraie API backend avec Express/NestJS pour remplacer les données mock.

### 3. Système de fichiers
**Amélioration** : Permettre le téléchargement/upload de documents.

### 4. Export multi-format
**Amélioration** : Ajouter l'export Excel en plus de PDF pour les rapports.

### 5. Journalisation des actions
**Amélioration** : Implémenter un vrai système d'audit avec suivi de toutes les modifications.

## 5.4 Fonctionnalités Fondamentales Nécessaires

### Gestion Académique
- Gestion des cycles (Primaire, Collège, Lycée)
- Gestion des options (S, ES, L, STI2D)
- Suivi des compétences

### Gestion Financière
- Facturation automatique
- Gestion des réductions/bourses
- Gestion des dépenses

### Gestion Administrative
- Dossier numérique élève
- Gestion des pièces justificatives
- Transfert d'élève entre écoles

### Communication
- Emails automatisés
- SMS
- Application mobile

## 5.5 Risques Architecturaux

### 1. Couplage fort Frontend-Backend
**Risque** : L'absence de backend séparable rend difficile la mise à l'échelle.

### 2. Gestion des données sensibles
**Risque** : Les données financières et personnelles ne sont pas chiffrées côté frontend.

### 3. Performance avec grandes écoles
**Risque** : L'architecture actuelle ne gère pas efficacement les écoles avec >5000 élèves.

### 4. Maintenance des données mock
**Risque** : Le code contient beaucoup de données hardcodées.

## 5.6 Recommandations pour la Scalabilité

### Architecture Technique
- Backend Microservices (API Gateway, Services séparés)
- Base de données par école (Multi-tenant)
- Mise en cache avec Redis
- File d'attente pour les tâches asynchrones (Bull/Redis)

### Optimisations Frontend
- Code Splitting
- Virtual Scrolling pour grandes listes
- Optimistic Updates
- Web Workers pour calculs lourds

---

# Annexe : Matrice des Permissions

| Fonctionnalité | Super Admin | School Admin | Teacher | Student | Parent | Accountant |
|----------------|:-----------:|:------------:|:-------:|:-------:|:------:|:----------:|
| **Écoles** | | | | | | |
| Créer école | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Modifier école | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Suspendre école | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| **Année/Semestre** | | | | | | |
| Gérer année scolaire | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Gérer semestres | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| **Classes** | | | | | | |
| Créer classe | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Gérer affectations | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Consulter EDT | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ |
| **Inscriptions** | | | | | | |
| Créer inscription | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Confirmer inscription | ✗ | ✓ | ✗ | ✗ | ✗ | ✓ |
| **Paiements** | | | | | | |
| Enregistrer paiement | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ |
| Consulter paiements | ✗ | ✓ | ✗ | ✓ | ✓ | ✓ |
| **Notes** | | | | | | |
| Saisir notes | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ |
| Valider notes | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Consulter notes | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ |
| **Bulletins** | | | | | | |
| Générer bulletins | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Valider bulletins | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Consulter bulletins | ✗ | ✓ | ✗ | ✓ | ✓ | ✗ |
| **Présences** | | | | | | |
| Saisir présences | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ |
| Consulter présences | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ |
| **Cahier de texte** | | | | | | |
| Rédiger cours | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ |
| Consulter cours | ✗ | ✓ | ✓ | ✗ | ✗ | ✗ |
| **Utilisateurs** | | | | | | |
| Gérer admins école | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Gérer enseignants | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Gérer élèves | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Gérer parents | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| **Rapports** | | | | | | |
| Rapports globaux | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Rapports école | ✗ | ✓ | ✗ | ✗ | ✗ | ✓ |
| **Logs/Audit** | | | | | | |
| Consulter logs | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| **Paramètres** | | | | | | |
| Paramètres globaux | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Paramètres école | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Paramètres profil | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

---

*Document généré à partir de l'analyse du code source frontend d'EduSphere*
*Date : 2025*
*Version : 1.0*

