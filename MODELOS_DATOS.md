# Modelos de Datos - Sistema de Gestión Hospitalaria

## 📋 Descripción General

Este documento define la estructura completa de datos del sistema, incluyendo esquemas JSON, relaciones entre tablas y operaciones CRUD.

---

## 🗂️ Tablas Principales

### 1. **USUARIOS** (`hospital_users`)

Almacena toda la información de usuarios del sistema.

**Esquema:**
```javascript
{
    id: string,                    // UUID o timestamp único
    name: string,                  // Nombre completo
    email: string,                 // Email único
    password: string,              // Contraseña (con hash en producción)
    cedula: string,                // Número de cédula/documento (8-10 dígitos)
    phone: string,                 // Teléfono de contacto
    role: string,                  // 'admin' | 'doctor' | 'patient'
    status: string,                // 'activo' | 'inactivo' | 'suspendido'
    lastLogin: ISO8601Date,        // Último acceso
    created: ISO8601Date,          // Fecha de creación
    updated: ISO8601Date           // Fecha de última actualización
}
```

**Ejemplo:**
```javascript
{
    id: '1',
    name: 'Admin Sistema',
    email: 'admin@hospital.com',
    password: 'admin123',
    cedula: '12345678',
    phone: '3001234567',
    role: 'admin',
    status: 'activo',
    lastLogin: '2026-02-10T14:30:00Z',
    created: '2026-01-01T00:00:00Z',
    updated: '2026-02-10T14:30:00Z'
}
```

**Restricciones:**
- Email único
- Cédula entre 8-10 dígitos
- Email válido según RFC 5322
- Contraseña mínimo 6 caracteres
- Status solo: 'activo', 'inactivo', 'suspendido'

**Operaciones CRUD:**
```javascript
// CREATE
const newUser = UsersModule.create({...userData});

// READ
const user = UsersModule.getById(id);
const allUsers = UsersModule.getAll();
const doctors = UsersModule.getByRole('doctor');
const results = UsersModule.search('juan');

// UPDATE
const updated = UsersModule.update(id, {...updates});
const changed = UsersModule.changePassword(id, 'newPassword');

// DELETE
const deleted = UsersModule.delete(id);
```

---

### 2. **DOCTORES** (`hospital_doctors`)

Información profesional de los doctores.

**Esquema:**
```javascript
{
    id: string,                    // UUID único
    userId: string,                // FK a hospital_users (doctor)
    specialty: string,             // Especialidad médica
    licenseNumber: string,         // Número de licencia profesional
    phone: string,                 // Teléfono de contacto
    experience: string,            // Años de experiencia
    biography: string,             // Biografía profesional
    available: boolean,            // ¿Está disponible para citas?
    rating: number,                // Calificación promedio (0-5)
    totalReviews: number,          // Total de reseñas
    created: ISO8601Date,          // Fecha de creación
    updated: ISO8601Date           // Fecha de actualización
}
```

**Ejemplo:**
```javascript
{
    id: '2',
    userId: '2',
    specialty: 'Cardiología',
    licenseNumber: 'LIC001',
    phone: '3001234567',
    experience: '15 años',
    biography: 'Cardiólogo certificado con experiencia...',
    available: true,
    rating: 4.8,
    totalReviews: 45,
    created: '2026-01-01T00:00:00Z',
    updated: '2026-02-10T10:00:00Z'
}
```

**Restricciones:**
- userId debe existir en usuarios
- userId debe ser un usuario con rol 'doctor'
- Specialty en lista de especialidades válidas
- Rating entre 0-5

**Operaciones CRUD:**
```javascript
// CREATE
const doctor = DoctorsModule.create({...doctorData});

// READ
const doctor = DoctorsModule.getById(id);
const allDoctors = DoctorsModule.getAll();
const cardiologists = DoctorsModule.getBySpecialty('Cardiología');
const available = DoctorsModule.getAvailable();
const specialties = DoctorsModule.getSpecialties();

// UPDATE
const updated = DoctorsModule.update(id, {...updates});

// DELETE
const deleted = DoctorsModule.delete(id);
```

---

### 3. **DISPONIBILIDAD DE DOCTORES** (`hospital_doctorAvailability`)

Horarios y disponibilidad de doctores.

