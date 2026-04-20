# Architecture d'Authentification Multi-Tenant EduSphere

Ce document décrit l'architecture technique du module d'authentification pour EduSphere, une plateforme éducative multi-tenant avec une seule base de données (Single Database Multi-Tenant).

---

## 1. Architecture Multi-Tenant

### Stratégie: Shared Database, Shared Schema

```
┌─────────────────────────────────────────────────────────────────┐
│                        PostgreSQL                               │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    Toutes les écoles                     │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │   │
│  │  │ École A  │ │ École B  │ │ École C  │ │ École D  │   │   │
│  │  │ (tenant) │ │ (tenant) │ │ (tenant) │ │ (tenant) │   │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### Isolation par Tenant ID

Chaque table contient une colonne `schoolId` pour l'isolement des données:
- **Super Admin**: Accède à toutes les écoles (pas de `schoolId` requis)
- **Utilisateurs d'école**: Limités à leur `schoolId`

---

## 2. Schéma de Base de Données (Prisma)

### Fichier: `schema.prisma`

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ══════════════════════════════════════════════════════════════
// TABLE: Tenant (École)
// ══════════════════════════════════════════════════════════════
model School {
  id            String    @id @default(cuid())
  name          String
  slug          String    @unique // Pour URLs: lycee-national
  type          SchoolType
  status        SchoolStatus @default(PENDING)
  plan          String    @default("free")
  logo          String?
  country       String
  city          String
  address       String?
  phone         String?
  email         String    @unique
  domain        String?   // Optionnel: sous-domaine.edusphere.com
  settings      Json?     // Paramètres spécifiques
  
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  users         User[]
  academicYears AcademicYear[]
  classes       Class[]
  subjects      Subject[]
  enrollments   Enrollment[]
  payments      Payment[]
  // ... autres entités

  @@index([slug])
  @@index([status])
}

enum SchoolType {
  PUBLIC
  PRIVATE
  COLLEGE
  LYCEE
  UNIVERSITY
  INSTITUTE
  CORANIC
}

enum SchoolStatus {
  ACTIVE
  SUSPENDED
  PENDING
}

// ══════════════════════════════════════════════════════════════
// TABLE: Utilisateur
// ══════════════════════════════════════════════════════════════
model User {
  id            String    @id @default(cuid())
  email         String
  passwordHash  String
  firstName     String
  lastName      String
  role          UserRole
  avatar        String?
  phone         String?
  isActive      Boolean   @default(true)
  emailVerified Boolean   @default(false)
  
  // Multi-tenant
  schoolId      String?
  school        School?   @relation(fields: [schoolId], references: [id])
  
  // Sécurité
  lastLoginAt   DateTime?
  failedLoginAttempts Int @default(0)
  lockedUntil   DateTime?
  passwordChangedAt DateTime @default(now())
  mustChangePassword Boolean @default(false)
  
  // TOTP pour 2FA
  totpSecret    String?
  totpEnabled   Boolean @default(false)
  
  // Relations
  teacher       Teacher?
  student       Student?
  parent        Parent?
  sessions      Session[]
  auditLogs     AuditLog[]
  
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  @@unique([email, schoolId]) // Email unique par école
  @@index([schoolId])
  @@index([role])
}

enum UserRole {
  SUPER_ADMIN
  SCHOOL_ADMIN
  TEACHER
  STUDENT
  PARENT
  ACCOUNTANT
}

// ══════════════════════════════════════════════════════════════
// TABLE: Session (JWT Refresh Tokens)
// ══════════════════════════════════════════════════════════════
model Session {
  id            String    @id @default(cuid())
  userId        String
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  token         String    @unique
  refreshToken  String    @unique
  userAgent     String?
  ipAddress     String?
  expiresAt     DateTime
  createdAt     DateTime  @default(now())
  
  @@index([userId])
  @@index([token])
  @@index([expiresAt])
}

// ══════════════════════════════════════════════════════════════
// TABLE: Password Reset
// ══════════════════════════════════════════════════════════════
model PasswordReset {
  id          String    @id @default(cuid())
  email       String
  token       String    @unique
  expiresAt   DateTime
  usedAt      DateTime?
  createdAt   DateTime  @default(now())
  
  @@index([token])
  @@index([email, usedAt])
}

// ══════════════════════════════════════════════════════════════
// TABLE: Email Verification
// ══════════════════════════════════════════════════════════════
model EmailVerification {
  id          String    @id @default(cuid())
  email       String
  userId      String
  token       String    @unique
  expiresAt   DateTime
  verifiedAt  DateTime?
  createdAt   DateTime  @default(now())
  
  @@index([token])
}

// ══════════════════════════════════════════════════════════════
// TABLE: Audit Log (Logging des actions)
// ══════════════════════════════════════════════════════════════
model AuditLog {
  id          String    @id @default(cuid())
  userId      String?
  user        User?     @relation(fields: [userId], references: [id])
  schoolId    String?
  action      String
  entity      String?
  entityId    String?
  metadata    Json?
  ipAddress   String?
  userAgent   String?
  
  createdAt   DateTime  @default(now())
  
  @@index([userId])
  @@index([schoolId])
  @@index([action])
  @@index([createdAt])
}

// ══════════════════════════════════════════════════════════════
// TABLE: Permission (RBAC)
// ══════════════════════════════════════════════════════════════
model Permission {
  id          String    @id @default(cuid())
  name        String    @unique // "users:read", "students:write"
  description String?
  module      String    // "users", "academic", "financial"
  
  roles       RolePermission[]
}

model RolePermission {
  role        UserRole
  permission  Permission @relation(fields: [permissionId], references: [id])
  permissionId String
  
  @@id([role, permissionId])
}

// ══════════════════════════════════════════════════════════════
// Tables supplémentaires (extrait)
// ══════════════════════════════════════════════════════════════

model Teacher {
  id          String  @id @default(cuid())
  userId      String  @unique
  user        User    @relation(fields: [userId], references: [id])
  schoolId    String
  employeeId  String? // Matricule
  specialties String[]
  
  @@index([schoolId])
}

model Student {
  id          String  @id @default(cuid())
  userId      String  @unique
  user        User    @relation(fields: [userId], references: [id])
  schoolId    String
  studentId   String? // Numéro matricule
  birthDate   DateTime?
  birthPlace  String?
  
  enrollments Enrollment[]
  @@index([schoolId])
}

model Parent {
  id          String  @id @default(cuid())
  userId      String  @unique
  user        User    @relation(fields: [userId], references: [id])
  schoolId    String
  children    StudentParent[]
  
  @@index([schoolId])
}

model StudentParent {
  id          String  @id @default(cuid())
  studentId   String
  student     Student @relation(fields: [studentId], references: [id])
  parentId    String
  parent      Parent  @relation(fields: [parentId], references: [id])
  isGuardian  Boolean @default(true)
  
  @@unique([studentId, parentId])
}
```

