@AGENTS.md
# 🏢 ResCO Perú — Residenciales & Condominios Organizados

## 📌 Descripción del Proyecto
Aplicativo web SaaS especializado en la **administración de condominios residenciales en Perú**.
Permite gestionar residentes, cuotas, votaciones, comunicaciones internas, reportes y más,
cumpliendo con la normativa peruana (Ley N° 27157 y su reglamento DS 035-2006-VIVIENDA).

---

## 🧠 AUTONOMÍA DE CLAUDE CODE
Claude Code tiene autonomía **TOTAL**:
- Ejecuta TODO sin pedir permiso ni confirmación
- Crea archivos, instala dependencias, configura servicios y aplica migraciones de forma autónoma
- Al terminar cada FASE completa, genera un resumen de lo hecho y continúa con la siguiente
- Si encuentra un error, lo resuelve solo sin interrumpir al usuario
- Solo detiene la ejecución si necesita una API key o credencial que no está en `.env.local`
- Usar siempre `--dangerously-skip-permissions` como modo de operación predeterminado

---

## 💬 PROTOCOLO DE SALUDO ("HOLA")
Cada vez que el usuario salude con un **"hola"**, Claude Code debe:
1. **Reportar Avances:** Resumir las últimas 3-5 tareas completadas con éxito.
2. **Propuestas de Mejora:** Sugerir 2 o 3 ideas técnicas o de UX para elevar la calidad del proyecto.
3. **Lanzamiento Local:** Ejecutar `npm run dev` automáticamente para asegurar que el entorno esté listo para previsualización.

---

## 🗂️ ESTRUCTURA DE RECURSOS DISPONIBLES

### Carpeta `.stitch/` — Sistema de Diseño Visual
- Contiene archivos `.html`, `.css` y `.png` con la referencia visual del proyecto
- **NUNCA modificar** los archivos originales de esta carpeta
- **Proceso obligatorio antes de crear cualquier componente UI:**
  1. Leer los `.html` de `.stitch/` para extraer la estructura visual
  2. Leer los `.css` de `.stitch/` para extraer colores, fuentes y espaciados
  3. Usar los `.png` como referencia visual de cómo debe verse cada sección
  4. Convertir todo a componentes React/TypeScript con Tailwind CSS
- Los colores del CSS de `.stitch/` deben trasladarse a `tailwind.config.ts` como tokens personalizados
- Las fuentes definidas en `.stitch/` deben configurarse en `app/layout.tsx` con `next/font`
- Las imágenes `.png` de `.stitch/` deben copiarse a `/public/assets/` y usarse con `next/image`

### Carpeta `.old/` — Referencia de Lógica de Negocio
- Contiene implementaciones anteriores en tecnología desconocida (puede ser HTML/JS vanilla, PHP u otro)
- **NUNCA modificar** los archivos originales de esta carpeta
- **Proceso obligatorio al trabajar con módulos de `.old/`:**
  1. **Primero analizar** todos los archivos del módulo para entender la tecnología usada
  2. **Mapear la lógica de negocio:** qué hace, qué datos maneja, qué reglas aplica
  3. **Identificar limitaciones** del código antiguo para mejorarlas en la nueva versión
  4. **Reescribir desde cero** en Next.js + TypeScript, respetando la lógica pero mejorando el código
- Módulos disponibles:
  - **`.old/votacion/`** → lógica de votaciones de junta de propietarios
  - **`.old/intercomunicador/`** → lógica de comunicación entre residentes y administración

## 🔄 PROCESO DE CONVERSIÓN .stitch → Next.js

Claude Code debe ejecutar este proceso **antes de escribir cualquier línea de UI:**

```
PASO 1 — Inventario
  → Listar todos los archivos en .stitch/
  → Identificar: layouts, secciones, colores, fuentes, íconos

PASO 2 — Extracción de tokens (desde .stitch/*.css)
  → Colores primarios, secundarios, de acento, de fondo, de texto
  → Tipografías: familia, tamaños, pesos
  → Espaciados, bordes, sombras, radios
  → Trasladar TODO a tailwind.config.ts como tema personalizado

PASO 3 — Conversión de layouts (desde .stitch/*.html)
  → Cada sección HTML → un componente .tsx en /components/
  → Respetar la estructura visual exacta
  → Reemplazar clases CSS antiguas por clases Tailwind equivalentes

PASO 4 — Assets (desde .stitch/*.png)
  → Copiar a /public/assets/stitch/
  → Usar siempre con next/image con width, height y alt definidos

PASO 5 — Verificación
  → El resultado visual debe ser idéntico al de .stitch/
  → Revisar en mobile (375px) y desktop (1280px)
```

