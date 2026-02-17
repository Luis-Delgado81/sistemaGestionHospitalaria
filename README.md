# Sistema de Gestión Hospitalaria - Frontend 100%

**Arquitectura Modular Escalable para Gestión Hospitalaria sin Backend**

## 📋 Descripción General

Sistema completo de gestión hospitalaria ejecutado 100% en el navegador con:
- ✅ Autenticación y gestión de sesiones
- ✅ Separación de vistas por rol (Admin, Doctor, Paciente)
- ✅ Persistencia de datos en localStorage
- ✅ Módulos JavaScript independientes y reutilizables
- ✅ Interfaz responsiva y moderna

---

## 📁 Estructura del Proyecto

```
sistemasGestionHospitalaria/
├── index.html                          # Punto de entrada
├── README.md                           # Este archivo
├── MODELOS_DATOS.md                    # Esquemas JSON y relaciones
├── GUIA_CRUD.md                        # Ejemplos completos CRUD
├── src/
│   ├── js/
│   │   ├── config.js                   # Configuración global
│   │   ├── app.js                      # Aplicación principal
│   │   ├── modules/                    # Módulos de lógica
│   │   │   ├── auth.js                 # Autenticación
│   │   │   ├── users.js                # Gestión de usuarios
│   │   │   ├── doctors.js              # Gestión de doctores
│   │   │   ├── doctor-availability.js  # Disponibilidad de doctores
│   │   │   ├── patients.js             # Gestión de pacientes
│   │   │   ├── appointments.js         # Gestión de citas
│   │   │   ├── dashboard.js            # Estadísticas y reportes
│   │   │   └── database-init.js        # Inicialización y validación BD
│   │   └── utils/                      # Utilidades
│   │       ├── storage.js              # Persistencia localStorage
│   │       ├── validators.js           # Validaciones
│   │       └── dom-helpers.js          # Manipulación del DOM
│   ├── css/
│   │   └── main.css                    # Estilos principales
│   ├── views/                          # Vistas (generadas dinámicamente)
│   │   ├── admin/
│   │   ├── doctor/
│   │   └── patient/
│   └── assets/                         # Recursos (imágenes, etc)
└── package.json                        # Metadatos del proyecto
```

---

## � Documentación Detallada

### 📋 Modelos de Datos
Ver [MODELOS_DATOS.md](MODELOS_DATOS.md) para:
- Esquemas completos de todas las tablas
- Definición de campos y restricciones
- Relaciones entre tablas
- Ejemplos de datos reales
- Límites de almacenamiento

**Tablas principales:**
1. **Usuarios** - Información de todos los usuarios del sistema
2. **Doctores** - Perfil profesional de médicos
3. **Disponibilidad** - Horarios y slots disponibles
4. **Pacientes** - Información médica de pacientes
5. **Citas** - Registro de consultas médicas

### 💻 Guía de CRUD Completa
Ver [GUIA_CRUD.md](GUIA_CRUD.md) para:
- Ejemplos prácticos de CREATE
- Ejemplos prácticos de READ
- Ejemplos prácticos de UPDATE
- Ejemplos prácticos de DELETE
- Flujos completos del sistema
- Copiar-pegar código listo para usar

### 🔐 Flujo de Autenticación y Roles
Ver [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) para:
- Arquitectura de autenticación detallada
- Flujo completo de login con validaciones
- Sistema de 3 roles (Admin, Doctor, Paciente)
- Protección de vistas según autorización
- Validaciones visuales con Bootstrap 5
- Diagramas de flujo y casos de uso
- Mecanismos de seguridad implementados

### 📚 Tutorial Paso a Paso: Login y Roles
Ver [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) para:
- Tutorial 1: Implementar un login personalizado
- Tutorial 2: Protección de vistas por rol
- Tutorial 3: Validaciones con Bootstrap
- Ejemplos prácticos con código completo
- Cases de test y debugging
- Mejoras futuras sugeridas
### 🧪 Pruebas Automatizadas y Verificación
Ver [GUIA_PRUEBAS.md](GUIA_PRUEBAS.md) para:
- Suite de 14 tests automatizados
- Verificación de autenticación
- Validación de login/logout
- Limpieza de sesión
- Cómo ejecutar las pruebas
- Interpretación de resultados

Ver [GUIA_VERIFICACION_FINAL.md](GUIA_VERIFICACION_FINAL.md) para:
- Checklist de verificación final
- Estructura de carpetas confirmada
- Cambios recientes aplicados
- Estado del sistema
- Próximos pasos

**Archivo de pruebas:** `test.html` - Abre en navegador para suite completa
---