---

## 3. Architecture NestJS

### Structure des Modules

```
src/
├── app.module.ts
├── main.ts
│
├── config/
│   └── configuration.ts          # Variables d'environnement
│
├── common/
│   ├── decorators/
│   │   ├── current-user.decorator.ts
│   │   ├── roles.decorator.ts
│   │   └── tenant.decorator.ts
│   ├── guards/
│   │   ├── jwt-auth.guard.ts
│   │   ├── roles.guard.ts
│   │   └── tenant.guard.ts
│   ├── filters/
│   │   └── http-exception.filter.ts
│   └── interceptors/
│       └── audit.interceptor.ts
│
├── modules/
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── strategies/
│   │   │   ├── jwt.strategy.ts
│   │   │   └── local.strategy.ts
│   │   ├── dto/
│   │   │   ├── login.dto.ts
│   │   │   ├── register.dto.ts
│   │   │   └── forgot-password.dto.ts
│   │   └── responses/
│   │
│   ├── users/
│   │   ├── users.module.ts
│   │   ├── users.service.ts
│   │   ├── users.controller.ts
│   │   └── dto/
│   │
│   ├── schools/
│   │   ├── schools.module.ts
│   │   ├── schools.service.ts
│   │   └── schools.controller.ts
│   │
│   ├── permissions/
│   │   ├── permissions.module.ts
│   │   ├── permissions.service.ts
│   │   └── permissions.guard.ts
│   │
│   └── audit/
│       ├── audit.module.ts
│       ├── audit.service.ts
│       └── audit.controller.ts
│
└── database/
    └── prisma.service.ts
```