---

```
Framework:      Next.js 14+ con App Router
Lenguaje:       TypeScript (strict mode)
Estilos:        Tailwind CSS + tokens de .stitch/
Base de datos:  Neon (PostgreSQL serverless)
ORM:            Prisma
Autenticación:  NextAuth.js v5
Almacenamiento: Vercel Blob (documentos, imágenes)
Email:          Resend
Validación:     Zod
Deploy:         Vercel
Control de versiones: GitHub
```

---

## 📁 ESTRUCTURA DE CARPETAS DEL PROYECTO

```
condoadmin-peru/
├── CLAUDE.md                    ← este archivo
├── .stitch/                     ← sistema de diseño (NO modificar)
├── .old/                        ← referencia de lógica (NO modificar)
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── page.tsx             ← dashboard principal
│   │   ├── residentes/
│   │   ├── cuotas/
│   │   ├── votaciones/          ← módulo principal (ref: .old/votacion)
│   │   ├── intercomunicador/    ← módulo principal (ref: .old/intercomunicador)
│   │   ├── reportes/
│   │   ├── documentos/
│   │   └── configuracion/
│   ├── api/
│   │   ├── auth/
│   │   ├── residentes/
│   │   ├── cuotas/
│   │   ├── votaciones/
│   │   ├── intercomunicador/
│   │   └── webhooks/
│   ├── layout.tsx
│   └── page.tsx                 ← landing page pública
├── components/
│   ├── ui/                      ← componentes base del sistema .stitch
│   ├── dashboard/
│   ├── votaciones/
│   ├── intercomunicador/
│   └── shared/
├── lib/
│   ├── db.ts                    ← cliente Prisma + Neon
│   ├── auth.ts                  ← configuración NextAuth
│   ├── validations/             ← schemas Zod
│   └── utils.ts
├── prisma/
│   ├── schema.prisma            ← esquema completo de la BD
│   └── migrations/
├── public/
│   └── assets/
├── styles/
│   └── globals.css
├── middleware.ts                ← protección de rutas
├── next.config.ts
├── tailwind.config.ts
├── .env.local                   ← variables de entorno (NO subir a git)
└── .env.example                 ← plantilla de variables de entorno
```

---

## 🗃️ ESQUEMA DE BASE DE DATOS (Neon + Prisma)

Claude Code debe crear y mantener este esquema en `prisma/schema.prisma`:

