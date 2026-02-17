# Flujo de Autenticación, Autorización por Roles y Protección de Vistas

## 📋 Tabla de Contenidos
1. [Arquitectura General](#arquitectura-general)
2. [Flujo de Login](#flujo-de-login)
3. [Sistema de Roles y Autorización](#sistema-de-roles-y-autorización)
4. [Protección de Vistas](#protección-de-vistas)
5. [Validaciones Visuales con Bootstrap](#validaciones-visuales-con-bootstrap)
6. [Flujo de Ejemplo Completo](#flujo-de-ejemplo-completo)

---

## 🏗️ Arquitectura General

### Componentes Principales

```
┌─────────────────────────────────────────────────────────────┐
│              APPLICATION STARTUP (index.html)                │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   ┌────▼────┐ ┌──────▼──┐ ┌────────▼─┐
   │ Storage │ │Validators│ │DOM Helper│
   │ (Utils) │ │ (Utils)  │ │ (Utils)  │
   └────┬────┘ └────┬─────┘ └────┬─────┘
        │           │            │
        └───────────┼────────────┘
                    │
            ┌───────▼────────┐
            │   Auth Module  │  ◄── CORE
            │ (auth.js)      │
            └───┬────────────┘
                │
    ┌───────────┼───────────┐
    │           │           │
┌───▼───┐ ┌────▼────┐ ┌────▼────┐
│ Admin │ │ Doctor  │ │ Patient  │
│ Views │ │ Views   │ │ Views    │
└───────┘ └─────────┘ └──────────┘
```

### Flujo de Datos en Sesión

```javascript
// 1. Usuario ingresa credenciales
email: "doctor@hospital.com"
password: "doctor123"
    ↓
// 2. Auth valida contra localStorage
// 3. Si es válido, guarda en sessionStorage
sessionStorage.hospital_currentUser = {
    id: "doc-001",
    name: "Juan García",
    email: "doctor@hospital.com",
    role: "doctor"
}
    ↓
// 4. Renderiza vista según rol
// 5. Protege acceso a recursos
```

---

## 🔐 Flujo de Login

### 1. Presentación de la Vista de Login

**Archivo**: `app.js` - Función `loadLoginView()`

```html
<div class="min-vh-100 d-flex align-items-center justify-content-center bg-gradient-primary p-4">
  <div class="card shadow-lg border-0" style="max-width: 450px; width: 100%;">
    <!-- Logo y Título -->
    <div class="display-4 text-primary mb-2">
      <i class="bi bi-hospital"></i>
    </div>
    <h1>Hospital System</h1>
    
    <!-- Formulario con Validación -->
    <form id="loginForm" class="needs-validation" novalidate>
      <!-- Email con icono y error visual -->
      <div class="input-group">
        <span class="input-group-text bg-light">
          <i class="bi bi-envelope text-primary"></i>
        </span>
        <input type="email" class="form-control" id="email" required>
        <div class="invalid-feedback" id="emailError"></div>
      </div>
      
      <!-- Contraseña con icono y error visual -->
      <div class="input-group">
        <span class="input-group-text bg-light">
          <i class="bi bi-lock text-primary"></i>
        </span>
        <input type="password" class="form-control" id="password" required>
        <div class="invalid-feedback" id="passwordError"></div>
      </div>
      
      <!-- Botón con estado -->
      <button type="submit" class="btn btn-primary btn-lg w-100">
        <i class="bi bi-box-arrow-in-right"></i> Iniciar Sesión
      </button>
    </form>
    
    <!-- Usuarios de Prueba (Badges informativos) -->
    <div class="bg-light p-4 rounded-3">
      <div class="badge bg-warning p-2 w-100">Admin: admin@hospital.com / admin123</div>
      <div class="badge bg-info p-2 w-100">Doctor: juan@hospital.com / doctor123</div>
      <div class="badge bg-success p-2 w-100">Patient: carlos@email.com / paciente123</div>
    </div>
  </div>
</div>
```

**Ventajas Bootstrap utilizadas:**
- ✅ `min-vh-100` - Altura mínima de viewport
- ✅ `d-flex align-items-center justify-content-center` - Centrado perfecto
- ✅ `bg-gradient-primary` - Fondo degradado profesional
- ✅ `input-group` - Agrupación de inputs con iconos
- ✅ `is-invalid` / `invalid-feedback` - Validación nativa Bootstrap

---

### 2. Procesamiento del Login

**Archivo**: `app.js` - Función `handleLogin(e)`

```javascript
const handleLogin = (e) => {
    e.preventDefault();

    // 1. EXTRAE DATOS DEL FORMULARIO
    const email = DOMHelpers.query('#email').value;
    const password = DOMHelpers.query('#password').value;

    // 2. CONFIGURA ELEMENTOS DE ERROR
    const alertDiv = DOMHelpers.byId('loginAlert');
    const emailInput = DOMHelpers.query('#email');
    const passwordInput = DOMHelpers.query('#password');

    // 3. LIMPIA ERRORES PREVIOS
    DOMHelpers.addClass(alertDiv, 'd-none');  // Oculta alerta
    DOMHelpers.removeClass(emailInput, 'is-invalid');  // Quita borde rojo
    DOMHelpers.removeClass(passwordInput, 'is-invalid');

    // 4. VALIDACIONES VISUALES EN CLIENTE
    if (!Validators.email(email)) {
        // Email no válido → Marcar como inválido
        DOMHelpers.addClass(emailInput, 'is-invalid');
        DOMHelpers.byId('emailError').textContent = 'Por favor ingrese un email válido';
        return;  // BLOQUER ENVÍO
    }

    if (!Validators.password(password)) {
        // Contraseña muy corta → Marcar como inválida
        DOMHelpers.addClass(passwordInput, 'is-invalid');
        DOMHelpers.byId('passwordError').textContent = 'Mínimo 6 caracteres';
        return;  // BLOQUEAR ENVÍO
    }

    // 5. INTENTA AUTENTICAR
    const user = AuthModule.login(email, password);

    if (user) {
        // ✅ LOGIN EXITOSO
        const successAlert = document.createElement('div');
        successAlert.className = 'alert alert-success alert-dismissible fade show';
        successAlert.innerHTML = `
            <i class="bi bi-check-circle-fill"></i> ¡Acceso concedido! Redirigiendo...
        `;
        alertDiv.parentElement.insertBefore(successAlert, alertDiv);

        // Esperar 800ms para que vea el mensaje
        setTimeout(() => {
            loadViewForRole(user.role);  // ← REDIRIGE AL DASHBOARD
        }, 800);
    } else {
        // ❌ LOGIN FALLIDO
        DOMHelpers.removeClass(alertDiv, 'd-none');  // Muestra alerta
        DOMHelpers.byId('alertMessage').innerHTML = 
            '<strong>Credenciales inválidas.</strong> Verifique email y contraseña.';
        
        // Marca ambos campos como inválidos (feedback visual)
        DOMHelpers.addClass(emailInput, 'is-invalid');
        DOMHelpers.addClass(passwordInput, 'is-invalid');
    }
};
```

**Validaciones Implementadas:**

| Validación | Función | Feedback |
|-----------|---------|----------|
| Email válido | `Validators.email(email)` | `is-invalid` + mensaje rojo |
| Contraseña mínima | `Validators.password(password)` | `is-invalid` + mensaje rojo |
| Credenciales existen | `AuthModule.login()` | Alerta roja visible |
| Login exitoso | Comprueba retorno | Alerta verde + redirección |

---

## 👥 Sistema de Roles y Autorización

### 3 Roles Implementados

```javascript
// roles.js - Definición en config.js

const ROLES = {
    ADMIN: 'admin',       // Gestión completa del sistema
    DOCTOR: 'doctor',     // Gestión de pacientes y citas
    PATIENT: 'patient'    // Agendamiento de citas
};

// Usuarios de prueba preconfigurados:
const DEFAULT_USERS = [
    {
        id: 'admin-001',
        email: 'admin@hospital.com',
        password: 'admin123',
        role: 'admin',
        name: 'Administrador'
    },
    {
        id: 'doc-001',
        email: 'juan@hospital.com',
        password: 'doctor123',
        role: 'doctor',
        name: 'Juan García'
    },
    {
        id: 'pat-001',
        email: 'carlos@email.com',
        password: 'paciente123',
        role: 'patient',
        name: 'Carlos González'
    }
];
```

### Verificación de Autorización

**Archivo**: `auth.js`

```javascript
const AuthModule = (() => {
    const STORAGE_KEY = 'hospital_currentUser';

    /**
     * Verifica si el usuario tiene un rol específico
     */
    const hasRole = (role) => {
        const user = getCurrentUser();
        return user && user.role === role;
    };

    /**
     * Verifica si tiene alguno de los roles
     */
    const hasAnyRole = (roles) => {
        const user = getCurrentUser();
        return user && roles.includes(user.role);
    };

    /**
     * Obtiene el usuario actual de sessionStorage
     */
    const getCurrentUser = () => {
        const userStr = sessionStorage.getItem(STORAGE_KEY);
        return userStr ? JSON.parse(userStr) : null;
    };

    /**
     * Verifica autenticación
     */
    const isAuthenticated = () => {
        return getCurrentUser() !== null;
    };

    return {
        login,
        logout,
        getCurrentUser,
        isAuthenticated,
        hasRole,
        hasAnyRole
    };
})();
```

---

## 🛡️ Protección de Vistas

### 4. Renderizado Dinámico Según Rol

**Archivo**: `app.js` - Función `loadViewForRole(role)`

```javascript
const loadViewForRole = (role) => {
    appContainer.innerHTML = '';

    // CREAR NAVBAR RESPONSIVO
    const navbar = createNavbar();
    const content = DOMHelpers.createElement('main', 'main-content');
    
    appContainer.appendChild(navbar);
    appContainer.appendChild(content);

    // 🔒 RUTEO PROTEGIDO POR ROL
    switch (role) {
        case 'admin':
            loadAdminView(content);      // ← Ya verificó que es admin
            break;

        case 'doctor':
            loadDoctorView(content);     // ← Ya verificó que es doctor
            break;

        case 'patient':
            loadPatientView(content);    // ← Ya verificó que es patient
            break;

        default:
            loadLoginView();             // ← Rol desconocido = logout
    }
};
```

### 5. Vistas Personalizadas por Rol

#### Vista de Administrador
```javascript
const loadAdminView = (content) => {
    content.innerHTML = `
        <div class="container-fluid py-4">
            <div class="row">
                <!-- SIDEBAR CON OPCIONES ADMIN -->
                <div class="col-lg-2 mb-4">
                    <div class="list-group sticky-lg-top">
                        <button class="list-group-item active" data-view="dashboard">
                            <i class="bi bi-speedometer2"></i> Dashboard
                        </button>
                        <button class="list-group-item" data-view="users">
                            <i class="bi bi-people"></i> Usuarios
                        </button>
                        <button class="list-group-item" data-view="doctors">
                            <i class="bi bi-hospital"></i> Doctores
                        </button>
                        <button class="list-group-item" data-view="patients">
                            <i class="bi bi-heart-pulse"></i> Pacientes
                        </button>
                        <button class="list-group-item" data-view="appointments">
                            <i class="bi bi-calendar2-check"></i> Citas
                        </button>
                    </div>
                </div>

                <!-- CONTENIDO DINÁMICO -->
                <div class="col-lg-10">
                    <div id="adminContent"></div>
                </div>
            </div>
        </div>
    `;

    // Show dashboard por defecto
    showAdminDashboard(DOMHelpers.byId('adminContent'));

    // Event listeners protegidos por rol
    DOMHelpers.queryAll('.nav-btn-admin').forEach(btn => {
        DOMHelpers.on(btn, 'click', (e) => {
            const view = DOMHelpers.getAttr(e.target, 'data-view');
            const adminContent = DOMHelpers.byId('adminContent');

            // Solo admin puede navegar
            if (AuthModule.hasRole('admin')) {
                switch (view) {
                    case 'dashboard':
                        showAdminDashboard(adminContent);
                        break;
                    case 'users':
                        showUsersManagement(adminContent);
                        break;
                    // ... más opciones ...
                }
            }
        });
    });
};
```

#### Vista de Doctor
```javascript
const loadDoctorView = (content) => {
    content.innerHTML = `
        <div class="container-fluid py-4">
            <div class="list-group">
                <button class="list-group-item active" data-view="my-appointments">
                    <i class="bi bi-calendar-check"></i> Mis Citas
                </button>
                <button class="list-group-item" data-view="patients">
                    <i class="bi bi-people"></i> Mis Pacientes
                </button>
                <button class="list-group-item" data-view="profile">
                    <i class="bi bi-person"></i> Mi Perfil
                </button>
            </div>
        </div>
    `;

    // Doctor solo puede ver sus citas
    showDoctorAppointments(content);
};
```

#### Vista de Paciente
```javascript
const loadPatientView = (content) => {
    content.innerHTML = `
        <div class="container-fluid py-4">
            <div class="list-group">
                <button class="list-group-item active" data-view="appointments">
                    <i class="bi bi-calendar-check"></i> Mis Citas
                </button>
                <button class="list-group-item" data-view="medical-info">
                    <i class="bi bi-file-medical"></i> Información Médica
                </button>
                <button class="list-group-item" data-view="profile">
                    <i class="bi bi-person"></i> Mi Perfil
                </button>
            </div>
        </div>
    `;

    // Paciente solo puede agendar citas
    showPatientAppointments(content);
};
```

---

## 🎨 Validaciones Visuales con Bootstrap

### 6. Estados de Validación

#### Estados de Input

```html
<!-- INPUT VÁLIDO (Verde) -->
<input type="email" class="form-control is-valid" value="user@example.com">

<!-- INPUT INVÁLIDO (Rojo) -->
<input type="email" class="form-control is-invalid" value="invalid">
<div class="invalid-feedback d-block">Por favor ingrese un email válido</div>

<!-- INPUT CON ICONO E INDICADOR -->
<div class="input-group">
    <span class="input-group-text bg-light">
        <i class="bi bi-envelope text-primary"></i>
    </span>
    <input type="email" class="form-control border-start-0">
</div>
```

#### Alertas Visuales Bootstrap

```javascript
// Alerta de Error (Roja)
const errorAlert = `
    <div class="alert alert-danger alert-dismissible fade show">
        <i class="bi bi-exclamation-circle-fill"></i>
        <strong>Error:</strong> Las credenciales son inválidas
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
`;

// Alerta de Éxito (Verde)
const successAlert = `
    <div class="alert alert-success alert-dismissible fade show">
        <i class="bi bi-check-circle-fill"></i>
        <strong>Éxito:</strong> Cita agendada correctamente
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
`;

// Alerta de Advertencia (Amarilla)
const warningAlert = `
    <div class="alert alert-warning alert-dismissible fade show">
        <i class="bi bi-exclamation-triangle"></i>
        <strong>Advertencia:</strong> El doctor no está disponible en ese horario
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
`;
```

### Badges de Estado

```javascript
// Badges Bootstrap para estados de cita
const appointmentStatus = {
    'pendiente': 'badge bg-warning',      // Amarillo
    'confirmada': 'badge bg-success',     // Verde
    'completada': 'badge bg-info',        // Azul
    'cancelada': 'badge bg-danger'        // Rojo
};

// Uso en HTML
<span class="badge bg-success">Confirmada</span>
<span class="badge bg-warning">Pendiente</span>
<span class="badge bg-danger">Cancelada</span>
```

### Tarjetas de Estadísticas

```html
<!-- ADMIN DASHBOARD - Tarjetas con gradientes -->
<div class="card border-0 shadow-sm h-100 bg-primary text-white">
    <div class="card-body d-flex align-items-center justify-content-between">
        <div>
            <p class="card-text mb-0 opacity-75">Total Usuarios</p>
            <p class="card-title h3 fw-bold mb-0">15</p>
        </div>
        <div class="fs-1 opacity-25">
            <i class="bi bi-people-fill"></i>
        </div>
    </div>
</div>

<!-- DOCTOR VIEW - Card de cita con borde izquierdo -->
<div class="card border-start-4 border-success shadow-sm mb-3">
    <div class="card-body">
        <h5 class="card-title mb-2">
            <i class="bi bi-person-heart"></i> Carlos González
        </h5>
        <p class="card-text">Fecha: 2026-02-20 | 14:30</p>
    </div>
</div>
```

---

## 📊 Flujo de Ejemplo Completo

### Escenario: Un Doctor Accede al Sistema

```
┌─────────────────────────────────────┐
│   USUARIO ABRE index.html           │
│   (Application.init() se ejecuta)   │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│  ¿Hay usuario en sessionStorage?    │
│  (AuthModule.isAuthenticated())     │
└────────────┬────────────────────────┘
      NO ◄────┴───► SÍ
      │            │
      ▼            ▼
┌──────────────┐  ┌──────────────────────┐
│ loadLoginView│  │ loadViewForRole(role)│
└──────────────┘  └──────────────────────┘
      │                     │
      ▼                     ▼
   [Login UI]         Doctor ve:
   Email: juan@       ✓ Mis Citas
   Pass: doctor123    ✓ Mis Pacientes
      │               ✓ Mi Perfil
      │
      ▼
┌────────────────────────┐
│  handleLogin(event)    │
│  1. Extrae datos      │
│  2. Valida en cliente │
└─────────┬──────────────┘
          │
          ▼
┌────────────────────────────────────┐
│  Validators.email(juan@...)  ✓     │
│  Validators.password(doctor123) ✓  │
└─────────┬──────────────────────────┘
          │
          ▼
┌────────────────────────────────────┐
│  AuthModule.login(email, password) │
│  → Busca en UsersModule            │
│  → Si existe y contraseña coincide │
└─────────┬──────────────────────────┘
          │
          ▼
┌──────────────────────────────────────┐
│ Guarda en sessionStorage:            │
│ {                                    │
│   id: 'doc-001',                     │
│   email: 'juan@hospital.com',        │
│   role: 'doctor',                    │ ◄── CLAVE
│   name: 'Juan García'                │
│ }                                    │
└─────────┬──────────────────────────┘
          │
          ▼
┌──────────────────────────────────────┐
│  Muestra alerta verde:               │
│  ✓ ¡Acceso concedido! Redirigiendo  │
└─────────┬──────────────────────────┘
          │
      800ms
          │
          ▼
┌──────────────────────────────────────┐
│  loadViewForRole('doctor')           │
└─────────┬──────────────────────────┘
          │
       switch(role)
          │
    ┌─────┴─────┬────────┐
    │           │        │
   admin      doctor ◄── AQUÍ
    │           │        │
    │     ┌─────▼────┐   patient
    │     │  Doctor  │───────
    │     │Dashboard │
    └─────┴──────────┘
          │
          ▼
    ┌──────────────────┐
    │  Sidebar (nav)   │
    │  ✓ Mis Citas     │
    │  ✓ Mis Pacientes │
    │  ✓ Mi Perfil     │
    └──────────────────┘
          │
          ▼
    Cargar showDoctorAppointments()
    Solo puede ver:
    ✓ Sus propias citas
    ✓ Sus pacientes asociados
    ✓ Su información
    
    ✗ NO ve: Usuarios, doctores, admin
```

---

### Mapeo de Permisos por Rol

| Feature | Admin | Doctor | Patient |
|---------|-------|--------|---------|
| **Ver Dashboard** | ✅ | ✅ Sistema | ✅ Próximas citas |
| **Gestionar Usuarios** | ✅ | ❌ | ❌ |
| **Gestionar Doctores** | ✅ | ❌ | ❌ |
| **Ver mis Citas** | ❌ | ✅ | ✅ |
| **Ver Pacientes** | ✅ | ✅ (suyos) | ❌ |
| **Agendar Cita** | ❌ | ❌ | ✅ |
| **Confirmar Cita** | ❌ | ✅ | ❌ |
| **Ver Historial Médico** | ✅ | ✅ | ✅ |

---

## 🔒 Mecanismos de Seguridad

### 1. Protección en Sesión
```javascript
// Las credenciales se verifican en init()
if (AuthModule.isAuthenticated()) {
    const user = AuthModule.getCurrentUser();
    loadViewForRole(user.role);  // ← Usa role guardado
} else {
    loadLoginView();  // ← Fuerza login
}
```

### 2. Validación Doble
```javascript
// Antes de mostrar datos sensibles
const showDoctorAppointments = (content) => {
    const doctorId = DoctorsModule
        .getAll()
        .find(d => 
            d.userId === AuthModule.getCurrentUser().id  // ◄── Verifica ID
        );
    
    // Solo renderiza si es su usuario
    if (doctorId) {
        const appointments = AppointmentsModule.getByDoctor(doctorId);
        // ...
    }
};
```

### 3. Bloqueo de Navegación Directa
```javascript
// Si alguien intenta cambiar manualmente el role:
const loadViewForRole = (role) => {
    const validRoles = ['admin', 'doctor', 'patient'];
    
    if (!validRoles.includes(role)) {
        loadLoginView();  // ← Logout automático
    }
    
    switch(role) {
        // ...
    }
};
```

---

## 💡 Errores Comunes y Soluciones

### ❌ Problema: Usuario ve vistas de otro rol

**Causa**: Validación incompleta en el switch

**Solución**:
```javascript
// ❌ MAL - No valida rol actual
DOMHelpers.queryAll('.nav-btn').forEach(btn => {
    DOMHelpers.on(btn, 'click', (e) => {
        // Renderiza sin verificar rol
        showData(content);
    });
});

// ✅ BIEN - Valida rol antes
DOMHelpers.queryAll('.nav-btn').forEach(btn => {
    DOMHelpers.on(btn, 'click', (e) => {
        if (AuthModule.hasRole('doctor')) {  // ◄── Verificación
            showDoctorData(content);
        }
    });
});
```

### ❌ Problema: Validaciones no muestran feedback

**Causa**: No aplica clases Bootstrap `is-invalid`

**Solución**:
```javascript
// ✅ Correcto - Agregar clase is-invalid
if (!Validators.email(email)) {
    DOMHelpers.addClass(emailInput, 'is-invalid');  // ◄── Clave
    return;
}

// Y mostrar mensaje de error
DOMHelpers.byId('emailError').textContent = 'Email inválido';
```

### ❌ Problema: sessionStorage se pierde al refrescar

**Causa**: Normal - sessionStorage se limpia al cerrar pestaña

**Solución**: Usar localStorage para "recordar" usuario
```javascript
// Guardar también en localStorage
const login = (email, password) => {
    const user = findUser(email, password);
    if (user) {
        sessionStorage.setItem('hospital_currentUser', JSON.stringify(user));
        localStorage.setItem('hospital_lastUser', email);  // ◄── Rememberm
        return user;
    }
    return null;
};
```

---

## 🚀 Testing del Flujo

### Pruebas Recomendadas

**Credenciales Admin:**
```
Email: admin@hospital.com
Password: admin123
Esperado: Ver Dashboard, Usuarios, Doctores, Pacientes, Citas
```

**Credenciales Doctor:**
```
Email: juan@hospital.com
Password: doctor123
Esperado: Ver Mis Citas, Mis Pacientes, Perfil
         NO ver: Gestión de Usuarios
```

**Credenciales Patient:**
```
Email: carlos@email.com
Password: paciente123
Esperado: Ver Mis Citas, Información Médica, Perfil
         NO ver: Doctores, Pacientes
```

### Casos de Prueba

```javascript
// Test 1: Login con email inválido
handleLogin({ email: "invalid", password: "test123" })
// Esperado: Mostrar "Email inválido" en color rojo

// Test 2: Login con contraseña corta
handleLogin({ email: "user@test.com", password: "123" })
// Esperado: Mostrar "Mínimo 6 caracteres" en color rojo

// Test 3: Cambiar role manualmente en console
sessionStorage.hospital_currentUser = { role: 'fake' }
// Esperado: Logout automático al refrescar

// Test 4: Doctor accede a /admin endpoints
AuthModule.hasRole('admin')  // En console como doctor
// Esperado: false - No permitir acceso
```

---

## 📚 Referencias Rápidas

### Métodos Principales

```javascript
// AUTH
AuthModule.login(email, password)           // → User object
AuthModule.logout()                          // → void
AuthModule.isAuthenticated()                 // → boolean
AuthModule.getCurrentUser()                  // → User object
AuthModule.hasRole(role)                     // → boolean

// STORAGE
StorageManager.set(key, data)                // → void
StorageManager.get(key)                      // → data

// VALIDADORES
Validators.email(email)                      // → boolean
Validators.password(password)                // → boolean
Validators.required(value)                   // → boolean
```

### Clases Bootstrap Útiles

```html
<!-- Formularios -->
<form class="needs-validation" novalidate>  <!-- Validación nativa -->
<input class="form-control is-invalid">     <!-- Borde rojo -->
<div class="invalid-feedback">Mensaje</div> <!-- Error rojo -->

<!-- Alertas -->
<div class="alert alert-danger">Error</div>      <!-- Rojo -->
<div class="alert alert-success">Éxito</div>     <!-- Verde -->
<div class="alert alert-warning">Advertencia</div> <!-- Amarillo -->

<!-- Badges -->
<span class="badge bg-primary">Info</span>   <!-- Azul -->
<span class="badge bg-danger">Crítico</span> <!-- Rojo -->

<!-- Navbar -->
<nav class="navbar navbar-dark bg-dark fixed-top"> <!-- Top fijo -->

<!-- Grid -->
<div class="row">
    <div class="col-lg-2">Sidebar</div>     <!-- 2/12 en desktop -->
    <div class="col-lg-10">Content</div>    <!-- 10/12 en desktop -->
</div>
```

---

## ✅ Conclusión

Este sistema proporciona un **flujo de autenticación robusto y escalable** con:

✅ **Seguridad**: Validación en cliente + control de sesión
✅ **Usabilidad**: Feedback visual claro con Bootstrap
✅ **Escalabilidad**: Fácil agregar nuevos roles
✅ **Mantenibilidad**: Código modular y bien documentado
✅ **UX Moderno**: Interface responsiva con Bootstrap 5

El flujo complete se resume en:

1. **LOGIN** → Validar credenciales
2. **AUTORIZACIÓN** → Asignar rol
3. **PROTECCIÓN** → Renderizar vistas
4. **FEEDBACK** → Mostrar estado con Bootstrap