**Esquema:**
```javascript
{
    id: string,                    // UUID único
    doctorId: string,              // FK a hospital_doctors
    day: string,                   // 'lunes' | 'martes' | ... | 'domingo'
    dayNumber: number,             // 1-7 (lunes-domingo)
    startTime: string,             // HH:MM (ej: "08:00")
    endTime: string,               // HH:MM (ej: "17:00")
    slotDuration: number,          // Duración de slots en minutos (15, 30, 45, 60)
    maxPatients: number,           // Máximo de pacientes por día
    isActive: boolean,             // ¿Está activo?
    breakTime: Array,              // Array de descansos [{start: "12:00", end: "13:00"}]
    created: ISO8601Date,          // Fecha de creación
    updated: ISO8601Date           // Fecha de actualización
}
```

**Ejemplo:**
```javascript
{
    id: 'avail_1',
    doctorId: '2',
    day: 'lunes',
    dayNumber: 1,
    startTime: '08:00',
    endTime: '17:00',
    slotDuration: 30,
    maxPatients: 20,
    isActive: true,
    breakTime: [
        {start: '12:00', end: '13:00'},
        {start: '14:30', end: '14:45'}
    ],
    created: '2026-01-01T00:00:00Z',
    updated: '2026-02-10T10:00:00Z'
}
```

**Restricciones:**
- doctorId debe existir en doctors
- Day debe ser día válido de semana
- startTime < endTime
- slotDuration en (15, 30, 45, 60)
- maxPatients > 0
- breakTime no debe sobreposarse con slots de citas

**Operaciones CRUD:**
```javascript
// CREATE
const availability = DoctorAvailabilityModule.createAvailability(doctorId, {...availData});

// READ
const avail = DoctorAvailabilityModule.getDayAvailability(doctorId, 'lunes');
const doctorAvail = DoctorAvailabilityModule.getDoctorAvailability(doctorId);
const availableSlots = DoctorAvailabilityModule.getAvailableSlots(doctorId, '2026-02-15');
const calendar = DoctorAvailabilityModule.getDoctorScheduleCalendar(doctorId);

// VERIFICACIÓN
const isAvailable = DoctorAvailabilityModule.isSlotAvailable(doctorId, date, time);

// UPDATE
const updated = DoctorAvailabilityModule.updateAvailability(availId, {...updates});

// DELETE (Soft delete)
const deleted = DoctorAvailabilityModule.deleteAvailability(availId);

// PLANTILLAS
const applied = DoctorAvailabilityModule.applyTemplate(doctorId, 'standard');
const templates = DoctorAvailabilityModule.getTemplates();
```

---

### 4. **PACIENTES** (`hospital_patients`)

Información médica de los pacientes.

**Esquema:**
```javascript
{
    id: string,                    // UUID único
    userId: string,                // FK a hospital_users (patient)
    bloodType: string,             // Tipo de sangre (O+, O-, A+, A-, etc)
    allergies: string,             // Alergias conocidas
    medicalHistory: string,        // Historial médico previo
    currentMedications: Array,     // Medicamentos actuales
    emergencyContact: {
        name: string,              // Nombre del contacto
        phone: string,             // Teléfono
        relationship: string       // Relación (familiar, amigo, etc)
    },
    address: string,               // Dirección
    city: string,                  // Ciudad
    insuranceProvider: string,     // Proveedor de seguro
    insurancePolicyNumber: string, // Número de póliza
    created: ISO8601Date,          // Fecha de creación
    updated: ISO8601Date           // Fecha de actualización
}
```

**Ejemplo:**
```javascript
{
    id: '3',
    userId: '3',
    bloodType: 'O+',
    allergies: 'Penicilina, Ibuprofeno',
    medicalHistory: 'Diabetes tipo 2, Hipertensión',
    currentMedications: [
        {name: 'Metformina', dosage: '500mg', frequency: '2x día'},
        {name: 'Lisinopril', dosage: '10mg', frequency: '1x día'}
    ],
    emergencyContact: {
        name: 'María García',
        phone: '3005555555',
        relationship: 'Madre'
    },
    address: 'Calle 10 #20-30',
    city: 'Bogotá',
    insuranceProvider: 'COOMEVA',
    insurancePolicyNumber: 'POL-123456789',
    created: '2026-01-01T00:00:00Z',
    updated: '2026-02-10T10:00:00Z'
}
```

**Restricciones:**
- userId debe existir en usuarios
- userId debe ser un usuario con rol 'patient'
- bloodType en lista válida
- Contacto de emergencia requerido

