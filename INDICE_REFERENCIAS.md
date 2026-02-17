# Índice de Referencia Rápida - Sistema de Gestión Hospitalaria

## 📚 Documentos Principales

| Documento | Contenido | Cuándo usar |
|-----------|----------|------------|
| [README.md](README.md) | Descripción general, arquitectura, características | Primera lectura, entender el proyecto |
| [MODELOS_DATOS.md](MODELOS_DATOS.md) | Esquemas JSON, campos, validaciones, relaciones | Diseñar base de datos, entender estructura |
| [GUIA_CRUD.md](GUIA_CRUD.md) | Ejemplos de CREATE, READ, UPDATE, DELETE | Copiar-pegar código, ver patrones |
| [GUIA_VERIFICACION.md](GUIA_VERIFICACION.md) | Tests en consola, pruebas manuales, troubleshooting | Validar que funciona correctamente |
| [RESUMEN_IMPLEMENTACION.md](RESUMEN_IMPLEMENTACION.md) | Qué se implementó, estadísticas, checklist | Ver progreso, características implementadas |

---

## 🎯 Guía de "Qué Lectura Necesito"

### 👨‍💻 "Quiero empezar a usar el sistema"
1. Lee: **README.md** (5 min)
2. Lee: **GUIA_VERIFICACION.md** - "Pruebas en consola" (10 min)
3. Abre: index.html en navegador
4. Login y explora la interfaz

### 📖 "Quiero entender los modelos de datos"
1. Lee: **MODELOS_DATOS.md** sección "Tablas principales" (15 min)
2. Lee: "Relaciones entre tablas" (5 min)
3. Ver diagramas de relaciones

### 💻 "Quiero escribir código CRUD"
1. Lee: **GUIA_CRUD.md** - Tu operación (CREATE, READ, UPDATE o DELETE)
2. Copia el ejemplo
3. Adapta a tus necesidades
4. Prueba en consola del navegador

### 🐛 "Algo no funciona"
1. Ve a: **GUIA_VERIFICACION.md** - "Troubleshooting"
2. Sigue el checklist de ese problema
3. Si persiste, ejecuta: `DatabaseInit.repairReferences()`

### 🏗️ "Quiero agregar nuevo módulo"
1. Lee: **README.md** - "Extensibilidad"
2. Lee: **MODELOS_DATOS.md** - "Operaciones CRUD" para patrón
3. Crea nuevo archivo siguiendo patrón IIFE
4. Agrega `<script>` en index.html

### 📊 "Quiero ver qué se implementó"
1. Lee: **RESUMEN_IMPLEMENTACION.md** - "Características"
2. Lee: "Métodos por módulo" (referencia rápida)
3. Consulta: "Estadísticas del código"

---

## 🔄 Flujo de Lectura Recomendado

```
PRIMER DÍA:
│
├─ Leer README.md (15 min)
├─ Abrir index.html en navegador (5 min)
├─ Hacer login y explorar interfaz (15 min)
├─ Leer GUIA_VERIFICACION.md - Checklist (10 min)
└─ Ejecutar tests en consola (20 min)

SEGUNDO DÍA:
│
├─ Leer MODELOS_DATOS.md (30 min)
├─ Dibujar diagrama de relaciones (15 min)
├─ Revisar validaciones por campo (10 min)
└─ Anotar tus propios modelos (15 min)

TERCER DÍA:
│
├─ Leer GUIA_CRUD.md (60 min)
├─ Hacer 5 ejemplos de cada operación (30 min)
├─ Crear nuevo usuario en consola (10 min)
├─ Agendar cita en consola (10 min)
└─ Exportar e importar BD (10 min)

PRODUCCIÓN:
│
├─ Revisar RESUMEN_IMPLEMENTACION.md (10 min)
├─ Hacer checklist final en GUIA_VERIFICACION.md (15 min)
├─ Conectar a tu backend (depende de ti)
└─ Deployear
```

---

## 🎓 Conceptos Clave a Entender

### 1. Patrón IIFE (Immediately Invoked Function Expression)
```javascript
// Todos los módulos usan este patrón:
const ModuleName = (() => {
    // PRIVADO - no accesible desde fuera
    const privateVar = 'valor';
    const privateFunc = () => {};
    
    // PÚBLICO - se retorna
    return {
        publicMethod: () => { return privateVar; }
    };
})();

// Usar:
ModuleName.publicMethod();  // ✅ Funciona
ModuleName.privateVar;      // ❌ undefined
```