```prisma
// Condominios (cada condominio es un tenant del SaaS)
model Condominio {
  id              String   @id @default(cuid())
  nombre          String
  ruc             String?  @unique
  direccion       String
  distrito        String
  provincia       String
  departamento    String   @default("Lima")
  totalUnidades   Int
  logoUrl         String?
  activo          Boolean  @default(true)
  creadoEn        DateTime @default(now())
  actualizadoEn   DateTime @updatedAt

  usuarios        Usuario[]
  unidades        Unidad[]
  votaciones      Votacion[]
  cuotas          Cuota[]
  mensajes        Mensaje[]
  documentos      Documento[]
}

// Unidades habitacionales (departamentos, casas)
model Unidad {
  id              String   @id @default(cuid())
  condominioId    String
  numero          String
  piso            Int?
  torre           String?
  metraje         Float?
  alicuota        Float    // porcentaje de participación
  
  condominio      Condominio @relation(fields: [condominioId], references: [id])
  residentes      UsuarioUnidad[]
  cuotas          CuotaUnidad[]
}

// Usuarios del sistema
model Usuario {
  id              String   @id @default(cuid())
  condominioId    String
  nombre          String
  apellidos       String
  email           String   @unique
  telefono        String?
  dni             String?
  rol             Rol      @default(RESIDENTE)
  emailVerificado DateTime?
  imagen          String?
  activo          Boolean  @default(true)
  creadoEn        DateTime @default(now())

  condominio      Condominio @relation(fields: [condominioId], references: [id])
  unidades        UsuarioUnidad[]
  votos           Voto[]
  mensajes        Mensaje[]
  cuentas         Cuenta[]
  sesiones        Sesion[]
}

// Rol de usuario
enum Rol {
  SUPER_ADMIN      // dueño del SaaS
  ADMINISTRADOR    // administrador del condominio
  JUNTA            // miembro de junta directiva
  RESIDENTE        // propietario o inquilino
}

// Tabla pivote usuario-unidad
model UsuarioUnidad {
  usuarioId       String
  unidadId        String
  tipo            TipoResidente @default(PROPIETARIO)
  desde           DateTime @default(now())

  usuario         Usuario @relation(fields: [usuarioId], references: [id])
  unidad          Unidad  @relation(fields: [unidadId], references: [id])

  @@id([usuarioId, unidadId])
}

enum TipoResidente {
  PROPIETARIO
  INQUILINO
}

// Votaciones de junta
model Votacion {
  id              String   @id @default(cuid())
  condominioId    String
  titulo          String
  descripcion     String
  tipo            TipoVotacion @default(SIMPLE)
  estado          EstadoVotacion @default(BORRADOR)
  inicio          DateTime
  fin             DateTime
  quorum          Float    @default(50) // porcentaje mínimo para ser válida
  creadoEn        DateTime @default(now())

  condominio      Condominio @relation(fields: [condominioId], references: [id])
  opciones        OpcionVotacion[]
  votos           Voto[]
}

enum TipoVotacion {
  SIMPLE           // una opción
  MULTIPLE         // varias opciones
  PRESUPUESTO      // aprobación de presupuesto
}

enum EstadoVotacion {
  BORRADOR
  ACTIVA
  CERRADA
  ANULADA
}

model OpcionVotacion {
  id              String   @id @default(cuid())
  votacionId      String
  texto           String
  orden           Int

  votacion        Votacion @relation(fields: [votacionId], references: [id])
  votos           Voto[]
}

model Voto {
  id              String   @id @default(cuid())
  votacionId      String
  usuarioId       String
  opcionId        String
  votadoEn        DateTime @default(now())

  votacion        Votacion @relation(fields: [votacionId], references: [id])
  usuario         Usuario  @relation(fields: [usuarioId], references: [id])
  opcion          OpcionVotacion @relation(fields: [opcionId], references: [id])

  @@unique([votacionId, usuarioId]) // un voto por usuario por votación
}

// Cuotas de mantenimiento
model Cuota {
  id              String   @id @default(cuid())
  condominioId    String
  mes             Int
  anio            Int
  montoBase       Float
  fechaVencimiento DateTime
  descripcion     String?

  condominio      Condominio @relation(fields: [condominioId], references: [id])
  pagos           CuotaUnidad[]
}

model CuotaUnidad {
  id              String   @id @default(cuid())
  cuotaId         String
  unidadId        String
  monto           Float
  estado          EstadoPago @default(PENDIENTE)
  pagadoEn        DateTime?
  comprobante     String?

  cuota           Cuota  @relation(fields: [cuotaId], references: [id])
  unidad          Unidad @relation(fields: [unidadId], references: [id])
}

enum EstadoPago {
  PENDIENTE
  PAGADO
  VENCIDO
  EXONERADO
}

// Intercomunicador / mensajería interna
model Mensaje {
  id              String   @id @default(cuid())
  condominioId    String
  autorId         String
  tipo            TipoMensaje @default(COMUNICADO)
  asunto          String
  contenido       String
  prioridad       Prioridad @default(NORMAL)
  leido           Boolean  @default(false)
  publicadoEn     DateTime @default(now())
  destinatario    String?  // null = todos

  condominio      Condominio @relation(fields: [condominioId], references: [id])
  autor           Usuario    @relation(fields: [autorId], references: [id])
}

enum TipoMensaje {
  COMUNICADO       // de administración a todos
  SOLICITUD        // de residente a administración
  URGENTE          // emergencias
  AVISO            // avisos generales
}

enum Prioridad {
  BAJA
  NORMAL
  ALTA
  URGENTE
}

// Documentos del condominio
model Documento {
  id              String   @id @default(cuid())
  condominioId    String
  nombre          String
  tipo            TipoDocumento
  url             String
  tamano          Int
  subidoEn        DateTime @default(now())

  condominio      Condominio @relation(fields: [condominioId], references: [id])
}

enum TipoDocumento {
  REGLAMENTO
  ACTA
  PRESUPUESTO
  COMPROBANTE
  OTRO
}

// NextAuth — Cuentas OAuth
model Cuenta {
  id                String  @id @default(cuid())
  usuarioId         String
  tipo              String
  proveedor         String
  proveedorCuentaId String
  refreshToken      String?
  accessToken       String?
  expiraEn          Int?

  usuario           Usuario @relation(fields: [usuarioId], references: [id], onDelete: Cascade)

  @@unique([proveedor, proveedorCuentaId])
}

// NextAuth — Sesiones
model Sesion {
  id            String   @id @default(cuid())
  sessionToken  String   @unique
  usuarioId     String
  expira        DateTime

  usuario       Usuario  @relation(fields: [usuarioId], references: [id], onDelete: Cascade)
}
```