---

## 4. Flux d'Authentification

### 4.1 Connexion Utilisateur

```
┌──────────┐     ┌─────────────┐     ┌──────────────┐     ┌────────────┐
│ Client   │────▶│ Auth        │────▶│ User Service │────▶│  Database  │
│ (React)  │     │ Controller  │     │              │     │ (Postgres) │
└──────────┘     └─────────────┘     └──────────────┘     └────────────┘
     │                │                     │                    │
     │ POST /auth     │                     │                    │
     │ login={}      │                     │                    │
     │───────────────▶│                     │                    │
     │                │ Validate            │                    │
     │                │ Credentials         │                    │
     │                │─────────────────────▶│                    │
     │                │                     │ SELECT * FROM      │
     │                │                     │ users WHERE         │
     │                │                     │ email=?             │
     │                │                     │─────────────────────▶
     │                │                     │                    │
     │                │    User + School    │                    │
     │                │◀────────────────────│                    │
     │                │                     │                    │
     │                │ Generate JWT        │                    │
     │                │─────────────────────▶│                    │
     │                │                     │                    │
     │     { token,   │                     │                    │
     │      user,     │                     │                    │
     │      school } │                     │                    │
     │◀──────────────│                     │                    │
```

### 4.2 JWT Payload

```typescript
// Payload du JWT Access Token
interface JwtPayload {
  sub: string;              // User ID
  email: string;
  role: UserRole;
  schoolId: string | null;  // Null pour Super Admin
  schoolSlug: string | null;
  iat: number;
  exp: number;
}

// Payload du Refresh Token
interface RefreshPayload {
  sub: string;
  type: 'refresh';
  sessionId: string;
  iat: number;
  exp: number;
}
```

---

## 5. Guards et Décorateurs

### 5.1 Guard d'Authentification JWT

```typescript
// src/common/guards/jwt-auth.guard.ts
import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (isPublic) {
      return true;
    }
    
    return super.canActivate(context);
  }
}
```

### 5.2 Guard de Rôle

```typescript
// src/common/guards/roles.guard.ts
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@prisma/client';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (!requiredRoles) {
      return true;
    }
    
    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.includes(user.role);
  }
}
```

### 5.3 Décorateur Current User

```typescript
// src/common/decorators/current-user.decorator.ts
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    
    return data ? user?.[data] : user;
  },
);
```

### 5.4 Décorateur Tenant (Isolation)

```typescript
// src/common/decorators/tenant.decorator.ts
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Tenant = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    // Extraire schoolId du JWT ou du subdomain
    const schoolId = request.user?.schoolId;
    const schoolSlug = request.user?.schoolSlug;
    
    return data ? (data === 'id' ? schoolId : schoolSlug) : { id: schoolId, slug: schoolSlug };
  },
);
```

---

## 6. Utilisation dans les Controllers

### Exemple: Gestion des Utilisateurs