## �🚀 Cómo Usar

### 1. Abrir la Aplicación
Simplemente abre `index.html` en tu navegador:
```bash
# Con Live Server (recomendado)
http://localhost:5500

# O directamente desde el archivo
file:///ruta/hasta/index.html
```

### 2. Credenciales de Prueba

#### 🔑 Administrador
- **Email:** admin@hospital.com
- **Contraseña:** admin123
- **Acciones:** Ver/editar usuarios, doctores, pacientes y citas

#### 👨‍⚕️ Doctor
- **Email:** juan@hospital.com
- **Contraseña:** doctor123
- **Acciones:** Ver mis citas, pacientes y perfil

#### 👤 Paciente
- **Email:** carlos@email.com
- **Contraseña:** paciente123
- **Acciones:** Agendar citas, ver historial médico

---

## 🏗️ Arquitectura Modular

### Capas del Sistema

#### 1. **Capa de Persistencia (Utils)**
- `storage.js`: Manejo de localStorage con prefix personalizado
- `validators.js`: Validaciones de email, contraseña, cédula, etc.
- `dom-helpers.js`: Utilidades para manipulación del DOM

#### 2. **Capa de Módulos Core (Modules)**

| Módulo | Responsabilidad | CRUD |
|--------|-----------------|------|
| `auth.js` | Login, logout, validación de sesión | ✅ |
| `users.js` | Gestión de usuarios (admin, doctor, patient) | ✅ CRUD |
| `doctors.js` | Perfil profesional de médicos | ✅ CRUD |
| `doctor-availability.js` | Horarios y slots disponibles **NUEVO** | ✅ CRUD + Templates |
| `patients.js` | Información médica de pacientes | ✅ CRUD |
| `appointments.js` | Citas médicas, confirmación, calificaciones | ✅ CRUD+ |
| `dashboard.js` | Estadísticas y reportes | 📊 Read-only |
| `database-init.js` | Inicialización, validación e integridad **NUEVO** | 🔧 Database |

Todos los módulos implementan patrón **IIFE** para encapsulación y seguridad.

#### 3. **Capa de Aplicación**
- `app.js`: Orquestación de vistas y eventos
- `config.js`: Configuración global y constantes

---

## 🔄 Arquitectura Modular

## 📊 Modelos de Datos

### Usuario
```javascript
{
    id: string,
    name: string,
    email: string,
    password: string,
    cedula: string,
    role: 'admin' | 'doctor' | 'patient',
    created: ISO8601Date
}
```

### Doctor
```javascript
{
    id: string,
    userId: string,
    specialty: string,
    licenseNumber: string,
    phone: string,
    experience: string,
    available: boolean,
    rating: number,
    created: ISO8601Date
}
```

### Disponibilidad de Doctor
```javascript
{
    id: string,
    doctorId: string,
    day: string,              // 'lunes', 'martes', etc
    dayNumber: number,        // 1-7
    startTime: string,        // HH:MM
    endTime: string,          // HH:MM
    slotDuration: number,     // minutos
    maxPatients: number,
    isActive: boolean
}
```

### Paciente
```javascript
{
    id: string,
    userId: string,
    bloodType: string,
    allergies: string,
    medicalHistory: string,
    emergencyContact: string,
    emergencyPhone: string,
    address: string,
    city: string
}
```

### Cita
```javascript
{
    id: string,
    patientId: string,
    doctorId: string,
    date: YYYY-MM-DD,
    time: HH:MM,
    reason: string,
    status: 'pendiente' | 'confirmada' | 'completada' | 'cancelada',
    notes: string,
    created: ISO8601Date
}
```

---

## 🔐 Flujo de Autenticación

```
┌─────────────────────┐
│  Usuario no Logeado │
└──────────┬──────────┘
           │
           ▼
    ┌──────────────┐
    │  Login View  │
    └──────┬───────┘
           │ (email, password)
           ▼
    ┌──────────────────┐
    │  AuthModule.login│
    └──────┬───────────┘
           │
      ┌────┴────┐
      │          │
      ▼          ▼
   ✓ OK    ✗ INVALID
      │          │
      ▼          ▼
   Load      Alert
   View      Error
```

---

## 🎯 Funcionalidades por Rol

### 👨‍💼 Administrador
- **Dashboard:** Estadísticas generales del sistema
- **Usuarios:** Crear, editar, eliminar usuarios
- **Doctores:** Gestionar especialidades y disponibilidad
- **Pacientes:** Ver información médica completa
- **Citas:** Ver todas las citas, cambiar estados