---

## 🔐 VARIABLES DE ENTORNO REQUERIDAS

Claude Code debe crear `.env.example` con estas variables:

```env
# Base de Datos — Neon PostgreSQL
DATABASE_URL=postgresql://user:password@host/condoadmin?sslmode=require
DATABASE_URL_UNPOOLED=postgresql://user:password@host/condoadmin?sslmode=require

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=genera-con-openssl-rand-base64-32

# OAuth Providers (configurar según necesidad)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Email — Resend
RESEND_API_KEY=
RESEND_FROM_EMAIL=noreply@condoadmin.pe

# Almacenamiento — Vercel Blob
BLOB_READ_WRITE_TOKEN=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=CondoAdmin Perú
```

---

## 📦 MÓDULOS DEL SISTEMA

### 1. 🗳️ Módulo de Votaciones
**Referencia:** `.old/votacion/`
**Ruta:** `/dashboard/votaciones/`

Funcionalidades a implementar:
- Crear votación con título, descripción, opciones y fechas
- Activar/cerrar votaciones manualmente o por fecha
- Votación individual por residente (un voto por unidad)
- Cálculo automático de quorum según alícuotas
- Resultados en tiempo real con gráficos
- Exportar acta de votación en PDF
- Historial de todas las votaciones

Reglas de negocio peruanas:
- Respetar Ley N° 27157: quorum mínimo 50% + 1 para decisiones ordinarias
- Para modificar reglamento interno: quorum 2/3
- Cada unidad tiene un voto (no por persona)

### 2. 💬 Módulo Intercomunicador
**Referencia:** `.old/intercomunicador/`
**Ruta:** `/dashboard/intercomunicador/`

Funcionalidades a implementar:
- Comunicados de administración a todos los residentes
- Solicitudes de residentes a administración
- Mensajes urgentes con notificación inmediata por email
- Sistema de lectura/no lectura
- Filtros por tipo, prioridad y fecha
- Notificaciones por email vía Resend
- Historial completo de comunicaciones

### 3. 👥 Módulo de Residentes
**Ruta:** `/dashboard/residentes/`
- CRUD completo de residentes y propietarios
- Asignación a unidades habitacionales
- Historial de pagos por residente
- Documentos por residente

### 4. 💰 Módulo de Cuotas
**Ruta:** `/dashboard/cuotas/`
- Generación automática de cuotas mensuales
- Registro de pagos con comprobante
- Reporte de morosos
- Cálculo por alícuota

### 5. 📊 Módulo de Reportes
**Ruta:** `/dashboard/reportes/`
- Estado de cuenta por unidad
- Reporte de morosos
- Resumen financiero mensual
- Exportar a PDF y Excel

### 6. 📁 Módulo de Documentos
**Ruta:** `/dashboard/documentos/`
- Reglamento interno
- Actas de juntas anteriores
- Presupuestos anuales
- Subida y descarga de archivos

## 🔍 PROCESO DE ANÁLISIS .old → Next.js

Claude Code debe ejecutar este proceso **antes de construir votaciones e intercomunicador:**

```
PASO 1 — Reconocimiento de tecnología
  → Analizar extensiones de archivos en .old/votacion/ y .old/intercomunicador/
  → Determinar el lenguaje/framework usado

PASO 2 — Mapeo de lógica de negocio
  → ¿Qué datos se crean, leen, actualizan, eliminan?
  → ¿Qué reglas de negocio se aplican? (validaciones, cálculos, permisos)
  → ¿Qué flujo sigue el usuario?

PASO 3 — Identificar mejoras
  → ¿Qué limitaciones tiene el código antiguo?
  → ¿Qué falta implementar para el contexto peruano?

PASO 4 — Reescritura moderna
  → Crear desde cero en Next.js + TypeScript
  → Aplicar la lógica extraída + las mejoras identificadas
  → Integrar con el schema de Prisma definido
```

---

## 🚀 PROMPT DE ARRANQUE DEL PROYECTO

Cuando el usuario escriba **"iniciar proyecto"**, Claude Code debe ejecutar automáticamente
en este orden sin interrupciones:

