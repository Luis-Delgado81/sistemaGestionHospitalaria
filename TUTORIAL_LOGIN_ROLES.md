# Tutoriales Paso a Paso: Login y Protección de Vistas

## 📁 Estructura de Archivos Relevantes

```
src/js/
├── app.js                    ◄── Orquestador principal (970 líneas)
├── modules/
│   └── auth.js              ◄── Módulo de autenticación
├── utils/
│   ├── validators.js        ◄── Validaciones de entrada
│   ├── storage.js           ◄── Gestión de localStorage
│   └── dom-helpers.js       ◄── Manipulación del DOM
└── config.js                ◄── Configuración global

index.html                    ◄── Incluye Bootstrap 5 CDN
src/css/main.css             ◄── Estilos personalizados
```

---

## 🎓 Tutorial 1: Implementar un Login Personalizado

### Paso 1: Crear el HTML con Bootstrap

```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hospital System</title>
    
    <!-- ✅ Bootstrap 5 (ESENCIAL) -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.11.0/font/bootstrap-icons.min.css" rel="stylesheet">
    
    <link rel="stylesheet" href="src/css/main.css">
</head>
<body>
    <div id="app"></div>
    
    <!-- Scripts en orden de dependencia -->
    <script src="src/js/config.js"></script>
    <script src="src/js/utils/storage.js"></script>
    <script src="src/js/utils/validators.js"></script>
    <script src="src/js/modules/auth.js"></script>
    <script src="src/js/app.js"></script>
    
    <!-- ✅ Bootstrap JS (necesario para modales, alertas, etc) -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/js/bootstrap.bundle.min.js"></script>
</body>
</html>
```

### Paso 2: Crear la Vista de Login

```javascript
// app.js
const App = (() => {
    const appContainer = DOMHelpers.byId('app');

    /**
     * Renderizar la interfaz de login
     */
    const loadLoginView = () => {
        // Contenedor principal centrado
        appContainer.innerHTML = `
            <div class="min-vh-100 d-flex align-items-center justify-content-center 
                        bg-gradient-primary p-4">
                        
                <!-- Tarjeta principal (max 450px) -->
                <div class="card shadow-lg border-0" style="max-width: 450px; width: 100%;">
                    <div class="card-body p-5">
                    
                        <!-- 1️⃣ ICONO Y TÍTULO -->
                        <div class="text-center mb-4">
                            <div class="display-4 text-primary mb-2">
                                <i class="bi bi-hospital"></i>
                            </div>
                            <h1 class="h3 fw-bold text-dark">Hospital System</h1>
                            <p class="text-muted">Sistema de Gestión Hospitalaria</p>
                        </div>

                        <!-- 2️⃣ FORMULARIO CON VALIDACIÓN -->
                        <form id="loginForm" class="needs-validation" novalidate>
                        
                            <!-- ALERTA (oculta inicialmente) -->
                            <div id="loginAlert" 
                                 class="alert alert-danger alert-dismissible fade d-none" 
                                 role="alert">
                                <i class="bi bi-exclamation-circle-fill"></i>
                                <span id="alertMessage"></span>
                                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                            </div>

                            <!-- EMAIL INPUT -->
                            <div class="mb-3">
                                <label for="email" class="form-label fw-semibold">Email</label>
                                <div class="input-group">
                                    <span class="input-group-text bg-light border-end-0">
                                        <i class="bi bi-envelope text-primary"></i>
                                    </span>
                                    <input 
                                        type="email" 
                                        class="form-control border-start-0" 
                                        id="email" 
                                        name="email" 
                                        required 
                                        placeholder="usuario@hospital.com"
                                    >
                                    <div class="invalid-feedback d-block text-danger" 
                                         id="emailError"></div>
                                </div>
                            </div>

                            <!-- PASSWORD INPUT -->
                            <div class="mb-4">
                                <label for="password" class="form-label fw-semibold">Contraseña</label>
                                <div class="input-group">
                                    <span class="input-group-text bg-light border-end-0">
                                        <i class="bi bi-lock text-primary"></i>
                                    </span>
                                    <input 
                                        type="password" 
                                        class="form-control border-start-0" 
                                        id="password" 
                                        name="password" 
                                        required 
                                        placeholder="Contraseña"
                                    >
                                    <div class="invalid-feedback d-block text-danger" 
                                         id="passwordError"></div>
                                </div>
                                <small class="text-muted d-block mt-1">Mínimo 6 caracteres</small>
                            </div>

                            <!-- SUBMIT BUTTON -->
                            <button type="submit" class="btn btn-primary btn-lg w-100 fw-bold mb-3">
                                <i class="bi bi-box-arrow-in-right"></i> Iniciar Sesión
                            </button>
                        </form>

                        <!-- SEPARADOR -->
                        <hr class="my-4">

                        <!-- 3️⃣ USUARIOS DE PRUEBA (Badges) -->
                        <div class="bg-light p-4 rounded-3 border">
                            <h6 class="fw-bold text-dark mb-3">
                                <i class="bi bi-info-circle text-info"></i> Usuarios de Prueba
                            </h6>
                            <div class="row g-2">
                                <div class="col-12">
                                    <span class="badge bg-warning text-dark p-2 w-100 text-start">
                                        <strong>Admin:</strong> admin@hospital.com / admin123
                                    </span>
                                </div>
                                <div class="col-12">
                                    <span class="badge bg-info text-dark p-2 w-100 text-start">
                                        <strong>Doctor:</strong> juan@hospital.com / doctor123
                                    </span>
                                </div>
                                <div class="col-12">
                                    <span class="badge bg-success text-white p-2 w-100 text-start">
                                        <strong>Paciente:</strong> carlos@email.com / paciente123
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // 4️⃣ AGREGAR EVENT LISTENER AL FORMULARIO
        DOMHelpers.on(
            DOMHelpers.query('#loginForm'),
            'submit',
            handleLogin
        );
    };

    return {
        init: () => {
            if (AuthModule.isAuthenticated()) {
                const user = AuthModule.getCurrentUser();
                loadViewForRole(user.role);
            } else {
                loadLoginView();
            }
        }
    };
})();