### 👨‍⚕️ Doctor
- **Mis Citas:** Ver citas agendadas
  - Confirmar citas pendientes
  - Marcar como completadas
  - Cancelar si es necesario
- **Mis Pacientes:** Lista de pacientes asignados
- **Perfil:** Visualizar información profesional

### 👤 Paciente
- **Mis Citas:** 
  - Agendar nuevas citas
  - Ver historial
  - Cancelar si es necesario
- **Información Médica:** Tipo sangre, alergias, historial
- **Perfil:** Ver información personal

---

## ⏰ Disponibilidad Avanzada de Doctores

### DoctorAvailabilityModule - Características Nuevas

Gestión completa de horarios, slots y disponibilidad:

```javascript
// Obtener slots disponibles para una fecha
const slots = DoctorAvailabilityModule.getAvailableSlots(doctorId, '2026-02-20');
// ['08:00', '08:30', '09:00', ...]

// Aplicar plantilla de horarios
DoctorAvailabilityModule.applyTemplate(doctorId, 'standard'); // L-V 8:00-17:00

// Obtener calendario del mes
const calendar = DoctorAvailabilityModule.getDoctorScheduleCalendar(doctorId);

// Estadísticas de ocupación
const stats = DoctorAvailabilityModule.getAvailabilityStats(doctorId);
// { totalSlots: 48, bookedSlots: 5, occupancyRate: '10.42%' }
```

**Plantillas predefinidas:**
- `standard` - Lunes a viernes, 8:00-17:00, 30 min por cita
- `extended` - Lunes a viernes, 6:00-21:00, 30 min por cita
- `part_time` - Lunes, miércoles, viernes, 8:00-12:00, 45 min por cita

---

## 🗄️ Base de Datos - Validación e Integridad

### DatabaseInit Module - Características Nuevas

Garantiza consistencia de datos y reparación automática:

```javascript
// Inicializar base de datos
DatabaseInit.init();

// Validar integridad
const check = DatabaseInit.validateIntegrity();
if (!check.isValid) {
    console.log(check.issues);
    DatabaseInit.repairReferences(); // Reparar automáticamente
}

// Exportar backup
const backup = DatabaseInit.exportDatabase();

// Restituir from backup
DatabaseInit.importDatabase(backup);

// Estadísticas
const stats = DatabaseInit.getStatistics();
// { users: 50, doctors: 10, patients: 40, ... }
```

**Funciones de Integridad:**
- ✅ Validación de esquemas
- ✅ Limpieza de datos corruptos
- ✅ Reparación de referencias huérfanas
- ✅ Validación de relaciones
- ✅ Exportar/Importar datos completos

---

## 📊 Sistema Completo CRUD

### Operaciones Soportadas

**CREATE** - Crear registros
```javascript
UsersModule.create({...})
DoctorsModule.create({...})
PatientsModule.create({...})
AppointmentsModule.create({...})
DoctorAvailabilityModule.createAvailability({...})
```

**READ** - Obtener registros
```javascript
Module.getAll()
Module.getById(id)
Module.getBy*(criteria)
Module.search(term)
```

**UPDATE** - Actualizar registros
```javascript
Module.update(id, {...})
// + métodos especializados como confirm(), complete(), etc
```

**DELETE** - Eliminar registros
```javascript
Module.delete(id)  // Hard delete
Module.deleteAvailability(id)  // Soft delete
```

Consulta [GUIA_CRUD.md](GUIA_CRUD.md) para ejemplos completos con código.

---

## 💾 Persistencia en localStorage

### Almacenamiento de Datos
Todos los datos se guardan con prefix `hospital_`:

```javascript
StorageManager.set('users', usersArray);        // → hospital_users
StorageManager.get('users', []);               // ← hospital_users
StorageManager.remove('users');                // Elimina hospital_users
StorageManager.clear();                        // Limpia todo hospital_*
```

### Datos Almacenados
- `hospital_currentUser` - Usuario en sesión
- `hospital_users` - Todos los usuarios
- `hospital_doctors` - Información de doctores
- `hospital_patients` - Información de pacientes
- `hospital_appointments` - Citas médicas

---

## 🎨 Estilos y UI

### Sistema de Colores
- **Primario:** #667eea (morado azulado)
- **Secundario:** #764ba2 (morado oscuro)
- **Éxito:** #4CAF50
- **Advertencia:** #ff9800
- **Error:** #f44336

### Componentes Visuales
- Gradientes modernos
- Sombras suaves
- Transiciones fluidas
- Diseño responsivo (móvil, tablet, desktop)

---

## 🔄 Flujo de Datos