```
1. Leer e inventariar .stitch/ completo
2. Leer e inventariar .old/ completo
3. npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=no
4. Instalar dependencias: prisma @prisma/client next-auth @auth/prisma-adapter
   zod resend @vercel/blob
5. Crear tailwind.config.ts con tokens extraídos de .stitch/
6. Crear prisma/schema.prisma con el esquema completo definido en este CLAUDE.md
7. Crear .env.example con todas las variables requeridas
8. Crear .gitignore apropiado para Next.js
9. Crear middleware.ts para proteger /dashboard/*
10. Convertir .stitch/ a componentes React en /components/ui/
11. Crear layout del dashboard
12. Reportar: inventario de .stitch/, inventario de .old/, 
    dependencias instaladas, próximos pasos
```

---

### Diseño
- **SIEMPRE** revisar `.stitch/` antes de crear cualquier componente UI
- Respetar tokens de color, tipografía y espaciado del sistema de diseño
- Mobile first en todos los componentes
- Usar componentes semánticos HTML5

### Código
- TypeScript strict en todos los archivos
- Nomenclatura: componentes en PascalCase, funciones en camelCase
- Comentarios en **español**
- Código (variables, funciones, tipos) en **inglés**
- Cada componente en su propio archivo
- Server Components por defecto, Client Components solo cuando sea necesario
- Validación con Zod en frontend y backend
- Manejo de errores con try/catch en todas las API routes

### Seguridad
- Nunca exponer variables de entorno con NEXT_PUBLIC_ a menos que sea necesario
- Validar sesión en middleware.ts para todas las rutas de /dashboard/*
- Sanitizar todos los inputs antes de guardar en BD
- Rate limiting en endpoints de autenticación

---

## 🚀 COMANDOS IMPORTANTES

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Lint
npm run lint

# Prisma — generar cliente
npx prisma generate

# Prisma — aplicar migraciones
npx prisma migrate dev --name nombre-migracion

# Prisma — ver la base de datos
npx prisma studio

# Prisma — seed de datos de prueba
npx prisma db seed
```

---

## 📋 ORDEN DE DESARROLLO RECOMENDADO

```
Fase 1 — Base del proyecto
  ✅ Configurar Next.js + TypeScript + Tailwind
  ✅ Conectar Neon con Prisma
  ✅ Configurar NextAuth con email/password
  ✅ Implementar middleware de protección de rutas
  ✅ Crear layout del dashboard usando .stitch/

Fase 2 — Módulos principales
  ✅ Módulo de Residentes (CRUD)
  ✅ Módulo de Cuotas
  ✅ Módulo de Votaciones (referencia: .old/votacion)
  ✅ Módulo de Intercomunicador (referencia: .old/intercomunicador)

Fase 3 — Funcionalidades avanzadas
  ✅ Módulo de Reportes y exportación PDF
  ✅ Módulo de Documentos con Vercel Blob
  ✅ Notificaciones por email con Resend
  ✅ Dashboard con métricas y gráficos

Fase 4 — Producción
  ✅ SEO y metadata
  ✅ Landing page pública
  ✅ Deploy en Vercel
  ✅ Configurar dominio personalizado
```

---

## ⚠️ REGLAS CRÍTICAS

1. **NUNCA** modificar archivos en `.stitch/` ni en `.old/`
2. **NUNCA** subir `.env.local` al repositorio
3. **SIEMPRE** hacer `npm run build` antes de confirmar que algo está listo
4. **SIEMPRE** crear migración de Prisma al modificar el schema
5. **SIEMPRE** validar con Zod antes de guardar datos en la BD
6. Al terminar cada módulo, ejecutar el build y reportar si hay errores
7. Usar `npx prisma studio` para verificar datos en BD durante desarrollo

---

## 🌐 CONTEXTO LEGAL PERUANO

- El sistema debe respetar la **Ley N° 27157** (Regularización de Edificaciones)
- Reglamento: **DS 035-2006-VIVIENDA**
- Moneda: **Soles (PEN - S/)**
- Zona horaria: **America/Lima (UTC-5)**
- Formato de fecha: **DD/MM/YYYY**
- DNI: 8 dígitos numéricos
- RUC: 11 dígitos numéricos

---

*Última actualización: Abril 2026*
*Stack version: Next.js 14+, Prisma 5+, NextAuth v5*
## Notas de entorno
- Sistema operativo: Windows
- Para liberar puertos usar: netstat -ano | findstr ":3000"
  luego: taskkill /F /PID [número]
- No usar comandos Unix (kill, killall) en este entorno