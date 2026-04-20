# Résumé - Authentification Multi-Tenant

## 1. Architecture
- **Multi-tenant**: Shared Database, Shared Schema
- **Isolation**: colonne `schoolId` dans chaque table

## 2. Tables Prisma
- School, User, Session, PasswordReset, AuditLog, Permission
- Enums: UserRole (6 rôles), SchoolType, SchoolStatus

## 3. Stack Technique
- NestJS + Prisma + PostgreSQL

## 4. JWT
- Access Token: 15 min
- Refresh Token: 7 jours
- 2FA optionnel

## 5. Décorateurs
- @CurrentUser(), @Tenant(), @Roles()

## 6. Endpoints
- /auth/login, /register, /refresh, /logout
- /forgot-password, /reset-password
- /me, /me/2fa/*

## 7. Sécurité
- Protection brute-force, sessions BDD, audit logging