```typescript
// src/modules/users/users.controller.ts
import { 
  Controller, Get, Post, Put, Delete,
  Body, Param, Query, UseGuards
} from '@nestjs/common';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { Roles } from '@/common/decorators/roles.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { Tenant } from '@/common/decorators/tenant.decorator';
import { UserRole } from '@prisma/client';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Accessible uniquement par School Admin
  @Post()
  @Roles('SCHOOL_ADMIN')
  async create(
    @Body() createUserDto: CreateUserDto,
    @Tenant('id') schoolId: string,
    @CurrentUser('id') currentUserId: string,
  ) {
    return this.usersService.create(createUserDto, schoolId, currentUserId);
  }

  // Accessible par tous les utilisateurs authentifiés
  @Get('me')
  @Roles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER', 'STUDENT', 'PARENT', 'ACCOUNTANT')
  async getMe(@CurrentUser('id') userId: string) {
    return this.usersService.findById(userId);
  }

  // École spécifique - Auto-isolation par tenant
  @Get()
  @Roles('SCHOOL_ADMIN', 'TEACHER', 'ACCOUNTANT')
  async findAll(
    @Tenant('id') schoolId: string,
    @Query('role') role?: UserRole,
  ) {
    return this.usersService.findAllBySchool(schoolId, role);
  }

  @Get(':id')
  @Roles('SCHOOL_ADMIN', 'TEACHER')
  async findOne(
    @Param('id') id: string,
    @Tenant('id') schoolId: string,
  ) {
    return this.usersService.findOne(id, schoolId);
  }

  @Put(':id')
  @Roles('SCHOOL_ADMIN', 'TEACHER', 'STUDENT', 'PARENT')
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: any,
    @Tenant('id') schoolId: string,
    @CurrentUser('id') currentUserId: string,
  ) {
    return this.usersService.update(id, updateUserDto, schoolId, currentUserId);
  }
}
```

---

## 7. Authentification Multi-Facteurs (Optionnel)

### 7.1 Setup TOTP

```typescript
// src/modules/auth/totp.service.ts
import { Injectable } from '@nestjs/common';
import * as speakeasy from 'speakeasy';
import * as QRCode from 'qrcode';

@Injectable()
export class TotpService {
  async generateSecret(user: User): Promise<{ secret: string; otpauthUrl: string }> {
    const secret = speakeasy.generateSecret({
      name: `EduSphere (${user.email})`,
      issuer: 'EduSphere',
    });

    const otpauthUrl = await QRCode.toDataURL(secret.otpauth_url);

    return {
      secret: secret.base32,
      otpauthUrl,
    };
  }

  async verifyToken(token: string, secret: string): Promise<boolean> {
    return speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token,
      window: 1,
    });
  }
}
```

---

## 8. Logging et Audit

### Intercepteur d'Audit

```typescript
// src/common/interceptors/audit.interceptor.ts
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuditService } from '@/modules/audit/audit.service';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(private auditService: AuditService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url, body } = request;
    const user = request.user;
    const schoolId = user?.schoolId;

    return next.handle().pipe(
      tap(() => {
        this.auditService.log({
          userId: user?.id,
          schoolId,
          action: `${method} ${url}`,
          entity: this.extractEntity(url),
          entityId: this.extractEntityId(url, body),
          metadata: { body: this.sanitizeBody(body) },
          ipAddress: request.ip,
          userAgent: request.headers['user-agent'],
        });
      }),
    );
  }
}
```

---

## 9. Endpoints API

### Auth Controller