// Iniciar cuando DOM esté listo
document.addEventListener('DOMContentLoaded', App.init);
```

### Paso 3: Manejar el Submit con Validaciones

```javascript
// En app.js - Función handleLogin
const handleLogin = (e) => {
    e.preventDefault();

    // 📝 PASO 1: Obtener valores del formulario
    const email = DOMHelpers.query('#email').value.trim();
    const password = DOMHelpers.query('#password').value;
    
    // Referencias a elementos del DOM
    const emailInput = DOMHelpers.query('#email');
    const passwordInput = DOMHelpers.query('#password');
    const alertDiv = DOMHelpers.byId('loginAlert');
    const emailError = DOMHelpers.byId('emailError');
    const passwordError = DOMHelpers.byId('passwordError');

    // 📝 PASO 2: Limpiar errores previos
    DOMHelpers.addClass(alertDiv, 'd-none');           // Ocultar alerta
    DOMHelpers.removeClass(emailInput, 'is-invalid');  // Quitar borde rojo
    DOMHelpers.removeClass(passwordInput, 'is-invalid');
    emailError.textContent = '';
    passwordError.textContent = '';

    // ✅ PASO 3: Validar email (lado cliente)
    if (!email) {
        DOMHelpers.addClass(emailInput, 'is-invalid');
        emailError.textContent = 'El email es requerido';
        return;
    }

    if (!Validators.email(email)) {
        DOMHelpers.addClass(emailInput, 'is-invalid');
        emailError.textContent = 'Email inválido. Use formato usuario@dominio.com';
        return;
    }

    // ✅ PASO 4: Validar contraseña (lado cliente)
    if (!password) {
        DOMHelpers.addClass(passwordInput, 'is-invalid');
        passwordError.textContent = 'La contraseña es requerida';
        return;
    }

    if (!Validators.password(password)) {
        DOMHelpers.addClass(passwordInput, 'is-invalid');
        passwordError.textContent = 'La contraseña debe tener mínimo 6 caracteres';
        return;
    }

    // 📝 PASO 5: Intentar autenticar (lado servidor)
    const user = AuthModule.login(email, password);

    if (user) {
        // ✅ LOGIN EXITOSO
        console.log('✅ Login exitoso para:', user.email);
        console.log('📋 Rol:', user.role);

        // Mostrar alerta de éxito
        const successAlert = document.createElement('div');
        successAlert.className = 'alert alert-success alert-dismissible fade show';
        successAlert.innerHTML = `
            <i class="bi bi-check-circle-fill"></i> 
            <strong>¡Bienvenido!</strong> Redirigiendo a su dashboard...
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        alertDiv.parentElement.insertBefore(successAlert, alertDiv);

        // Esperar 1.5 segundos para que se vea la alerta
        setTimeout(() => {
            loadViewForRole(user.role);  // 🔀 CAMBIAR A VISTA DEL ROL
        }, 1500);

    } else {
        // ❌ LOGIN FALLIDO
        console.log('❌ Login fallido para:', email);

        // Mostrar alerta de error
        DOMHelpers.removeClass(alertDiv, 'd-none');  // Mostrar alerta
        DOMHelpers.byId('alertMessage').innerHTML = 
            '<strong>Credenciales inválidas.</strong> Verifique email y contraseña.';

        // Marcar ambos campos como inválidos
        DOMHelpers.addClass(emailInput, 'is-invalid');
        DOMHelpers.addClass(passwordInput, 'is-invalid');

        // Limpiar campo de contraseña por seguridad
        passwordInput.value = '';
    }
};
```

---

## 🎓 Tutorial 2: Implementar Protección de Vistas por Rol

### Paso 1: Entender el Flujo de Renderizado

```javascript
/**
 * FLUJO PRINCIPAL DE RENDERIZADO
 * 
 * app.init()
 *     ↓
 * ¿Usuario autenticado?
 *     ├─ SÍ → loadViewForRole(role)
 *     │        ├─ role == 'admin' → loadAdminView()
 *     │        ├─ role == 'doctor' → loadDoctorView()
 *     │        └─ role == 'patient' → loadPatientView()
 *     │
 *     └─ NO → loadLoginView()
 */

const app = (() => {
    const init = () => {
        // Verificar si hay sesión activa
        if (AuthModule.isAuthenticated()) {
            // Usuario ya está logueado
            const user = AuthModule.getCurrentUser();
            console.log('👤 Usuario encontrado:', user.email);
            
            // Renderizar vista según rol
            loadViewForRole(user.role);
        } else {
            // No hay sesión → mostrar login
            console.log('🔐 No hay sesión activa, mostrando login');
            loadLoginView();
        }
    };

    return { init };
})();
```

### Paso 2: Crear Vista de Admin

```javascript
// Solo los usuarios con role: 'admin' ven esta vista
const loadAdminView = (content) => {
    content.innerHTML = `
        <div class="container-fluid py-4">
            <div class="row">
                <!-- SIDEBAR CON OPCIONES SOLO PARA ADMIN -->
                <div class="col-lg-2 mb-4">
                    <div class="list-group sticky-lg-top">
                        <a href="#" class="list-group-item list-group-item-action active nav-btn-admin" 
                           data-view="dashboard">
                            <i class="bi bi-speedometer2"></i> Dashboard
                        </a>
                        <a href="#" class="list-group-item list-group-item-action nav-btn-admin" 
                           data-view="users">
                            <i class="bi bi-people"></i> Usuarios (SOLO ADMIN)
                        </a>
                        <a href="#" class="list-group-item list-group-item-action nav-btn-admin" 
                           data-view="doctors">
                            <i class="bi bi-hospital"></i> Doctores (SOLO ADMIN)
                        </a>
                        <a href="#" class="list-group-item list-group-item-action nav-btn-admin" 
                           data-view="patients">
                            <i class="bi bi-heart-pulse"></i> Pacientes
                        </a>
                        <a href="#" class="list-group-item list-group-item-action nav-btn-admin" 
                           data-view="appointments">
                            <i class="bi bi-calendar2-check"></i> Citas
                        </a>
                    </div>
                </div>

                <!-- CONTENIDO DINÁMICO -->
                <div class="col-lg-10">
                    <div id="adminContent"></div>
                </div>
            </div>
        </div>
    `;

    // Mostrar dashboard por defecto
    showAdminDashboard(DOMHelpers.byId('adminContent'));

    // 🔒 PROTECCIÓN: Solo admin puede navegar
    DOMHelpers.queryAll('.nav-btn-admin').forEach(btn => {
        DOMHelpers.on(btn, 'click', (e) => {
            e.preventDefault();

            // Verificar que sigue siendo admin (verificación de seguridad)
            if (!AuthModule.hasRole('admin')) {
                console.warn('⚠️ Intento no autorizado de acceso admin');
                logOut();  // Logout de seguridad
                return;
            }

            // Cambiar vista
            DOMHelpers.queryAll('.nav-btn-admin').forEach(b => {
                DOMHelpers.removeClass(b, 'active');
            });
            DOMHelpers.addClass(btn, 'active');

            const view = DOMHelpers.getAttr(btn, 'data-view');
            const adminContent = DOMHelpers.byId('adminContent');

            switch (view) {
                case 'dashboard':
                    showAdminDashboard(adminContent);
                    break;
                case 'users':
                    showUsersManagement(adminContent);  // ← Solo admin
                    break;
                case 'doctors':
                    showDoctorsManagement(adminContent);  // ← Solo admin
                    break;
                case 'patients':
                    showPatientsManagement(adminContent);
                    break;
                case 'appointments':
                    showAppointmentsManagement(adminContent);
                    break;
            }
        });
    });
};
```

### Paso 3: Crear Vista de Doctor

```javascript
// Solo los usuarios con role: 'doctor' ven esta vista
const loadDoctorView = (content) => {
    content.innerHTML = `
        <div class="container-fluid py-4">
            <div class="row">
                <!-- SIDEBAR CON OPCIONES SOLO PARA DOCTOR -->
                <div class="col-lg-2 mb-4">
                    <div class="list-group sticky-lg-top">
                        <a href="#" class="list-group-item list-group-item-action active nav-btn-doctor" 
                           data-view="my-appointments">
                            <i class="bi bi-calendar-check"></i> Mis Citas
                        </a>
                        <a href="#" class="list-group-item list-group-item-action nav-btn-doctor" 
                           data-view="patients">
                            <i class="bi bi-people"></i> Mis Pacientes
                        </a>
                        <a href="#" class="list-group-item list-group-item-action nav-btn-doctor" 
                           data-view="profile">
                            <i class="bi bi-person"></i> Mi Perfil
                        </a>
                        <!-- IMPORTANTE: Doctor NO ve gestión de usuarios -->
                    </div>
                </div>

                <!-- CONTENIDO DINÁMICO -->
                <div class="col-lg-10">
                    <div id="doctorContent"></div>
                </div>
            </div>
        </div>
    `;

    // Mostrar citas por defecto
    showDoctorAppointments(DOMHelpers.byId('doctorContent'));

    // 🔒 PROTECCIÓN: Solo doctor puede navegar por sus opciones
    DOMHelpers.queryAll('.nav-btn-doctor').forEach(btn => {
        DOMHelpers.on(btn, 'click', (e) => {
            e.preventDefault();

            // Verificar que sigue siendo doctor
            if (!AuthModule.hasRole('doctor')) {
                console.warn('⚠️ Intento no autorizado de acceso doctor');
                logOut();
                return;
            }

            const view = DOMHelpers.getAttr(btn, 'data-view');
            const doctorContent = DOMHelpers.byId('doctorContent');

            switch (view) {
                case 'my-appointments':
                    showDoctorAppointments(doctorContent);
                    break;
                case 'patients':
                    showDoctorPatients(doctorContent);
                    break;
                case 'profile':
                    showDoctorProfile(doctorContent);
                    break;
            }
        });
    });
};
```

### Paso 4: Crear Vista de Paciente

```javascript
// Solo los usuarios con role: 'patient' ven esta vista
const loadPatientView = (content) => {
    content.innerHTML = `
        <div class="container-fluid py-4">
            <div class="row">
                <!-- SIDEBAR CON OPCIONES SOLO PARA PACIENTE -->
                <div class="col-lg-2 mb-4">
                    <div class="list-group sticky-lg-top">
                        <a href="#" class="list-group-item list-group-item-action active nav-btn-patient" 
                           data-view="appointments">
                            <i class="bi bi-calendar-check"></i> Mis Citas
                        </a>
                        <a href="#" class="list-group-item list-group-item-action nav-btn-patient" 
                           data-view="medical-info">
                            <i class="bi bi-file-medical"></i> Información Médica
                        </a>
                        <a href="#" class="list-group-item list-group-item-action nav-btn-patient" 
                           data-view="profile">
                            <i class="bi bi-person"></i> Mi Perfil
                        </a>
                        <!-- IMPORTANTE: Paciente NO ve gestión de dados -->
                    </div>
                </div>

                <!-- CONTENIDO DINÁMICO -->
                <div class="col-lg-10">
                    <div id="patientContent"></div>
                </div>
            </div>
        </div>
    `;

    // Mostrar mis citas por defecto
    showPatientAppointments(DOMHelpers.byId('patientContent'));

    // 🔒 PROTECCIÓN: Solo paciente puede navegar
    DOMHelpers.queryAll('.nav-btn-patient').forEach(btn => {
        DOMHelpers.on(btn, 'click', (e) => {
            e.preventDefault();

            // Verificar que sigue siendo paciente
            if (!AuthModule.hasRole('patient')) {
                logOut();
                return;
            }

            const view = DOMHelpers.getAttr(btn, 'data-view');
            const patientContent = DOMHelpers.byId('patientContent');

            switch (view) {
                case 'appointments':
                    showPatientAppointments(patientContent);
                    break;
                case 'medical-info':
                    showPatientMedicalInfo(patientContent);
                    break;
                case 'profile':
                    showPatientProfile(patientContent);
                    break;
            }
        });
    });
};
```

---

## 🎓 Tutorial 3: Validaciones Con Bootstrap

### Paso 1: Clases de Validación Bootstrap

```html
<!-- INPUT VÁLIDO - Borde verde -->
<input type="email" class="form-control is-valid" value="user@example.com">
<div class="valid-feedback">
    Email válido ✓
</div>

<!-- INPUT INVÁLIDO - Borde rojo -->
<input type="email" class="form-control is-invalid" value="invalid">
<div class="invalid-feedback d-block">
    Por favor ingrese un email válido
</div>

<!-- INPUT CON ICONO -->
<div class="input-group">
    <span class="input-group-text bg-light border-end-0">
        <i class="bi bi-envelope text-primary"></i>
    </span>
    <input type="email" class="form-control border-start-0">
</div>

<!-- FORM GROUP COMPLETO -->
<div class="mb-3">
    <label class="form-label fw-semibold">Email</label>
    <div class="input-group">
        <span class="input-group-text"><i class="bi bi-envelope"></i></span>
        <input type="email" class="form-control" id="email">
        <div class="invalid-feedback">Email requerido</div>
    </div>
</div>
```

### Paso 2: Alertas y Feedback Visual

```javascript
// ✅ ALERTA VISIBLE - Éxito (Verde)
const showSuccessAlert = (message) => {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success alert-dismissible fade show';
    alert.innerHTML = `
        <i class="bi bi-check-circle-fill"></i> 
        <strong>Éxito:</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.insertBefore(alert, document.body.firstChild);

    // Auto-cerrar después de 3 segundos
    setTimeout(() => {
        alert.remove();
    }, 3000);
};

// ❌ ALERTA VISIBLE - Error (Rojo)
const showErrorAlert = (message) => {
    const alert = document.createElement('div');
    alert.className = 'alert alert-danger alert-dismissible fade show';
    alert.innerHTML = `
        <i class="bi bi-exclamation-circle-fill"></i> 
        <strong>Error:</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.insertBefore(alert, document.body.firstChild);
};

// ⚠️ ALERTA VISIBLE - Advertencia (Amarilla)
const showWarningAlert = (message) => {
    const alert = document.createElement('div');
    alert.className = 'alert alert-warning alert-dismissible fade show';
    alert.innerHTML = `
        <i class="bi bi-exclamation-triangle"></i> 
        <strong>Advertencia:</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.insertBefore(alert, document.body.firstChild);
};
```

### Paso 3: Marcar Campos con Error

```javascript
// ❌ Marcar input como inválido
const markInputAsInvalid = (inputId, errorMessage) => {
    const input = DOMHelpers.query(`#${inputId}`);
    const errorDiv = DOMHelpers.query(`#${inputId}Error`);

    DOMHelpers.addClass(input, 'is-invalid');     // Borde rojo
    errorDiv.textContent = errorMessage;          // Mensaje rojo
    errorDiv.style.display = 'block';            // Asegurar visibilidad
};

// ✅ Marcar input como válido
const markInputAsValid = (inputId) => {
    const input = DOMHelpers.query(`#${inputId}`);
    const errorDiv = DOMHelpers.query(`#${inputId}Error`);

    DOMHelpers.removeClass(input, 'is-invalid');  // Quitar borde rojo
    DOMHelpers.addClass(input, 'is-valid');       // Agregar borde verde
    errorDiv.textContent = '';                     // Limpiar mensaje
    errorDiv.style.display = 'none';              // Ocultar
};

// Uso en función
const validateEmail = (email) => {
    if (!Validators.email(email)) {
        markInputAsInvalid('email', 'Por favor ingrese un email válido');
        return false;
    } else {
        markInputAsValid('email');
        return true;
    }
};
```

---

## 🔍 Debug y Testing

### Ver Estado Actual en Consola

```javascript
// Abierto Devtools (F12) → Console

// Ver usuario actual
AuthModule.getCurrentUser()
// Output: { id: 'doc-001', email: 'juan@hospital.com', role: 'doctor', name: 'Juan García' }

// Ver si está autenticado
AuthModule.isAuthenticated()
// Output: true

// Ver si es doctor
AuthModule.hasRole('doctor')
// Output: true

// Ver si es admin
AuthModule.hasRole('admin')
// Output: false

// Ver todos los usuarios
UsersModule.getAll()
// Output: Array de usuarios

// Ver doctores
DoctorsModule.getAll()
// Output: Array de doctores

// Hacer logout
AuthModule.logout()
// Luego recargar página - vuelve a login
```

### Simular Problemas

```javascript
// ❌ Simular rol inválido
sessionStorage.hospital_currentUser = JSON.stringify({
    id: 'fake',
    role: 'hacker'  // Rol inexistente
});
location.reload();
// Esperado: Logout automático → vuelve a login

// ❌ Forzar logout
sessionStorage.removeItem('hospital_currentUser');
location.reload();
// Esperado: Vuelve a login

// ✅ Cambiar rol (simular escalada de privilegios)
const user = AuthModule.getCurrentUser();
user.role = 'admin';
sessionStorage.setItem('hospital_currentUser', JSON.stringify(user));
location.reload();
// Nota: En producción esto sería un riesgo, se valida en backend
```

---

## 📊 Comparativa de Validaciones

| Tipo | Lado Cliente | Lado Servidor | Bootstrap | Resultado |
|------|------------|--------------|-----------|-----------|
| Email | ✅ Validators | ✅ auth.js | `is-invalid` | Feedback inmediato |
| Contraseña | ✅ Validators | ✅ auth.js | Border rojo | Feedback inmediato |
| Rol | Local | ✅ sessionStorage | Badge color | Protección de vista |
| Datos sensibles | ❌ No | ❌ localStorage | Colores | Solo lectura |

---

## 🚀 Mejoras Futuras

```javascript
// TODO: Implementar
// 1. Two-factor authentication (2FA)
// 2. Refresh token automático
// 3. Password reset email
// 4. Session timeout
// 5. Audit log de accesos
// 6. Encriptación de datos en localStorage
// 7. Rate limiting de login
// 8. HTTPS obligatorio en producción
```