**Operaciones CRUD:**
```javascript
// CREATE
const patient = PatientsModule.create({...patientData});

// READ
const patient = PatientsModule.getById(id);
const allPatients = PatientsModule.getAll();
const history = PatientsModule.getMedicalHistory(id);

// UPDATE
const updated = PatientsModule.update(id, {...updates});
const contact = PatientsModule.updateEmergencyContact(id, {...contactData});

// DELETE
const deleted = PatientsModule.delete(id);
```

---

### 5. **CITAS MÉDICAS** (`hospital_appointments`)

Registro de citas entre pacientes y doctores.

**Esquema:**
```javascript
{
    id: string,                    // UUID único
    patientId: string,             // FK a hospital_patients
    doctorId: string,              // FK a hospital_doctors
    date: string,                  // YYYY-MM-DD
    time: string,                  // HH:MM
    duration: number,              // Duración en minutos
    reason: string,                // Motivo de la consulta
    status: string,                // 'pendiente' | 'confirmada' | 'completada' | 'cancelada'
    notes: string,                 // Notas adicionales
    symptoms: Array,               // Array de síntomas reportados
    diagnosis: string,             // Diagnóstico (si completada)
    prescription: string,          // Prescripciones (si completada)
    rating: number,                // Calificación (1-5) si completada
    comment: string,               // Comentario del paciente
    reminderSent: boolean,         // ¿Se envió recordatorio?
    created: ISO8601Date,          // Fecha de creación
    updated: ISO8601Date,          // Fecha de actualización
    completedAt: ISO8601Date       // Fecha de finalización
}
```

**Ejemplo:**
```javascript
{
    id: 'apt_1',
    patientId: '3',
    doctorId: '2',
    date: '2026-02-15',
    time: '10:00',
    duration: 30,
    reason: 'Revisión general',
    status: 'confirmada',
    notes: 'Paciente con palpitaciones',
    symptoms: ['palpitaciones', 'fatiga'],
    diagnosis: null,
    prescription: null,
    rating: null,
    comment: null,
    reminderSent: true,
    created: '2026-02-10T10:00:00Z',
    updated: '2026-02-10T14:00:00Z',
    completedAt: null
}
```

**Restricciones:**
- patientId y doctorId deben existir
- date formato YYYY-MM-DD, no puede ser pasado
- time formato HH:MM válido
- status solo: 'pendiente', 'confirmada', 'completada', 'cancelada'
- Un doctor no puede tener dos citas al mismo tiempo
- rating solo si status === 'completada'
- duration debe corresponder con slotDuration del doctor

**Operaciones CRUD:**
```javascript
// CREATE
const apt = AppointmentsModule.create({...aptData});

// READ
const apt = AppointmentsModule.getById(id);
const allApts = AppointmentsModule.getAll();
const patientApts = AppointmentsModule.getByPatient(patientId);
const doctorApts = AppointmentsModule.getByDoctor(doctorId);
const dateApts = AppointmentsModule.getByDate('2026-02-15');
const statusApts = AppointmentsModule.getByStatus('confirmada');
const doctorDateApts = AppointmentsModule.getByDoctorAndDate(doctorId, '2026-02-15');
const rangeApts = AppointmentsModule.getByDateRange('2026-02-01', '2026-02-28');
const history = AppointmentsModule.getPatientHistory(patientId);
const completed = AppointmentsModule.getDoctorCompleted(doctorId);
const overdue = AppointmentsModule.getOverdueAppointments();

// BÚSQUEDA
const results = AppointmentsModule.search('juan');

// UPDATE
const updated = AppointmentsModule.update(id, {...updates});
const confirmed = AppointmentsModule.confirm(id);
const completed = AppointmentsModule.complete(id);
const cancelled = AppointmentsModule.cancel(id);
const rated = AppointmentsModule.rateAppointment(id, 5, 'Excelente atención');
const noted = AppointmentsModule.addNotes(id, 'Seguimiento en 2 semanas');

// VERIFICACIÓN
const available = AppointmentsModule.isDoctorAvailable(doctorId, date, time);

// DELETE
const deleted = AppointmentsModule.delete(id);
```

---

## 🔄 Relaciones entre Tablas

```
┌──────────────────┐
│     USUARIOS     │
│   (hospital_users)
└────────┬─────────┘
         │ 1
         │
    ┌────┴──────────┬──────────────┐
    │               │              │
    │ 1         1 │              │ 1
    ▼              ▼              ▼
┌──────────┐  ┌──────────┐  ┌──────────┐
│ DOCTORES │  │PACIENTES │  │ADMIN     │
│(doctors) │  │(patients)│  │(usuarios)│
└─────┬────┘  └────┬─────┘  └──────────┘
      │ 1           │ 1
      │             │
      │  ┌──────────┴──────┐
      │  │                 │
      │  │ N               │ N
      │  ▼                 ▼
      │ ┌──────────────────────────┐
      │ │    CITAS MÉDICAS         │
      │ │ (hospital_appointments) │
      │ └──────────────────────────┘
      │
      │ 1
      │
      └──► ┌──────────────────────────┐
           │ DISPONIBILIDAD DOCTORES  │
           │ (hospital_doctorAvailability)
           └──────────────────────────┘
```