```typescript
// src/modules/auth/auth.controller.ts
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @Public() // Pas besoin d'authentification
  async login(@Body() loginDto: LoginDto, @Req() req) {
    return this.authService.login(loginDto, req.ip, req.headers['user-agent']);
  }

  @Post('register')
  @Public()
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('refresh')
  @Public()
  async refresh(@Body() refreshDto: RefreshTokenDto) {
    return this.authService.refreshTokens(refreshDto);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  async logout(@CurrentUser('id') userId: string, @Body('sessionId') sessionId: string) {
    return this.authService.logout(userId, sessionId);
  }

  @Post('forgot-password')
  @Public()
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return this.authService.forgotPassword(forgotPasswordDto);
  }

  @Post('reset-password')
  @Public()
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.authService.resetPassword(resetPasswordDto);
  }

  @Post('verify-email')
  @Public()
  async verifyEmail(@Body() verifyEmailDto: VerifyEmailDto) {
    return this.authService.verifyEmail(verifyEmailDto);
  }

  @Post('me/2fa/setup')
  @UseGuards(JwtAuthGuard)
  async setup2FA(@CurrentUser('id') userId: string) {
    return this.authService.setup2FA(userId);
  }

  @Post('me/2fa/verify')
  @UseGuards(JwtAuthGuard)
  async verify2FA(@CurrentUser('id') userId: string, @Body('code') code: string) {
    return this.authService.verify2FA(userId, code);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getProfile(@CurrentUser() user: JwtPayload) {
    return this.authService.getProfile(user.sub);
  }
}
```

---

## 10. Stratégie Multi-Tenant

### Middleware de Résolution du Tenant

```typescript
// src/common/middleware/tenant.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Extraire le tenant depuis:
    // 1. Sous-domaine: lycee-national.edusphere.com
    // 2. Header X-Tenant-ID
    // 3. Query param ?tenant=lycee-national
    
    const host = req.headers.host;
    const subdomain = host?.split('.')[0];
    
    // Ajouter le tenant à la requête
    (req as any).tenantId = subdomain;
    
    next();
  }
}
```

---

## 11. Matrice des Permissions

| Permission | Super Admin | School Admin | Teacher | Student | Parent | Accountant |
|------------|:-----------:|:------------:|:-------:|:-------:|:------:|:----------:|
| `auth:*` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| `users:read` | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| `users:write` | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| `students:read` | ✓ | ✓ | ✓ | ✗ | ✓* | ✗ |
| `students:write` | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| `teachers:read` | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| `teachers:write` | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| `grades:read` | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| `grades:write` | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| `payments:read` | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ |
| `payments:write` | ✓ | ✗ | ✗ | ✗ | ✗ | ✓ |
| `schools:*` | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |

> *Voir que ses propres enfants

---

## 12. Configuration Environment

```env
# .env
DATABASE_URL="postgresql://user:password@localhost:5432/edusphere?schema=public"

# JWT
JWT_SECRET="votre-secret-jwt-très-securisé"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Email (pour reset password)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="noreply@edusphere.com"
SMTP_PASSWORD=""

# Frontend URL (pour les liens dans les emails)
FRONTEND_URL="http://localhost:5173"

# Rate Limiting
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100
```

---

## 13. Résumé du Flux

```
┌──────────────────────────────────────────────────────────────────────────┐
│                        FLUX D'AUTHENTIFICATION                           │
└──────────────────────────────────────────────────────────────────────────┘

1. INSCRIPTION / CRÉATION
   └─> Admin École crée un utilisateur
       └─> Envoi email vérification (optionnel)
           └─> Utilisateur vérifie son email
               └─> Premier login

2. LOGIN
   └─> POST /auth/login { email, password }
       └─> Validate credentials + Check status
           └─> Generate JWT tokens
               └─> Store session in DB
                   └─> Return { accessToken, refreshToken, user }

3. ACCÈS API
   └─> Request with Authorization: Bearer <jwt>
       └─> JWT Guard validates token
           └─> Extract user + schoolId from JWT
               └─> Controller has access to @CurrentUser() + @Tenant()

4. REFRESH TOKEN
   └─> POST /auth/refresh { refreshToken }
       └─> Validate refresh token + session
           └─> Generate new JWT tokens
               └─> Return new tokens

5. LOGOUT
   └─> POST /auth/logout { sessionId }
       └─> Delete session from DB
           └─> Tokens invalidés
```

---

*Document généré pour EduSphere Backend - NestJS + Prisma + PostgreSQL*
*Version: 1.0*

