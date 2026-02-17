# Guía CRUD Completa - Sistema de Gestión Hospitalaria

## 📚 Tabla de Contenidos
1. [Operaciones de Usuarios](#-operaciones-de-usuarios)
2. [Operaciones de Doctores](#-operaciones-de-doctores)
3. [Operaciones de Disponibilidad](#-operaciones-de-disponibilidad)
4. [Operaciones de Pacientes](#-operaciones-de-pacientes)
5. [Operaciones de Citas](#-operaciones-de-citas)
6. [Ejemplos Prácticos](#-ejemplos-prácticos)

---

## 👥 Operaciones de Usuarios

### CREATE - Crear Usuario

```javascript
// Crear un nuevo usuario
const newUser = UsersModule.create({
    name: 'Juan García',
    email: 'juan@example.com',
    password: 'miPassword123',
    cedula: '12345678',
    phone: '3001234567',
    role: 'doctor'  // 'admin' | 'doctor' | 'patient'
});

// Resultado
// {
//     id: '1707567890000',
//     name: 'Juan García',
//     email: 'juan@example.com',
//     cedula: '12345678',
//     phone: '3001234567',
//     role: 'doctor',
//     created: '2026-02-10T10:00:00Z'
// }
```

### READ - Obtener Usuarios

```javascript
// Obtener un usuario por ID
const user = UsersModule.getById('1');

// Obtener todos los usuarios
const allUsers = UsersModule.getAll();

// Obtener usuarios por rol
const doctors = UsersModule.getByRole('doctor');
const patients = UsersModule.getByRole('patient');
const admins = UsersModule.getByRole('admin');

// Obtener doctores
const allDoctors = UsersModule.getDoctors();

// Obtener pacientes
const allPatients = UsersModule.getPatients();

// Buscar usuarios
const results = UsersModule.search('juan');
const results2 = UsersModule.search('juan@example.com');
const results3 = UsersModule.search('12345678');
```

### UPDATE - Actualizar Usuario

```javascript
// Actualizar datos del usuario
const updated = UsersModule.update('1', {
    name: 'Juan Carlos García',
    phone: '3009876543'
});

// Cambiar contraseña
const passwordChanged = UsersModule.changePassword('1', 'newPassword456');
```

### DELETE - Eliminar Usuario

```javascript
// Eliminar un usuario
const deleted = UsersModule.delete('1');
// Devuelve TRUE si se eliminó, FALSE si no existe

// Verificar que se eliminó
const user = UsersModule.getById('1');  // Devuelve undefined
```

---

## 👨‍⚕️ Operaciones de Doctores

### CREATE - Crear Doctor

```javascript
// Primero crear el usuario con rol 'doctor'
const doctorUser = UsersModule.create({
    name: 'Dr. Carlos Rodríguez',
    email: 'carlos.dr@hospital.com',
    password: 'doctorPassword123',
    cedula: '98765432',
    phone: '3009876543',
    role: 'doctor'
});

// Luego crear el perfil del doctor
const doctorProfile = DoctorsModule.create({
    userId: doctorUser.id,
    specialty: 'Cardiología',
    licenseNumber: 'LIC-2024-001',
    phone: '3009876543',
    experience: '10 años',
    available: true
});

// Resultado
// {
//     id: '2',
//     userId: '2',
//     specialty: 'Cardiología',
//     licenseNumber: 'LIC-2024-001',
//     phone: '3009876543',
//     experience: '10 años',
//     available: true,
//     created: '2026-02-10T11:00:00Z'
// }
```

### READ - Obtener Doctores

```javascript
// Obtener doctor por ID
const doctor = DoctorsModule.getById('2');

// Obtener todos los doctores
const allDoctors = DoctorsModule.getAll();

// Obtener doctores por especialidad
const cardiologists = DoctorsModule.getBySpecialty('Cardiología');
const pediatricians = DoctorsModule.getBySpecialty('Pediatría');

// Obtener doctores disponibles
const available = DoctorsModule.getAvailable();

// Obtener especialidades únicas
const specialties = DoctorsModule.getSpecialties();
// ['Cardiología', 'Dermatología', 'Pediatría', ...]
```

### UPDATE - Actualizar Doctor

```javascript
// Actualizar información del doctor
const updated = DoctorsModule.update('2', {
    specialty: 'Cardiología y Electrocardiografía',
    experience: '12 años',
    available: false  // No disponible temporalmente
});
```

### DELETE - Eliminar Doctor

```javascript
// Eliminar un doctor
const deleted = DoctorsModule.delete('2');
// Nota: El usuario asociado sigue existiendo
```

---

## 📅 Operaciones de Disponibilidad

### CREATE - Crear Disponibilidad

```javascript
// Crear disponibilidad para el lunes
const availability = DoctorAvailabilityModule.createAvailability('2', {
    day: 'lunes',
    dayNumber: 1,
    startTime: '08:00',
    endTime: '17:00',
    slotDuration: 30,  // 30 minutos por cita
    maxPatients: 20
});

// Resultado
// {
//     id: 'avail_1707567890000',
//     doctorId: '2',
//     day: 'lunes',
//     dayNumber: 1,
//     startTime: '08:00',
//     endTime: '17:00',
//     slotDuration: 30,
//     maxPatients: 20,
//     isActive: true,
//     created: '2026-02-10T12:00:00Z'
// }
```

### READ - Obtener Disponibilidad

```javascript
// Obtener disponibilidad de un doctor para un día específico
const mondayAvailability = DoctorAvailabilityModule.getDayAvailability('2', 'lunes');

// Obtener toda la disponibilidad de un doctor
const doctorAvailability = DoctorAvailabilityModule.getDoctorAvailability('2');
// [
//     {id: 'avail_1', day: 'lunes', ...},
//     {id: 'avail_2', day: 'miercoles', ...},
//     {id: 'avail_3', day: 'viernes', ...}
// ]

// Obtener slots disponibles para una fecha específica
const availableSlots = DoctorAvailabilityModule.getAvailableSlots('2', '2026-02-16');
// ['08:00', '08:30', '09:00', '09:30', ..., '16:30']

// Verificar si un slot específico está disponible
const isAvailable = DoctorAvailabilityModule.isSlotAvailable('2', '2026-02-16', '10:00');
// true o false

// Obtener calendario del doctor para el mes
const calendar = DoctorAvailabilityModule.getDoctorScheduleCalendar('2', 0);
// {
//     '2026-02-15': {
//         availableSlots: 16,
//         slots: ['08:00', '08:30', ...],
//         dayOfWeek: 'domingo'
//     },
//     '2026-02-16': { ... },
//     ...
// }

// Obtener estadísticas de disponibilidad
const stats = DoctorAvailabilityModule.getAvailabilityStats('2');
// {
//     totalAvailableDays: 3,
//     totalSlots: 48,
//     bookedSlots: 5,
//     availableSlots: 43,
//     occupancyRate: '10.42%'
// }
```

### PLANTILLAS - Aplicar Horarios Estándar

```javascript
// Ver plantillas disponibles
const templates = DoctorAvailabilityModule.getTemplates();
// {
//     standard: {name: 'Horario Estándar', days: [...], ...},
//     extended: {name: 'Horario Extendido', ...},
//     part_time: {name: 'Medio Tiempo', ...}
// }

// Aplicar plantilla estándar (L-V 8:00-17:00)
DoctorAvailabilityModule.applyTemplate('2', 'standard');

// Aplicar plantilla extendida (L-V 6:00-21:00)
DoctorAvailabilityModule.applyTemplate('2', 'extended');

// Aplicar plantilla de medio tiempo (L-M-V 8:00-12:00)
DoctorAvailabilityModule.applyTemplate('2', 'part_time');
```

### UPDATE - Actualizar Disponibilidad

```javascript
// Actualizar horario de un día
const updated = DoctorAvailabilityModule.updateAvailability('avail_1', {
    startTime: '09:00',
    endTime: '18:00',
    maxPatients: 25
});
```

### DELETE - Eliminar Disponibilidad

```javascript
// Desactivar disponibilidad (soft delete)
const deleted = DoctorAvailabilityModule.deleteAvailability('avail_1');
```

---

## 🏥 Operaciones de Pacientes

### CREATE - Crear Paciente

```javascript
// Primero crear el usuario con rol 'patient'
const patientUser = UsersModule.create({
    name: 'María López',
    email: 'maria.lopez@email.com',
    password: 'patientPassword123',
    cedula: '11111111',
    phone: '3005555555',
    role: 'patient'
});

// Luego crear el perfil del paciente
const patientProfile = PatientsModule.create({
    userId: patientUser.id,
    bloodType: 'O+',
    allergies: 'Penicilina',
    medicalHistory: 'Diabetes tipo 2, Hipertensión',
    emergencyContact: 'José López',
    emergencyPhone: '3005555551',
    address: 'Calle 20 #10-15',
    city: 'Bogotá'
});

// Resultado
// {
//     id: '3',
//     userId: '3',
//     bloodType: 'O+',
//     allergies: 'Penicilina',
//     medicalHistory: 'Diabetes tipo 2...',
//     emergencyContact: 'José López',
//     emergencyPhone: '3005555551',
//     address: 'Calle 20 #10-15',
//     city: 'Bogotá',
//     created: '2026-02-10T13:00:00Z'
// }
```

### READ - Obtener Pacientes

```javascript
// Obtener paciente por ID
const patient = PatientsModule.getById('3');

// Obtener todos los pacientes
const allPatients = PatientsModule.getAll();

// Obtener historial médico
const history = PatientsModule.getMedicalHistory('3');
// 'Diabetes tipo 2, Hipertensión'
```

### UPDATE - Actualizar Paciente

```javascript
// Actualizar información médica
const updated = PatientsModule.update('3', {
    allergies: 'Penicilina, Ibuprofeno',
    medicalHistory: 'Diabetes tipo 2, Hipertensión, Asma leve'
});

// Actualizar contacto de emergencia
const contactUpdated = PatientsModule.updateEmergencyContact('3', {
    name: 'Carlos López',
    phone: '3005555552'
});
```

### DELETE - Eliminar Paciente

```javascript
// Eliminar un paciente
const deleted = PatientsModule.delete('3');
```

---

## 📋 Operaciones de Citas

### CREATE - Crear Cita

```javascript
// Crear nueva cita
const appointment = AppointmentsModule.create({
    patientId: '3',
    doctorId: '2',
    date: '2026-02-20',
    time: '10:00',
    reason: 'Revisión cardiológica',
    status: 'pendiente'
});

// Resultado
// {
//     id: 'apt_1707567890000',
//     patientId: '3',
//     doctorId: '2',
//     date: '2026-02-20',
//     time: '10:00',
//     reason: 'Revisión cardiológica',
//     status: 'pendiente',
//     notes: '',
//     created: '2026-02-10T14:00:00Z'
// }
```

### READ - Obtener Citas

```javascript
// Obtener una cita por ID
const apt = AppointmentsModule.getById('apt_1');

// Obtener todas las citas
const allApts = AppointmentsModule.getAll();

// Obtener citas de un paciente
const patientApts = AppointmentsModule.getByPatient('3');

// Obtener citas de un doctor
const doctorApts = AppointmentsModule.getByDoctor('2');

// Obtener citas por fecha
const dateApts = AppointmentsModule.getByDate('2026-02-20');

// Obtener citas por estado
const confirmedApts = AppointmentsModule.getByStatus('confirmada');
const pendingApts = AppointmentsModule.getByStatus('pendiente');
const completedApts = AppointmentsModule.getByStatus('completada');

// Obtener citas de un doctor en una fecha específica
const doctorDateApts = AppointmentsModule.getByDoctorAndDate('2', '2026-02-20');

// Obtener citas en un rango de fechas
const rangeApts = AppointmentsModule.getByDateRange('2026-02-01', '2026-02-28');

// Obtener citas atrasadas
const overdueApts = AppointmentsModule.getOverdueAppointments();

// Buscar citas
const searchResults = AppointmentsModule.search('maría');
const searchResults2 = AppointmentsModule.search('cardiología');

// Obtener historial del paciente
const history = AppointmentsModule.getPatientHistory('3');

// Obtener citas completadas de un doctor
const completedByDoctor = AppointmentsModule.getDoctorCompleted('2');
```

### UPDATE - Actualizar Cita

```javascript
// Actualizar cita general
const updated = AppointmentsModule.update('apt_1', {
    time: '11:00',
    reason: 'Revisión cardiológica general'
});

// Confirmar cita
const confirmed = AppointmentsModule.confirm('apt_1');
// Status cambia a 'confirmada'

// Completar cita
const completed = AppointmentsModule.complete('apt_1');
// Status cambia a 'completada'

// Cancelar cita
const cancelled = AppointmentsModule.cancel('apt_1');
// Status cambia a 'cancelada'

// Agregar notas
const noted = AppointmentsModule.addNotes('apt_1', 'Seguimiento en 2 semanas');

// Calificar cita (solo si completada)
const rated = AppointmentsModule.rateAppointment('apt_1', 5, 'Excelente atención del doctor');
```

### VERIFICACIÓN - Comprobar Disponibilidad

```javascript
// Verificar si doctor tiene disponibilidad
const isAvailable = AppointmentsModule.isDoctorAvailable('2', '2026-02-20', '10:00');
// true o false

// O usar el módulo de disponibilidad
const hasSlot = DoctorAvailabilityModule.isSlotAvailable('2', '2026-02-20', '10:00');
// true o false
```

### DELETE - Eliminar Cita

```javascript
// Eliminar una cita
const deleted = AppointmentsModule.delete('apt_1');
```

---

## 🎯 Ejemplos Prácticos

### Flujo 1: Registrar Nuevo Paciente

```javascript
// 1. Crear usuario del paciente
const user = UsersModule.create({
    name: 'Ana García',
    email: 'ana@email.com',
    password: 'password123',
    cedula: '22222222',
    phone: '3006666666',
    role: 'patient'
});

// 2. Crear perfil médico
const patient = PatientsModule.create({
    userId: user.id,
    bloodType: 'A+',
    allergies: 'Ninguna',
    medicalHistory: 'Sin antecedentes',
    emergencyContact: 'Pedro García',
    emergencyPhone: '3006666661',
    address: 'Calle 30 #5-10',
    city: 'Medellín'
});

// 3. Preparar perfil completo
const patientProfile = {
    user: user,
    patient: patient
};

console.log('Paciente registrado:', patientProfile);
```

### Flujo 2: Agendar una Cita

```javascript
// 1. Obtener doctor disponible
const doctors = DoctorsModule.getBySpecialty('Cardiología');
const doctor = doctors.find(d => d.available);

// 2. Obtener slots disponibles
const availableSlots = DoctorAvailabilityModule.getAvailableSlots(
    doctor.id, 
    '2026-02-20'
);

console.log('Slots disponibles:', availableSlots);
// ['08:00', '08:30', '09:00', ...]

// 3. Verificar slot específico
const isAvailable = DoctorAvailabilityModule.isSlotAvailable(
    doctor.id,
    '2026-02-20',
    '10:00'
);

if (isAvailable) {
    // 4. Crear cita
    const appointment = AppointmentsModule.create({
        patientId: '3',
        doctorId: doctor.id,
        date: '2026-02-20',
        time: '10:00',
        reason: 'Consulta inicial'
    });

    // 5. Confirmar cita
    AppointmentsModule.confirm(appointment.id);

    console.log('Cita agendada:', appointment);
}
```

### Flujo 3: Mostrar Disponibilidad de Doctor

```javascript
// Obtener calendario completo del doctor
const calendar = DoctorAvailabilityModule.getDoctorScheduleCalendar('2', 0);

// Mostrar datos
Object.entries(calendar).forEach(([date, info]) => {
    if (info.availableSlots > 0) {
        console.log(`${date} (${info.dayOfWeek}): ${info.availableSlots} slots`);
        console.log(`Horarios: ${info.slots.join(', ')}`);
    }
});
```

### Flujo 4: Completar Cita y Dejar Calificación

```javascript
// 1. Obtener cita
const apt = AppointmentsModule.getById('apt_1');

// 2. Agregar diagnóstico y notas
AppointmentsModule.addNotes('apt_1', 'Paciente presenta arritmia cardíaca leve. Prescrito bisoprolol.');

// 3. Marcar como completada
AppointmentsModule.complete('apt_1');

// 4. Agregar calificación
AppointmentsModule.rateAppointment(
    'apt_1',
    5,
    'Excelente profesional, explicó bien el diagnóstico'
);
```

### Flujo 5: Respaldar y Restaurar BD

```javascript
// Respaldar base de datos
const backup = DatabaseInit.exportDatabase();
const backupJSON = JSON.stringify(backup);
localStorage.setItem('backup_' + Date.now(), backupJSON);

// Restaurar desde backup
const backupData = JSON.parse(localStorage.getItem('backup_1707567890000'));
DatabaseInit.importDatabase(backupData);

// Ver estadísticas
const stats = DatabaseInit.getStatistics();
console.log('Estadísticas de BD:', stats);
```

### Flujo 6: Validar Integridad de BD

```javascript
// Validar toda la base de datos
const check = DatabaseInit.validateIntegrity();

if (!check.isValid) {
    console.warn('Problemas encontrados:', check.issues);
    
    // Reparar automáticamente
    const repair = DatabaseInit.repairReferences();
    console.log('Reparación completada:', repair);
}
```

---

## 🔗 Flujo Completo de Sistema

```
USUARIO NO AUTENTICADO
    ↓
LOGIN
    ├─ UsersModule.search(email)
    ├─ AuthModule.login(email, password)
    └─ StorageManager.set('currentUser', user)
    ↓
USUARIO AUTENTICADO
    ├─── PACIENTE
    │    ├─ Agendar cita
    │    │  ├─ DoctorsModule.getAvailable()
    │    │  ├─ DoctorAvailabilityModule.getAvailableSlots()
    │    │  ├─ AppointmentsModule.create()
    │    │  └─ AppointmentsModule.confirm()
    │    ├─ Ver citas
    │    │  └─ AppointmentsModule.getByPatient()
    │    └─ Calificar cita
    │       └─ AppointmentsModule.rateAppointment()
    │
    ├─── DOCTOR
    │    ├─ Ver citas
    │    │  └─ AppointmentsModule.getByDoctor()
    │    ├─ Confirmar/Completar citas
    │    │  ├─ AppointmentsModule.confirm()
    │    │  └─ AppointmentsModule.complete()
    │    └─ Ver horarios
    │       └─ DoctorAvailabilityModule.getDoctorAvailability()
    │
    └─── ADMIN
         ├─ Gestionar usuarios
         │  ├─ UsersModule.create()
         │  ├─ UsersModule.update()
         │  └─ UsersModule.delete()
         ├─ Gestionar doctores
         │  ├─ DoctorsModule.create()
         │  └─ DoctorsModule.update()
         ├─ Ver estadísticas
         │  └─ DashboardModule.getGeneralStats()
         └─ Respaldar BD
            └─ DatabaseInit.exportDatabase()
```

---

**Última actualización:** 2026-02-10