### 2. localStorage con Prefix
```javascript
// Todos los datos usan prefix 'hospital_'
StorageManager.set('users', data);
// → guarda en localStorage['hospital_users']

StorageManager.get('users', []);
// → obtiene de localStorage['hospital_users']
```

### 3. Relaciones entre Tablas
```
Usuario (1) ─── (N) Doctor
Usuario (1) ─── (N) Paciente
Doctor  (1) ─── (N) Disponibilidad
Doctor  (1) ─── (N) Cita
Patient (1) ─── (N) Cita
```

### 4. Validación Automática
```javascript
// Antes de CREATE/UPDATE, valida:
Validators.email(email)        // RFC 5322
Validators.password(pass)      // Min 6 chars
Validators.cedula(cedula)      // 8-10 dígitos
Validators.date(date)          // YYYY-MM-DD
// ... más validadores en utils/validators.js
```

### 5. Integridad Referencial
```javascript
// Si eliminas un Doctor, la BD detecta:
// - Citas huérfanas (sin doctor válido)
// - Disponibilidades huérfanas

// DatabaseInit repara automáticamente:
DatabaseInit.repairReferences();
```

---

## 🔑 Métodos IMPRESCINDIBLES

### Para Autenticación
```javascript
AuthModule.login(email, password)        // Login
AuthModule.logout()                      // Logout
AuthModule.getCurrentUser()              // Usuario actual
AuthModule.isAuthenticated()             // ¿Logueado?
```

### Para CRUD Genérico
```javascript
Module.getAll()                          // Obtener todos
Module.getById(id)                       // Obtener uno
Module.create({...})                     // Crear
Module.update(id, {...})                 // Actualizar
Module.delete(id)                        // Eliminar
```

### Para Disponibilidad
```javascript
DoctorAvailabilityModule.getAvailableSlots(doctorId, date)
DoctorAvailabilityModule.isSlotAvailable(doctorId, date, time)
DoctorAvailabilityModule.applyTemplate(doctorId, 'standard')
```

### Para Integridad
```javascript
DatabaseInit.validateIntegrity()        // ¿Hay problemas?
DatabaseInit.repairReferences()         // Reparar automáticamente
DatabaseInit.exportDatabase()           // Backup
DatabaseInit.importDatabase(backup)     // Restaurar
```

---

## 📋 Listado Completo de Módulos

### Utilidades (Capa Base)
```
✅ StorageManager     - localStorage con prefix
✅ Validators         - Validaciones de campos
✅ DOMHelpers        - Helpers para manipulación DOM
```

### Módulos Core (Lógica)
```
✅ AuthModule                 - Autenticación
✅ UsersModule               - CRUD de usuarios
✅ DoctorsModule             - CRUD de doctores
✅ DoctorAvailabilityModule  - ⭐ Disponibilidad y horarios
✅ PatientsModule            - CRUD de pacientes
✅ AppointmentsModule        - CRUD de citas
✅ DashboardModule           - Reportes y estadísticas
✅ DatabaseInit              - ⭐ Inicialización, validación, integridad
```

### Orquestador
```
✅ App               - Lógica de vistas y eventos
✅ CONFIG            - Configuración global
```

---

## 📞 Métodos por Módulo - Referencia Rápida

### UsersModule
```
getAll()              getDoctors()          search()
getById()             getPatients()         changePassword()
getByRole()           create()              delete()
                      update()
```

### DoctorsModule
```
getAll()              getBySpecialty()      delete()
getById()             getAvailable()        create()
getSpecialties()      update()
```

### DoctorAvailabilityModule
```
getDoctorAvailability()      isSlotAvailable()
getDayAvailability()         applyTemplate()
getAvailableSlots()          getTemplates()
createAvailability()         getAvailabilityStats()
updateAvailability()         getDoctorScheduleCalendar()
deleteAvailability()         getAll()
```

### PatientsModule
```
getAll()              getMedicalHistory()   delete()
getById()             updateEmergencyContact()
create()              update()
```

### AppointmentsModule
```
getAll()              getByDoctor()         addNotes()
getById()             getByDoctorAndDate()  search()
getByPatient()        getByDateRange()      rateAppointment()
getByDate()           getPatientHistory()   create()
getByStatus()         getOverdueApts()      confirm()
isDoctorAvailable()   getDoctorCompleted()  complete()
                      cancel()              update()
                      delete()
```

### DatabaseInit
```
init()                validateIntegrity()   exportDatabase()
repairReferences()    getStatistics()       importDatabase()
cleanupCorruptedData()                      reset()
```

---

## 🚀 Quick Start en 5 Pasos