**Relaciones:**
- 1 Usuario → N Doctores (relación 1:N)
- 1 Usuario → N Pacientes (relación 1:N)
- 1 Doctor → N Citas (relación 1:N)
- 1 Paciente → N Citas (relación 1:N)
- 1 Doctor → N Disponibilidades (relación 1:N)

---

## 🗄️ Almacenamiento en localStorage

### Prefijo de Almacenamiento
Todos los datos se guardan con prefijo `hospital_`:

```javascript
// Clave almacenada        // Acceso
hospital_users            → StorageManager.get('users', [])
hospital_doctors          → StorageManager.get('doctors', [])
hospital_patients         → StorageManager.get('patients', [])
hospital_appointments     → StorageManager.get('appointments', [])
hospital_doctorAvailability → StorageManager.get('doctorAvailability', [])
hospital_currentUser      → StorageManager.get('currentUser')
hospital_scheduleTemplates → StorageManager.get('scheduleTemplates', {})
```

### Límite de Almacenamiento
- localStorage típicamente permite **5-10 MB** por dominio
- Sistema actual usa aprox. **50-100 KB** con datos de prueba
- Escalable hasta **10,000+ registros** sin problemas

---

## 🔐 Validaciones por Campo

| Campo | Validación | Ejemplo |
|-------|-----------|---------|
| email | RFC 5322 | `user@example.com` |
| cedula | 8-10 dígitos | `12345678` |
| phone | 10+ dígitos | `3001234567` |
| password | Min 6 caracteres | `abc123` |
| date | YYYY-MM-DD | `2026-02-15` |
| time | HH:MM 24hrs | `14:30` |
| role | enum | `admin\|doctor\|patient` |
| status | enum | `activo\|inactivo\|suspendido` |
| bloodType | enum | `O+\|O-\|A+\|...` |
| rating | 0-5 | `4.8` |

---

## 📊 Operaciones de Base de Datos

### Exportar Base de Datos
```javascript
const backup = DatabaseInit.exportDatabase();
// Devuelve objeto JSON con toda la BD
localStorage.setItem('backup_' + Date.now(), JSON.stringify(backup));
```

### Importar Base de Datos
```javascript
const backup = JSON.parse(localStorage.getItem('backup_timestamp'));
DatabaseInit.importDatabase(backup);
```

### Validar Integridad
```javascript
const check = DatabaseInit.validateIntegrity();
if (!check.isValid) {
    console.log(check.issues);
    DatabaseInit.repairReferences();
}
```

### Estadísticas
```javascript
const stats = DatabaseInit.getStatistics();
console.log(`Usuarios: ${stats.users}`);
console.log(`Tamaño: ${stats.totalStorageSize}`);
```

---

## 🎯 Flujos de Datos Comunes

### 1. Registrar Nuevo Paciente
```javascript
// 1. Crear usuario con role 'patient'
const user = UsersModule.create({
    name, email, password, cedula, phone, role: 'patient'
});

// 2. Crear perfil de paciente
const patient = PatientsModule.create({
    userId: user.id,
    bloodType, allergies, emergencyContact, ...
});
```

### 2. Agendar Cita
```javascript
// 1. Verificar disponibilidad del doctor
const available = DoctorAvailabilityModule.isSlotAvailable(doctorId, date, time);

// 2. Crear cita
const apt = AppointmentsModule.create({
    patientId, doctorId, date, time, reason
});

// 3. Confirmar cita
AppointmentsModule.confirm(apt.id);
```

### 3. Completar Cita
```javascript
// 1. Agregar diagnóstico y prescripción
AppointmentsModule.addNotes(aptId, 'Diagnóstico: ...');
AppointmentsModule.update(aptId, {
    diagnosis: '...',
    prescription: '...'
});

// 2. Marcar como completada
AppointmentsModule.complete(aptId);

// 3. Agregar calificación del paciente
AppointmentsModule.rateAppointment(aptId, 5, 'Excelente');
```

---

**Última actualización:** 2026-02-10