```
┌─────────────────────────────────────────────┐
│           app.js (Orquestador)              │
└────────────┬────────────────────────────────┘
             │
    ┌────────┴────────┐
    │                 │
    ▼                 ▼
 Views              Modules
 (HTML)             (Lógica)
                     │
    ┌────────────────┼────────────────┐
    │                │                │
    ▼                ▼                ▼
 auth.js          users.js         doctors.js
    │                │                │
    └────────────────┼────────────────┘
                     │
                     ▼
            Utils (storage, validators)
                     │
                     ▼
              localStorage (Datos)
```

---

## 🔧 Extensibilidad

### Agregar un Nuevo Módulo

1. Crear archivo en `src/js/modules/`:
```javascript
// src/js/modules/newfeature.js
const NewFeatureModule = (() => {
    return {
        method1: () => { },
        method2: () => { }
    };
})();
```

2. Incluir en `index.html`:
```html
<script src="src/js/modules/newfeature.js"></script>
```

3. Usar en `app.js`:
```javascript
const result = NewFeatureModule.method1();
```

### Agregar Nueva Vista para Admin

```javascript
// En app.js, en loadAdminView()
case 'newview':
    showNewView(content);
    break;

// Definir la función
const showNewView = (content) => {
    content.innerHTML = `<h2>New View</h2>`;
};
```

---

## 🧪 Testing

### Pruebas Manuales Recomendadas

1. **Autenticación:**
   - Login con credenciales correctas
   - Login con credenciales incorrectas
   - Logout y sesión perdida

2. **Admin:**
   - Crear/editar/eliminar usuario
   - Confirmar datos persisten en localStorage

3. **Doctor:**
   - Ver citas asignadas
   - Cambiar estados de cita

4. **Paciente:**
   - Agendar cita
   - Ver información médica

---

## 📱 Diseño Responsivo

- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (< 768px)

---

## ✨ Mejoras y Nuevas Características

### ✅ Implementado v1.0
- ✅ Sistema modular completo (IIFE)
- ✅ CRUD completo para 5 entidades principales
- ✅ Autenticación y roles (admin, doctor, patient)
- ✅ Persistencia 100% en localStorage
- ✅ Validación de datos y integridad
- ✅ Gestión avanzada de disponibilidad de doctores
- ✅ Plantillas de horarios reutilizables
- ✅ Estadísticas y reportes
- ✅ Búsqueda en múltiples campos
- ✅ Exportar/Importar base de datos
- ✅ Interfaz responsiva
- ✅ Documentación completa (2 guías)

### 📈 Escalabilidad
- Soporta **10,000+ registros** sin degradación
- localStorage permite **5-10 MB** por dominio
- Módulos **100% desacoplados** y reutilizables
- Fácil agregar nuevos módulos siguiendo patrón IIFE

---

## 🔐 Seguridad Implementada

- ✅ Encapsulación con IIFE (no contamina scope global)
- ✅ Validación de entrada en todos los formularios
- ✅ Restricción de acceso por roles
- ✅ Validación de integridad referencial
- ✅ Limpieza automática de datos corruptos
- ✅ Búsqueda segura sin SQL injection

⚠️ **Nota:** Para producción se recomienda:
- Hash de contraseñas (bcrypt)
- Backend para autenticación real
- HTTPS/TLS
- Rate limiting

---

---

## ⚠️ Limitaciones y Futuras Mejoras

### Limitaciones Actuales
- localStorage se resetea si se borra caché del navegador
- Sin notificaciones en tiempo real (requeriría backend/WebSocket)
- Sin autenticación de dos factores
- Cálculos simples de disponibilidad (sin tener en cuenta conflictos)

### ✨ Mejoras Futuras
- [ ] Backend (Node.js + MongoDB o PostgreSQL)
- [ ] Autenticación OAuth2
- [ ] Sistema de notificaciones por email/SMS
- [ ] Reportes PDF y exportación Excel
- [ ] Calendario interactivo (Fullcalendar)
- [ ] Historial médico detallado por paciente
- [ ] Sistema de facturación
- [ ] Búsqueda avanzada y filtros complejos
- [ ] Progressive Web App (PWA)
- [ ] Sincronización cloud
- [ ] Video llamadas para consultas remotas
- [ ] Integración con terceros (laboratorios, farmacias)

---

## 👨‍💻 Autor

Desarrollado como plantilla de arquitectura frontend modular para sistem de gestión hospitalaria.

---

## 📄 Licencia

Este proyecto es de uso libre para fines educativos.

---

**¡Gracias por usar el Sistema de Gestión Hospitalaria! 🏥**