### Paso 1: Abrir aplicación
```
Abre index.html en navegador
```

### Paso 2: Login
```
Email: admin@hospital.com
Password: admin123
```

### Paso 3: Explorar interfaz
```
Navega por Dashboard, Usuarios, Doctores, Pacientes, Citas
```

### Paso 4: Abrir consola (F12)
```
Abre DevTools en navegador
Tab: Console
```

### Paso 5: Probar en consola
```javascript
// Ver estadísticas
DatabaseInit.getStatistics()

// Obtener usuarios
UsersModule.getAll()

// Crear cita
AppointmentsModule.create({
    patientId: '3',
    doctorId: '2',
    date: '2026-02-20',
    time: '14:00',
    reason: 'Test'
})
```

---

## 🎯 Checklist por Caso de Uso

### Caso: Admin quiere ver estadísticas
```
1. Leer: README.md - "Funcionalidades por Rol"
2. Ver: Archivo MODELOS_DATOS.md
3. Probar: `DashboardModule.getGeneralStats()`
4. Click: Dashboard en interfaz
```

### Caso: Desarrollador quiere agregar entidad
```
1. Leer: MODELOS_DATOS.md - "Operaciones CRUD"
2. Leer: GUIA_CRUD.md - ejemplos completos
3. Crear: nuevo archivo src/js/modules/entity.js
4. Seguir: patrón IIFE
5. Agregar: <script> a index.html
6. Probar: en consola del navegador
```

### Caso: Tester quiere verificar BD
```
1. Leer: GUIA_VERIFICACION.md
2. Ejecutar: `DatabaseInit.validateIntegrity()`
3. Si falla: ejecutar `DatabaseInit.repairReferences()`
4. Confirmar: `DatabaseInit.getStatistics()`
```

### Caso: Usuario final quiere agendar cita
```
1. Login como paciente
2. Click: "+ Nueva Cita"
3. Seleccionar: doctor y fecha
4. Ingresar: motivo
5. Click: "Agendar Cita"
```

---

## 💡 Tips y Trucos

### • Crear usuario rápidamente
```javascript
const user = UsersModule.create({
    name: 'Mi Usuario', email: 'test@test.com',
    password: 'pass123', cedula: '99999999', phone: '3009999999', role: 'doctor'
});
```

### • Ver todos los datos
```javascript
console.table(UsersModule.getAll());
console.table(AppointmentsModule.getAll());
```

### • Buscar rápidamente
```javascript
UsersModule.search('juan');
AppointmentsModule.search('febrero');
```

### • Hacer backup antes de actualizar
```javascript
const backup = DatabaseInit.exportDatabase();
localStorage.setItem('backup_' + Date.now(), JSON.stringify(backup));
```

### • Resetear todo (si se corrompe)
```javascript
DatabaseInit.reset();  // Confirmar en popup
// Los datos de prueba se recrean automáticamente
```

---

## 📖 Referencias de Líneas Clave

| Concepto | Archivo | Línea | Descripción |
|----------|---------|-------|------------|
| IIFE Pattern | auth.js | ~1-10 | Cómo se encapsula módulo |
| Login Flow | auth.js | ~35-50 | Proceso de autenticación |
| CRUD Create | users.js | ~80-100 | Cómo crear registro |
| Validación | validators.js | ~1-30 | Validadores disponibles |
| localStorage | storage.js | ~1-20 | Cómo guardar datos |
| DOM Update | dom-helpers.js | ~40-60 | Manipular elemento |
| Disponibilidad | doctor-availability.js | ~70-90 | Generar slots |
| Integridad | database-init.js | ~120-150 | Validar esquemas |

---

## 🎓 Preguntas Frecuentes

### ¿Dónde insertan los datos si no hay backend?
En localStorage del navegador (`hospital_` prefix)

### ¿Pueden acceder múltiples navegadores a los mismos datos?
No, cada navegador/pestaña tiene su localStorage separado

### ¿Se pierden los datos al cerrar el navegador?
No, localStorage persiste. Se pierden al borrar caché/cookies

### ¿Cómo hago backup?
`DatabaseInit.exportDatabase()` y guarda el JSON

### ¿Cómo agrego validación personalizada?
Agrega método a Validators en `utils/validators.js`

### ¿Cómo conecto un backend real?
Reemplaza `StorageManager` con llamadas a API

---

**Última actualización:** 2026-02-10  
**Versión:** 1.0.0  
**Estado:** ✅ Completo

¡**Eres un arquitecto/a de software!** 🚀
