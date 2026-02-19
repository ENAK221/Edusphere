# Plan d'implémentation des fonctionnalités PROFESSEUR

## Analyse de l'existant

### Pages Teacher existantes (src/pages/teacher/)
1. **MyClasses.tsx** - Partiellement implémenté
   - Affichage grille/liste avec DataList
   - Filtres basiques par matière
   - Données mockées
   - MANQUE: filtres par année/semestre, vue détaillée

2. **Assignments.tsx** - Partiellement implémenté
   - Bouton "Nouveau Devoir" (non fonctionnel)
   - DataList avec GRILLE par défaut
   - Filtres par statut et classe
   - MANQUE: modals CRUD complets, filtrage année/semestre

3. **Exams.tsx** - Partiellement implémenté
   - Bouton "Nouvelle Composition" (non fonctionnel)
   - DataList avec GRILLE par défaut
   - Filtres par statut et classe
   - MANQUE: modals CRUD complets, filtrage année/semestre

4. **Grades.tsx** - Partiellement implémenté
   - Liste des évaluations
   - Boutons "Saisir Notes" / "Exporter" (non fonctionnels)
   - MANQUE: modal de saisie des notes, tableau interactif

5. **Messages.tsx** - Page de base à vérifier

## Fonctionnalités à implémenter

### 1. Mes Classes et Matières
- [ ] Améliorer les données mock (année, semestre, matières)
- [ ] Ajouter filtres: année académique, semestre
- [ ] Vue détaillée avec liste des élèves
- [ ] Grid par défaut (DÉJÀ FAIT)

### 2. Gestion des Devoirs (Assignments.tsx)
- [ ] Modal Créer devoir complet
- [ ] Modal Modifier devoir
- [ ] Modal Supprimer avec confirmation
- [ ] Drawer Voir détails
- [ ] Filtres: année académique, semestre, matière, classe, statut
- [ ] Grid par défaut (DÉJÀ FAIT)

### 3. Gestion des Compositions (Exams.tsx)
- [ ] Modal Créer composition complet
- [ ] Modal Modifier composition
- [ ] Modal Supprimer avec confirmation
- [ ] Drawer Voir détails
- [ ] Filtres: année académique, semestre, matière, classe, statut
- [ ] Grid par défaut (DÉJÀ FAIT)

### 4. Saisie des Notes (Grades.tsx)
- [ ] Modal de saisie des notes par évaluation
- [ ] Tableau interactif avec:
  - Liste des élèves
  - Notes modifiables (input)
  - Calcul moyenne automatique
  - Statut validé/non validé
- [ ] Filtres par année, semestre, matière, classe

### 5. Suivi des Élèves
- [ ] Nouvelle page ou section dans MyClasses
- [ ] Liste des élèves par classe/matière
- [ ] Accès aux notes par élève
- [ ] Moyenne générale

### 6. Historique et Statistiques
- [ ] Graphiques simples (barres, lignes)
- [ ] Moyenne classe
- [ ] Moyenne matière
- [ ] Comparatif S1 vs S2

## Structure des données mock à créer

### Types TypeScript à ajouter
```typescript
interface AcademicYear { id, name, status }
interface Semester { id, name, academicYearId, academicYear }
interface Class { id, name, level }
interface Subject { id, name }
interface Student { id, firstName, lastName, email }
interface Grade { id, studentId, evaluationId, value, status }
interface Evaluation { id, title, type, subjectId, classId, ... }
```

## Modals et Composants à réutiliser
- Dialog (create/edit)
- AlertDialog (delete confirmation)
- Drawer (view details)
- Select, Input, Textarea
- Badge, Button
- DataList (GRILLE PAR DÉFAUT)

## Ordre d'implémentation suggérée
1. Améliorer MyClasses.tsx (ajouter filtres, données complètes)
2. Implémenter Assignments.tsx (CRUD complet)
3. Implémenter Exams.tsx (CRUD complet)
4. Implémenter Grades.tsx (saisie des notes)
5. Ajouter fonctionnalité suivi élèves dans MyClasses
6. Ajouter historique/statistiques

## Contraintes
- Grid par défaut pour toutes les listes
- Utiliser les composants existants (Dialog, AlertDialog, Drawer, DataList)
- Responsive design
- Code propre et cohérent avec l'existant

