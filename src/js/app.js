/**
 * Main Application - Punto de entrada de la aplicaciÃ³n
 */

const App = (() => {
    const appContainer = DOMHelpers.byId('app');

    /**
     * Inicializar la aplicaciÃ³n
     */
    const init = () => {
        console.log('Inicializando Sistema de Gestión Hospitalaria...');

        // Inicializar mÃ³dulos en orden de dependencia
        DatabaseInit.init();
        AuthModule.init();
        DoctorsModule.init();
        DoctorAvailabilityModule.init();
        PatientsModule.init();
        AppointmentsModule.init();

        // Verificar integridad de la base de datos
        const integrityCheck = DatabaseInit.validateIntegrity();
        if (!integrityCheck.isValid) {
            console.warn('Problemas de integridad en BD:', integrityCheck.issues);
            DatabaseInit.repairReferences();
        }

        // Verificar si hay usuario autenticado
        if (AuthModule.isAuthenticated()) {
            const user = AuthModule.getCurrentUser();
            loadViewForRole(user.role);
        } else {
            loadLoginView();
        }
    };

    /**
     * Cargar vista de login con Bootstrap 5
     */
    const loadLoginView = () => {
        // Limpiar completamente el contenedor
        appContainer.innerHTML = '';
        
        appContainer.innerHTML = `
            <div class="min-vh-100 d-flex align-items-center justify-content-center bg-gradient-primary p-4">
                <div class="card shadow-lg border-0" style="max-width: 450px; width: 100%;">
                    <div class="card-body p-5">
                        <!-- Header -->
                        <div class="text-center mb-4">
                            <div class="display-4 text-primary mb-2">
                                <i class="bi bi-hospital"></i>
                            </div>
                            <h1 class="h3 fw-bold text-dark mb-1">Hospital System</h1>
                            <p class="text-muted mb-4">Sistema de Gestión Hospitalaria</p>
                        </div>

                        <!-- Formulario de Login -->
                        <form id="loginForm" class="needs-validation" novalidate>
                            <!-- Alerta de Error (oculta por defecto) -->
                            <div id="loginAlert" class="alert alert-danger alert-dismissible fade d-none" role="alert">
                                <i class="bi bi-exclamation-circle-fill"></i>
                                <span id="alertMessage"></span>
                                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                            </div>

                            <!-- Email -->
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
                                        autocomplete="email"
                                    >
                                    <div class="invalid-feedback d-block text-danger" id="emailError"></div>
                                </div>
                            </div>

                            <!-- Contraseña -->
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
                                        autocomplete="current-password"
                                    >
                                    <div class="invalid-feedback d-block text-danger" id="passwordError"></div>
                                </div>
                                <small class="text-muted d-block mt-1">Mínimo 6 caracteres</small>
                            </div>

                            <!-- Botón de Submit -->
                            <button type="submit" class="btn btn-primary btn-lg w-100 fw-bold mb-3">
                                <i class="bi bi-box-arrow-in-right"></i> Iniciar Sesión
                            </button>
                        </form>

                        <!-- Divisor -->
                        <hr class="my-4">

                        <!-- Usuarios de Prueba -->
                        <div class="bg-light p-4 rounded-3 border">
                            <h6 class="fw-bold text-dark mb-3">
                                <i class="bi bi-info-circle text-info"></i> Usuarios de Prueba
                            </h6>
                            <div class="row g-2">
                                <div class="col-12">
                                    <div class="badge bg-warning text-dark p-2 w-100 text-start">
                                        <strong>Admin:</strong> admin@hospital.com / admin123
                                    </div>
                                </div>
                                <div class="col-12">
                                    <div class="badge bg-info text-dark p-2 w-100 text-start">
                                        <strong>Doctor:</strong> juan@hospital.com / doctor123
                                    </div>
                                </div>
                                <div class="col-12">
                                    <div class="badge bg-success text-white p-2 w-100 text-start">
                                        <strong>Paciente:</strong> carlos@email.com / paciente123
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        DOMHelpers.on(
            DOMHelpers.query('#loginForm'),
            'submit',
            (e) => handleLogin(e)
        );
    };

    /**
     * Procesar login con validaciones visuales
     */
    const handleLogin = (e) => {
        e.preventDefault();

        const email = DOMHelpers.query('#email').value;
        const password = DOMHelpers.query('#password').value;
        const emailInput = DOMHelpers.query('#email');
        const passwordInput = DOMHelpers.query('#password');
        const alertDiv = DOMHelpers.byId('loginAlert');
        const alertMessage = DOMHelpers.byId('alertMessage');
        const emailError = DOMHelpers.byId('emailError');
        const passwordError = DOMHelpers.byId('passwordError');

        // Limpiar errores previos
        DOMHelpers.addClass(alertDiv, 'd-none');
        DOMHelpers.removeClass(emailInput, 'is-invalid');
        DOMHelpers.removeClass(passwordInput, 'is-invalid');
        emailError.textContent = '';
        passwordError.textContent = '';

        // Validar email
        if (!Validators.email(email)) {
            DOMHelpers.addClass(emailInput, 'is-invalid');
            emailError.textContent = 'Por favor ingrese un email válido';
            return;
        }

        // Validar contraseña
        if (!Validators.password(password)) {
            DOMHelpers.addClass(passwordInput, 'is-invalid');
            passwordError.textContent = 'La contraseña debe tener mínimo 6 caracteres';
            return;
        }

        // Intentar login
        const user = AuthModule.login(email, password);

        if (user) {
            // Login exitoso - mostrar alerta de éxito
            const successAlert = document.createElement('div');
            successAlert.className = 'alert alert-success alert-dismissible fade show';
            successAlert.innerHTML = `
                <i class="bi bi-check-circle-fill"></i> ¡Acceso concedido! Redirigiendo...
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;
            alertDiv.parentElement.insertBefore(successAlert, alertDiv);

            // Redirigir después de 800ms
            setTimeout(() => {
                console.log('Login exitoso como:', user.role);
                loadViewForRole(user.role);
            }, 800);
        } else {
            // Login fallido
            DOMHelpers.removeClass(alertDiv, 'd-none');
            alertMessage.innerHTML = '<strong>Credenciales inválidas.</strong> Verifique email y contraseña.';
            DOMHelpers.addClass(emailInput, 'is-invalid');
            DOMHelpers.addClass(passwordInput, 'is-invalid');
        }
    };

    /**
     * Cargar vista segÃºn el rol del usuario con Bootstrap
     */
    const loadViewForRole = (role) => {
        appContainer.innerHTML = '';

        // Crear estructura Bootstrap con Navbar
        const navbar = DOMHelpers.createElement('nav', 'navbar navbar-expand-lg navbar-dark bg-dark shadow-sm fixed-top');
        const container = DOMHelpers.createElement('div', 'container-fluid');
        const header = DOMHelpers.createElement('main', 'main-content flex-grow-1');

        // Header
        navbar.innerHTML = `
            <div class="container-fluid">
                <a class="navbar-brand fw-bold" href="#/">
                    <i class="bi bi-hospital"></i> Hospital System
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                                <i class="bi bi-person-circle"></i> ${AuthModule.getCurrentUser().name}
                            </a>
                            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                                <li><a class="dropdown-item" href="#" id="settingsBtn" title="Configuración">
                                    <i class="bi bi-gear"></i> Configuración
                                </a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item" href="#" id="logoutBtn" title="Cerrar sesión">
                                    <i class="bi bi-box-arrow-right text-danger"></i> Cerrar Sesión
                                </a></li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
        `;

        // Insertar navbar PRIMERO
        appContainer.appendChild(navbar);
        appContainer.appendChild(header);

        // Agregar padding para navbar fixed
        header.style.marginTop = '70px';

        // Event listeners DESPUES de insertar en el DOM
        const logoutBtn = DOMHelpers.byId('logoutBtn');
        const settingsBtn = DOMHelpers.byId('settingsBtn');
        
        if (logoutBtn) {
            DOMHelpers.on(logoutBtn, 'click', (e) => {
                e.preventDefault();
                logOut();
            });
        }
        
        if (settingsBtn) {
            DOMHelpers.on(settingsBtn, 'click', (e) => {
                e.preventDefault();
                showSettings();
            });
        }

        // Navegar segun rol
        switch (role) {
            case 'admin':
                loadAdminView(header);
                break;
            case 'doctor':
                loadDoctorView(header);
                break;
            case 'patient':
                loadPatientView(header);
                break;
            default:
                loadLoginView();
        }
    };

    /**
     * Logout - Cierra sesion y vuelve a login
     */
    const logOut = () => {
        console.log('Cerrando sesión...');
        AuthModule.logout();
        appContainer.innerHTML = '';  // Limpiar completamente
        loadLoginView();
    };

    /**
     * Mostrar pantalla de configuración
     */
    const showSettings = () => {
        const currentUser = AuthModule.getCurrentUser();
        
        const settingsHtml = `
            <div class="settings-page">
                <div class="container mt-4">
                    <div class="row">
                        <div class="col-md-8">
                            <h2 class="mb-4"><i class="bi bi-gear"></i> Configuración</h2>
                            
                            <!-- Información de Usuario -->
                            <div class="card mb-4">
                                <div class="card-header bg-primary text-white">
                                    <h5 class="mb-0"><i class="bi bi-person"></i> Mi Información</h5>
                                </div>
                                <div class="card-body">
                                    <div class="row mb-3">
                                        <div class="col-md-6">
                                            <p><strong>Nombre:</strong></p>
                                            <p>${currentUser.name}</p>
                                        </div>
                                        <div class="col-md-6">
                                            <p><strong>Email:</strong></p>
                                            <p>${currentUser.email}</p>
                                        </div>
                                    </div>
                                    <div class="row mb-3">
                                        <div class="col-md-6">
                                            <p><strong>CÃ©dula:</strong></p>
                                            <p><code>${currentUser.cedula}</code></p>
                                        </div>
                                        <div class="col-md-6">
                                            <p><strong>Rol:</strong></p>
                                            <p>
                                                <span class="badge ${
                                                    currentUser.role === 'admin' ? 'bg-danger' : 
                                                    currentUser.role === 'doctor' ? 'bg-info' : 
                                                    'bg-success'
                                                }">
                                                    ${currentUser.role.toUpperCase()}
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Cambiar Contraseña -->
                            <div class="card mb-4">
                                <div class="card-header bg-warning text-dark">
                                    <h5 class="mb-0"><i class="bi bi-lock"></i> Seguridad</h5>
                                </div>
                                <div class="card-body">
                                    <form id="changePasswordForm">
                                        <div class="mb-3">
                                            <label for="oldPassword" class="form-label">Contraseña Actual *</label>
                                            <input type="password" id="oldPassword" class="form-control" required>
                                        </div>
                                        <div class="mb-3">
                                            <label for="newPassword" class="form-label">Nueva Contraseña *</label>
                                            <input type="password" id="newPassword" class="form-control" required>
                                        </div>
                                        <div class="mb-3">
                                            <label for="confirmPassword" class="form-label">Confirmar Contraseña *</label>
                                            <input type="password" id="confirmPassword" class="form-control" required>
                                        </div>
                                        <button type="submit" class="btn btn-warning">
                                            <i class="bi bi-check-circle"></i> Cambiar Contraseña
                                        </button>
                                    </form>
                                </div>
                            </div>

                            <!-- Preferencias -->
                            <div class="card mb-4">
                                <div class="card-header bg-info text-white">
                                    <h5 class="mb-0"><i class="bi bi-sliders"></i> Preferencias</h5>
                                </div>
                                <div class="card-body">
                                    <div class="form-check form-switch mb-3">
                                        <input class="form-check-input" type="checkbox" id="notificationsCheck" checked>
                                        <label class="form-check-label" for="notificationsCheck">
                                            Recibir notificaciones del sistema
                                        </label>
                                    </div>
                                    <div class="form-check form-switch mb-3">
                                        <input class="form-check-input" type="checkbox" id="emailCheck" checked>
                                        <label class="form-check-label" for="emailCheck">
                                            Recibir alertas por email
                                        </label>
                                    </div>
                                    <button type="button" class="btn btn-info" id="savePrefBtn">
                                        <i class="bi bi-save"></i> Guardar Preferencias
                                    </button>
                                </div>
                            </div>

                            <!-- Información del Sistema -->
                            <div class="card">
                                <div class="card-header bg-secondary text-white">
                                    <h5 class="mb-0"><i class="bi bi-info-circle"></i> Sistema</h5>
                                </div>
                                <div class="card-body">
                                    <p><strong>Versión:</strong> 1.0.0</p>
                                    <p><strong>Ultima sincronización:</strong> ${new Date().toLocaleString()}</p>
                                    <button type="button" class="btn btn-secondary btn-sm me-2" id="exportDataBtn">
                                        <i class="bi bi-download"></i> Exportar Datos
                                    </button>
                                    <button type="button" class="btn btn-danger btn-sm" id="clearDataBtn">
                                        <i class="bi bi-trash"></i> Limpiar Datos
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const mainContent = DOMHelpers.byId('app');
        const header = mainContent.querySelector('main');
        if (header) {
            header.innerHTML = settingsHtml;

            // Event listeners
            const changePasswordForm = DOMHelpers.byId('changePasswordForm');
            if (changePasswordForm) {
                DOMHelpers.on(changePasswordForm, 'submit', (e) => {
                    e.preventDefault();
                    const oldPass = DOMHelpers.byId('oldPassword').value;
                    const newPass = DOMHelpers.byId('newPassword').value;
                    const confirmPass = DOMHelpers.byId('confirmPassword').value;

                    if (oldPass === currentUser.password || oldPass === '') {
                        if (newPass === confirmPass && newPass.length >= 6) {
                            UsersModule.update(currentUser.id, { password: newPass });
                            alert('Contraseña actualizada correctamente');
                            changePasswordForm.reset();
                        } else {
                            alert('Las contraseñas no coinciden o son muy cortas (mín. 6 caracteres)');
                        }
                    } else {
                        alert('Contraseña actual incorrecta');
                    }
                });
            }

            const savePrefBtn = DOMHelpers.byId('savePrefBtn');
            if (savePrefBtn) {
                DOMHelpers.on(savePrefBtn, 'click', () => {
                    alert('Preferencias guardadas correctamente');
                });
            }

            const exportDataBtn = DOMHelpers.byId('exportDataBtn');
            if (exportDataBtn) {
                DOMHelpers.on(exportDataBtn, 'click', () => {
                    const data = {
                        users: UsersModule.getAll(),
                        doctors: DoctorsModule.getAll(),
                        patients: PatientsModule.getAll(),
                        appointments: AppointmentsModule.getAll(),
                        exportDate: new Date().toISOString()
                    };
                    const json = JSON.stringify(data, null, 2);
                    const blob = new Blob([json], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = 'hospital-backup-' + new Date().getTime() + '.json';
                    link.click();
                    alert('✅ Datos exportados correctamente');
                });
            }

            const clearDataBtn = DOMHelpers.byId('clearDataBtn');
            if (clearDataBtn) {
                DOMHelpers.on(clearDataBtn, 'click', () => {
                    if (confirm('¿Está seguro? Esto eliminarán TODOS los datos. Esta acción no se puede deshacer.')) {
                        if (confirm('Confirme nuevamente: ¿Desea eliminar TODOS los datos?')) {
                            localStorage.clear();
                            alert('Datos eliminados. El sistema se reiniciará¡...');
                            location.reload();
                        }
                    }
                });
            }
        }
    };

    /**
     * Cargar vista de administrador con Bootstrap
     */
    const loadAdminView = (content) => {
        content.innerHTML = `
            <div class="container-fluid py-4">
                <div class="row">
                    <!-- Sidebar de Navegación -->
                    <div class="col-lg-2 mb-4">
                        <div class="list-group sticky-lg-top">
                            <button class="list-group-item list-group-item-action active nav-btn-admin" data-view="dashboard">
                                <i class="bi bi-speedometer2"></i> Dashboard
                            </button>
                            <button class="list-group-item list-group-item-action nav-btn-admin" data-view="users">
                                <i class="bi bi-people"></i> Usuarios
                            </button>
                            <button class="list-group-item list-group-item-action nav-btn-admin" data-view="doctors">
                                <i class="bi bi-hospital"></i> Doctores
                            </button>
                            <button class="list-group-item list-group-item-action nav-btn-admin" data-view="patients">
                                <i class="bi bi-heart-pulse"></i> Pacientes
                            </button>
                            <button class="list-group-item list-group-item-action nav-btn-admin" data-view="appointments">
                                <i class="bi bi-calendar2-check"></i> Citas
                            </button>
                        </div>
                    </div>

                    <!-- Contenido Principal -->
                    <div class="col-lg-10">
                        <div id="adminContent"></div>
                    </div>
                </div>
            </div>
        `;

        // Cargar dashboard por defecto
        showAdminDashboard(DOMHelpers.byId('adminContent'));

        // Event listeners para navegaciÃ³n
        DOMHelpers.queryAll('.nav-btn-admin').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                DOMHelpers.queryAll('.nav-btn-admin').forEach(b => DOMHelpers.removeClass(b, 'active'));
                DOMHelpers.addClass(e.target.closest('button'), 'active');

                const view = DOMHelpers.getAttr(e.target.closest('button'), 'data-view');
                const adminContent = DOMHelpers.byId('adminContent');
                switch (view) {
                    case 'dashboard':
                        showAdminDashboard(adminContent);
                        break;
                    case 'users':
                        showUsersManagement(adminContent);
                        break;
                    case 'doctors':
                        showDoctorsManagement(adminContent);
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

    /**
     * Dashboard administrador con Bootstrap
     */
    const showAdminDashboard = (content) => {
        const stats = DashboardModule.getGeneralStats();
        const appointmentStats = DashboardModule.getAppointmentStats();
        const upcomingAppointments = DashboardModule.getUpcomingAppointments();
        const topDoctors = DashboardModule.getTopDoctors();
        const topSpecialties = DashboardModule.getTopSpecialties();

        content.innerHTML = `
            <div class="dashboard-admin">
                <!-- Header del Dashboard -->
                <div style="margin-bottom: 40px;">
                    <h2 style="font-size: 32px; font-weight: 700; color: #1a1a1a; margin-bottom: 8px;">
                        <i class="bi bi-speedometer2" style="margin-right: 10px;"></i>Dashboard Administrativo
                    </h2>
                    <p style="color: #999; margin: 0;">Resumen general del sistema hospitalario</p>
                </div>

                <!-- Estadísticas Principales -->
                <div class="stats-container">
                    <div class="stat-card primary">
                        <div class="stat-card-header">
                            <div class="stat-card-title">Total Usuarios</div>
                            <div class="stat-card-icon primary"><i class="bi bi-people-fill"></i></div>
                        </div>
                        <div class="stat-number">${stats.totalUsers}</div>
                        <div class="stat-card-footer">
                            <i class="bi bi-graph-up"></i> Sistema activo
                        </div>
                    </div>

                    <div class="stat-card info">
                        <div class="stat-card-header">
                            <div class="stat-card-title">Doctores Registrados</div>
                            <div class="stat-card-icon info"><i class="bi bi-hospital"></i></div>
                        </div>
                        <div class="stat-number">${stats.totalDoctors}</div>
                        <div class="stat-card-footer">
                            <i class="bi bi-graph-up"></i> ${stats.totalDoctors > 0 ? 'Disponibles' : 'Sin registro'}
                        </div>
                    </div>

                    <div class="stat-card success">
                        <div class="stat-card-header">
                            <div class="stat-card-title">Pacientes Activos</div>
                            <div class="stat-card-icon success"><i class="bi bi-heart-pulse-fill"></i></div>
                        </div>
                        <div class="stat-number">${stats.totalPatients}</div>
                        <div class="stat-card-footer">
                            <i class="bi bi-graph-up"></i> En el sistema
                        </div>
                    </div>

                    <div class="stat-card warning">
                        <div class="stat-card-header">
                            <div class="stat-card-title">Total de Citas</div>
                            <div class="stat-card-icon warning"><i class="bi bi-calendar2-check-fill"></i></div>
                        </div>
                        <div class="stat-number">${stats.totalAppointments}</div>
                        <div class="stat-card-footer">
                            <i class="bi bi-graph-up"></i> Programadas
                        </div>
                    </div>
                </div>

                <!-- Secciones de Análisis con Gráficos -->
                <div class="dashboard-grid-2">
                    <!-- Estado de Citas con Gráfico -->
                    <div class="dashboard-section">
                        <div class="dashboard-section-title">
                            <i class="bi bi-pie-chart"></i> Estado de Citas
                        </div>
                        <canvas id="appointmentStatusChart" style="max-height: 250px;"></canvas>
                    </div>

                    <!-- Especialidades con Gráfico -->
                    <div class="dashboard-section">
                        <div class="dashboard-section-title">
                            <i class="bi bi-bar-chart"></i> Especialidades Demandadas
                        </div>
                        <canvas id="specialtiesChart" style="max-height: 250px;"></canvas>
                    </div>
                </div>

                <!-- Próximas Citas -->
                <div class="dashboard-section" style="margin-top: 24px;">
                    <div class="dashboard-section-title">
                        <i class="bi bi-calendar-event"></i> Próximas Citas (7 Días)
                    </div>
                    <div id="appointmentsList" style="display: grid; gap: 12px; max-height: 400px; overflow-y: auto;">
                        ${upcomingAppointments.map(apt => {
                            const doctor = DoctorsModule.getById(apt.doctorId);
                            const patient = PatientsModule.getById(apt.patientId);
                            const doctorName = doctor?.userId ? UsersModule.getById(doctor.userId)?.name : 'N/A';
                            const patientName = patient?.userId ? UsersModule.getById(patient.userId)?.name : 'N/A';
                            
                            let statusClass = 'info';
                            if (apt.status === 'pendiente') statusClass = 'warning';
                            if (apt.status === 'confirmada') statusClass = 'success';
                            if (apt.status === 'cancelada') statusClass = 'danger';
                            
                            return `
                                <div style="padding: 16px; background: white; border: 1px solid #f0f0f0; border-radius: 8px; display: flex; justify-content: space-between; align-items: start;">
                                    <div>
                                        <p style="margin: 0 0 8px 0; font-weight: 700; color: #1a1a1a;"><i class="bi bi-calendar-check"></i> ${apt.date} - ${apt.time}</p>
                                        <p style="margin: 4px 0; color: #666; font-size: 13px;"><strong>Dr.</strong> ${doctorName}</p>
                                        <p style="margin: 0; color: #666; font-size: 13px;"><strong>Paciente:</strong> ${patientName}</p>
                                    </div>
                                    <span class="badge-status ${statusClass}">${apt.status}</span>
                                </div>
                            `;
                        }).length > 0 ? '' : '<p style="color: #999; text-align: center; padding: 40px 20px;">No hay citas próximas</p>'}
                    </div>
                </div>

                <!-- Top Doctores -->
                ${topDoctors.length > 0 ? `
                <div class="dashboard-section" style="margin-top: 24px;">
                    <div class="dashboard-section-title">
                        <i class="bi bi-star"></i> Doctores Más Activos
                    </div>
                    <div style="display: grid; gap: 12px;">
                        ${topDoctors.map((item, idx) => {
                            const doctorUser = item.doctor?.userId ? UsersModule.getById(item.doctor.userId) : null;
                            return `
                                <div style="padding: 16px; background: #f9f9f9; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                                    <div>
                                        <span style="display: inline-block; width: 32px; height: 32px; background: linear-gradient(135deg, #667eea, #764ba2); color: white; border-radius: 50%; text-align: center; line-height: 32px; font-weight: 700; margin-right: 12px;">${idx + 1}</span>
                                        <strong>${doctorUser?.name || 'Sin nombre'}</strong>
                                        <span style="color: #999; margin-left: 8px;">${item.doctor?.specialty || 'N/A'}</span>
                                    </div>
                                    <span style="background: #667eea; color: white; padding: 8px 14px; border-radius: 20px; font-weight: 600; font-size: 13px;">${item.appointments} citas</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                ` : ''}
            </div>
        `;

        // Renderizar gráficos con Chart.js
        setTimeout(() => {
            // Gráfico de Estado de Citas (Pastel)
            const appointmentStatusCtx = DOMHelpers.byId('appointmentStatusChart');
            if (appointmentStatusCtx && typeof Chart !== 'undefined') {
                new Chart(appointmentStatusCtx, {
                    type: 'doughnut',
                    data: {
                        labels: ['Confirmadas', 'Pendientes', 'Completadas', 'Canceladas'],
                        datasets: [{
                            data: [
                                appointmentStats.confirmed,
                                appointmentStats.pending,
                                appointmentStats.completed,
                                appointmentStats.cancelled
                            ],
                            backgroundColor: [
                                '#4caf50',  // Verde para confirmadas
                                '#ff9800',  // Naranja para pendientes
                                '#2196f3',  // Azul para completadas
                                '#f44336'   // Rojo para canceladas
                            ],
                            borderColor: '#fff',
                            borderWidth: 2
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: true,
                        plugins: {
                            legend: {
                                position: 'bottom',
                                labels: {
                                    font: { size: 13 },
                                    padding: 20,
                                    usePointStyle: true
                                }
                            }
                        }
                    }
                });
            }

            // Gráfico de Especialidades (Barras)
            const specialtiesCtx = DOMHelpers.byId('specialtiesChart');
            if (specialtiesCtx && typeof Chart !== 'undefined' && topSpecialties.length > 0) {
                new Chart(specialtiesCtx, {
                    type: 'bar',
                    data: {
                        labels: topSpecialties.map(s => s[0]),
                        datasets: [{
                            label: 'Citas por Especialidad',
                            data: topSpecialties.map(s => s[1]),
                            backgroundColor: '#667eea',
                            borderColor: '#5568d3',
                            borderWidth: 1,
                            borderRadius: 4
                        }]
                    },
                    options: {
                        indexAxis: 'y',
                        responsive: true,
                        maintainAspectRatio: true,
                        plugins: {
                            legend: {
                                display: true,
                                labels: {
                                    font: { size: 13 },
                                    padding: 20
                                }
                            }
                        },
                        scales: {
                            x: {
                                beginAtZero: true,
                                ticks: {
                                    stepSize: 1
                                }
                            }
                        }
                    }
                });
            }
        }, 100);
    };

    /**
     * Gestión de usuarios con Bootstrap
     */
    const showUsersManagement = (content) => {
        const users = UsersModule.getAll();

        content.innerHTML = `
            <div class="users-management">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-people"></i> Gestión de Usuarios</h2>
                    <button id="addUserBtn" class="btn btn-primary">
                        <i class="bi bi-plus-circle"></i> Nuevo Usuario
                    </button>
                </div>

                ${users.length > 0 ? `
                    <div class="table-responsive">
                        <table class="table table-hover table-striped align-middle">
                            <thead class="table-dark">
                                <tr>
                                    <th><i class="bi bi-person"></i> Nombre</th>
                                    <th><i class="bi bi-envelope"></i> Email</th>
                                    <th><i class="bi bi-card-text"></i> Cedula</th>
                                    <th><i class="bi bi-tag"></i> Rol</th>
                                    <th><i class="bi bi-gear"></i> Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${users.map(user => `
                                    <tr>
                                        <td class="fw-semibold">${user.name}</td>
                                        <td>${user.email}</td>
                                        <td><code>${user.cedula}</code></td>
                                        <td>
                                            <span class="badge ${
                                                user.role === 'admin' ? 'bg-danger' : 
                                                user.role === 'doctor' ? 'bg-info' : 
                                                'bg-success'
                                            }">
                                                ${user.role}
                                            </span>
                                        </td>
                                        <td>
                                            <button class="btn btn-sm btn-outline-primary btn-edit-user" 
                                                    data-id="${user.id}" title="Editar">
                                                <i class="bi bi-pencil-square"></i>
                                            </button>
                                            <button class="btn btn-sm btn-outline-danger btn-delete-user" 
                                                    data-id="${user.id}" title="Eliminar">
                                                <i class="bi bi-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : `
                    <div class="alert alert-info text-center py-5">
                        <i class="bi bi-info-circle fs-1"></i>
                        <p class="mt-3 mb-0">No hay usuarios registrados.</p>
                    </div>
                `}

                <!-- Modal para agregar/editar usuario -->
                <div class="modal fade" id="userModal" tabindex="-1">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="userModalTitle">Nuevo Usuario</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                            </div>
                            <form id="userForm" class="needs-validation">
                                <div class="modal-body">
                                    <div class="mb-3">
                                        <label for="userName" class="form-label">Nombre Completo *</label>
                                        <input type="text" id="userName" class="form-control" required 
                                               placeholder="Ej: Juan Perez">
                                    </div>
                                    <div class="mb-3">
                                        <label for="userEmail" class="form-label">Email *</label>
                                        <input type="email" id="userEmail" class="form-control" required 
                                               placeholder="ejemplo@hospital.com">
                                    </div>
                                    <div class="mb-3">
                                        <label for="userCedula" class="form-label">Cedula *</label>
                                        <input type="text" id="userCedula" class="form-control" required 
                                               placeholder="12345678">
                                    </div>
                                    <div class="mb-3">
                                        <label for="userPassword" class="form-label">Contraseña *</label>
                                        <input type="password" id="userPassword" class="form-control" required 
                                               placeholder="Contraseña segura" data-mode="create">
                                    </div>
                                    <div class="mb-3">
                                        <label for="userRole" class="form-label">Rol *</label>
                                        <select id="userRole" class="form-select" required>
                                            <option value="admin">Administrador</option>
                                            <option value="doctor">Doctor</option>
                                            <option value="patient">Paciente</option>
                                        </select>
                                    </div>
                                    <div class="mb-3">
                                        <label for="userPhone" class="form-label">Telefono</label>
                                        <input type="text" id="userPhone" class="form-control" 
                                               placeholder="3001234567">
                                    </div>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                                    <button type="submit" class="btn btn-primary">Guardar Usuario</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Event listener para agregar usuario
        const addBtn = DOMHelpers.byId('addUserBtn');
        if (addBtn) {
            DOMHelpers.on(addBtn, 'click', () => {
                DOMHelpers.byId('userForm').reset();
                DOMHelpers.byId('userModalTitle').innerText = 'Nuevo Usuario';
                DOMHelpers.byId('userForm').dataset.mode = 'create';
                DOMHelpers.byId('userPassword').setAttribute('data-mode', 'create');
                DOMHelpers.byId('userPassword').required = true;
                const modal = new bootstrap.Modal(DOMHelpers.byId('userModal'));
                modal.show();
            });
        }

        // Event listeners para editar usuarios
        DOMHelpers.queryAll('.btn-edit-user').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                const userId = DOMHelpers.getAttr(e.target.closest('.btn-edit-user'), 'data-id');
                const user = UsersModule.getById(userId);
                if (user) {
                    DOMHelpers.byId('userName').value = user.name;
                    DOMHelpers.byId('userEmail').value = user.email;
                    DOMHelpers.byId('userCedula').value = user.cedula;
                    DOMHelpers.byId('userRole').value = user.role;
                    DOMHelpers.byId('userPhone').value = user.phone || '';
                    DOMHelpers.byId('userPassword').value = '';
                    DOMHelpers.byId('userPassword').required = false;
                    DOMHelpers.byId('userPassword').setAttribute('data-mode', 'edit');
                    DOMHelpers.byId('userPassword').placeholder = '(Dejar en blanco para mantener actual)';
                    DOMHelpers.byId('userModalTitle').innerText = 'Editar Usuario';
                    DOMHelpers.byId('userForm').dataset.mode = 'edit';
                    DOMHelpers.byId('userForm').dataset.userId = userId;
                    const modal = new bootstrap.Modal(DOMHelpers.byId('userModal'));
                    modal.show();
                }
            });
        });

        // Event listener para guardar usuario
        const userForm = DOMHelpers.byId('userForm');
        if (userForm) {
            DOMHelpers.on(userForm, 'submit', (e) => {
                e.preventDefault();
                const mode = DOMHelpers.getAttr(userForm, 'data-mode');
                const userData = {
                    name: DOMHelpers.byId('userName').value,
                    email: DOMHelpers.byId('userEmail').value,
                    cedula: DOMHelpers.byId('userCedula').value,
                    role: DOMHelpers.byId('userRole').value,
                    phone: DOMHelpers.byId('userPhone').value || ''
                };

                // Agregar contraseÃ±a solo si estÃ¡ completada
                const password = DOMHelpers.byId('userPassword').value;
                if (password) {
                    userData.password = password;
                }

                if (mode === 'create') {
                    if (!password) {
                        alert('La contraseña es requerida para usuarios nuevos');
                        return;
                    }
                    UsersModule.create(userData);
                } else {
                    const userId = DOMHelpers.getAttr(userForm, 'data-userId');
                    UsersModule.update(userId, userData);
                }

                bootstrap.Modal.getInstance(DOMHelpers.byId('userModal')).hide();
                showUsersManagement(content);
            });
        }

        // Event listeners para eliminar usuarios
        DOMHelpers.queryAll('.btn-delete-user').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                const userId = DOMHelpers.getAttr(e.target.closest('.btn-delete-user'), 'data-id');
                if (confirm('¿Está seguro de que desea eliminar este usuario?')) {
                    UsersModule.delete(userId);
                    showUsersManagement(content);
                }
            });
        });
    };

    /**
     * Gestión de doctores con Bootstrap
     */
    const showDoctorsManagement = (content) => {
        const doctors = DoctorsModule.getAll();
        const users = UsersModule.getAll();
        const doctorUsers = users.filter(u => u.role === 'doctor');

        content.innerHTML = `
            <div class="doctors-management">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-hospital"></i> Gestión de Doctores</h2>
                    <button id="addDoctorBtn" class="btn btn-primary">
                        <i class="bi bi-plus-circle"></i> Nuevo Doctor
                    </button>
                </div>

                ${doctors.length > 0 ? `
                    <div class="table-responsive">
                        <table class="table table-hover table-striped align-middle">
                            <thead class="table-dark">
                                <tr>
                                    <th><i class="bi bi-person-badge"></i> Nombre</th>
                                    <th><i class="bi bi-stethoscope"></i> Especialidad</th>
                                    <th><i class="bi bi-shield-check"></i> Licencia</th>
                                    <th><i class="bi bi-check-circle"></i> Disponible</th>
                                    <th><i class="bi bi-star-fill"></i> CalificaciÃ³n</th>
                                    <th><i class="bi bi-gear"></i> Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${doctors.map(doctor => {
                                    const user = UsersModule.getById(doctor.userId);
                                    return `
                                        <tr>
                                            <td class="fw-semibold">${user?.name || 'N/A'}</td>
                                            <td>${doctor.specialty}</td>
                                            <td><code class="text-info">${doctor.licenseNumber}</code></td>
                                            <td>
                                                <span class="badge ${doctor.available ? 'bg-success' : 'bg-secondary'}">
                                                    ${doctor.available ? 'Disponible' : 'No disponible'}
                                                </span>
                                            </td>
                                            <td>
                                                <span class="text-warning">
                                                    ${'â­'.repeat(Math.round(doctor.rating || 0))}
                                                    <small class="text-muted">(${doctor.totalReviews || 0})</small>
                                                </span>
                                            </td>
                                            <td>
                                                <button class="btn btn-sm btn-outline-primary btn-edit-doctor" 
                                                        data-id="${doctor.id}" title="Editar">
                                                    <i class="bi bi-pencil-square"></i>
                                                </button>
                                                <button class="btn btn-sm btn-outline-danger btn-delete" 
                                                        data-id="${doctor.id}" title="Eliminar">
                                                    <i class="bi bi-trash"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : `
                    <div class="alert alert-info text-center py-5">
                        <i class="bi bi-info-circle fs-1"></i>
                        <p class="mt-3 mb-0">No hay doctores registrados.</p>
                    </div>
                `}

                <!-- Modal para agregar/editar doctor -->
                <div class="modal fade" id="doctorModal" tabindex="-1">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="doctorModalTitle">Nuevo Doctor</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                            </div>
                            <form id="doctorForm" class="needs-validation">
                                <div class="modal-body">
                                    <div class="mb-3">
                                        <label for="doctorUser" class="form-label">Usuario Doctor *</label>
                                        <select id="doctorUser" class="form-select" required>
                                            <option value="">Seleccionar usuario...</option>
                                            ${doctorUsers.map(u => `<option value="${u.id}">${u.name} (${u.email})</option>`).join('')}
                                        </select>
                                    </div>
                                    <div class="mb-3">
                                        <label for="specialty" class="form-label">Especialidad *</label>
                                        <input type="text" id="specialty" class="form-control" required 
                                               placeholder="Ej: Cardiologia">
                                    </div>
                                    <div class="mb-3">
                                        <label for="licenseNumber" class="form-label">Numero de Licencia *</label>
                                        <input type="text" id="licenseNumber" class="form-control" required 
                                               placeholder="Ej: LIC001">
                                    </div>
                                    <div class="mb-3">
                                        <label for="phone" class="form-label">Telefono</label>
                                        <input type="text" id="phone" class="form-control" placeholder="Ej: 3001234567">
                                    </div>
                                    <div class="mb-3">
                                        <label for="experience" class="form-label">Experiencia</label>
                                        <input type="text" id="experience" class="form-control" placeholder="Ej: 15 años">
                                    </div>
                                    <div class="form-check">
                                        <input type="checkbox" id="available" class="form-check-input" checked>
                                        <label class="form-check-label" for="available">Disponible</label>
                                    </div>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                                    <button type="submit" class="btn btn-primary">Guardar Doctor</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Event listener para agregar doctor
        const addBtn = DOMHelpers.byId('addDoctorBtn');
        if (addBtn) {
            DOMHelpers.on(addBtn, 'click', () => {
                DOMHelpers.byId('doctorForm').reset();
                DOMHelpers.byId('doctorModalTitle').innerText = 'Nuevo Doctor';
                DOMHelpers.byId('doctorForm').dataset.mode = 'create';
                const modal = new bootstrap.Modal(DOMHelpers.byId('doctorModal'));
                modal.show();
            });
        }

        // Event listeners para editar doctores
        DOMHelpers.queryAll('.btn-edit-doctor').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                const doctorId = DOMHelpers.getAttr(e.target.closest('.btn-edit-doctor'), 'data-id');
                const doctor = DoctorsModule.getById(doctorId);
                if (doctor) {
                    DOMHelpers.byId('doctorUser').value = doctor.userId;
                    DOMHelpers.byId('specialty').value = doctor.specialty;
                    DOMHelpers.byId('licenseNumber').value = doctor.licenseNumber;
                    DOMHelpers.byId('phone').value = doctor.phone || '';
                    DOMHelpers.byId('experience').value = doctor.experience || '';
                    DOMHelpers.byId('available').checked = doctor.available !== false;
                    DOMHelpers.byId('doctorModalTitle').innerText = 'Editar Doctor';
                    DOMHelpers.byId('doctorForm').dataset.mode = 'edit';
                    DOMHelpers.byId('doctorForm').dataset.doctorId = doctorId;
                    const modal = new bootstrap.Modal(DOMHelpers.byId('doctorModal'));
                    modal.show();
                }
            });
        });

        // Event listener para guardar doctor
        const doctorForm = DOMHelpers.byId('doctorForm');
        if (doctorForm) {
            DOMHelpers.on(doctorForm, 'submit', (e) => {
                e.preventDefault();
                const mode = DOMHelpers.getAttr(doctorForm, 'data-mode');
                const doctorData = {
                    userId: DOMHelpers.byId('doctorUser').value,
                    specialty: DOMHelpers.byId('specialty').value,
                    licenseNumber: DOMHelpers.byId('licenseNumber').value,
                    phone: DOMHelpers.byId('phone').value || '',
                    experience: DOMHelpers.byId('experience').value || '',
                    available: DOMHelpers.byId('available').checked
                };

                if (mode === 'create') {
                    DoctorsModule.create(doctorData);
                } else {
                    const doctorId = DOMHelpers.getAttr(doctorForm, 'data-doctorId');
                    DoctorsModule.update(doctorId, doctorData);
                }

                bootstrap.Modal.getInstance(DOMHelpers.byId('doctorModal')).hide();
                showDoctorsManagement(content);
            });
        }

        // Event listeners para eliminar doctores
        DOMHelpers.queryAll('.btn-delete').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                const doctorId = DOMHelpers.getAttr(e.target.closest('.btn-delete'), 'data-id');
                if (confirm('¿Está seguro de que desea eliminar este doctor?')) {
                    DoctorsModule.delete(doctorId);
                    showDoctorsManagement(content);
                }
            });
        });
    };

    /**
     * Gestión de pacientes con Bootstrap
     */
    const showPatientsManagement = (content) => {
        const patients = PatientsModule.getAll();

        content.innerHTML = `
            <div class="patients-management">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-heart-pulse"></i> Gestión de Pacientes</h2>
                    <button id="addPatientBtn" class="btn btn-primary">
                        <i class="bi bi-plus-circle"></i> Nuevo Paciente
                    </button>
                </div>

                ${patients.length > 0 ? `
                    <div class="table-responsive">
                        <table class="table table-hover table-striped align-middle">
                            <thead class="table-dark">
                                <tr>
                                    <th><i class="bi bi-person"></i> Nombre</th>
                                    <th><i class="bi bi-envelope"></i> Email</th>
                                    <th><i class="bi bi-droplet"></i> Tipo Sangre</th>
                                    <th><i class="bi bi-exclamation-triangle"></i> Alergias</th>
                                    <th><i class="bi bi-gear"></i> Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${patients.map(patient => {
                                    const user = UsersModule.getById(patient.userId);
                                    return `
                                        <tr>
                                            <td class="fw-semibold">${user?.name || 'N/A'}</td>
                                            <td>${user?.email || 'N/A'}</td>
                                            <td>
                                                <span class="badge bg-danger">${patient.bloodType}</span>
                                            </td>
                                            <td>${patient.allergies || 'Ninguna'}</td>
                                            <td>
                                                <button class="btn btn-sm btn-outline-primary btn-edit-patient" 
                                                        data-id="${patient.id}" title="Editar">
                                                    <i class="bi bi-pencil-square"></i>
                                                </button>
                                                <button class="btn btn-sm btn-outline-danger btn-delete-patient" 
                                                        data-id="${patient.id}" title="Eliminar">
                                                    <i class="bi bi-trash"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : `
                    <div class="alert alert-info text-center py-5">
                        <i class="bi bi-info-circle fs-1"></i>
                        <p class="mt-3 mb-0">No hay pacientes registrados.</p>
                    </div>
                `}

                <!-- Modal para agregar/editar paciente -->
                <div class="modal fade" id="patientModal" tabindex="-1">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="patientModalTitle">Nuevo Paciente</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                            </div>
                            <form id="patientForm" class="needs-validation">
                                <div class="modal-body">
                                    <div class="mb-3">
                                        <label for="patientUser" class="form-label">Usuario Paciente *</label>
                                        <select id="patientUser" class="form-select" required>
                                            <option value="">Seleccionar usuario...</option>
                                            ${UsersModule.getByRole('patient').map(u => `<option value="${u.id}">${u.name} (${u.email})</option>`).join('')}
                                        </select>
                                    </div>
                                    <div class="mb-3">
                                        <label for="bloodType" class="form-label">Tipo de Sangre *</label>
                                        <select id="bloodType" class="form-select" required>
                                            <option value="">Seleccionar...</option>
                                            <option value="O+">O+</option>
                                            <option value="O-">O-</option>
                                            <option value="A+">A+</option>
                                            <option value="A-">A-</option>
                                            <option value="B+">B+</option>
                                            <option value="B-">B-</option>
                                            <option value="AB+">AB+</option>
                                            <option value="AB-">AB-</option>
                                        </select>
                                    </div>
                                    <div class="mb-3">
                                        <label for="allergies" class="form-label">Alergias</label>
                                        <input type="text" id="allergies" class="form-control" 
                                               placeholder="Ej: Penicilina, Mariscos">
                                    </div>
                                    <div class="mb-3">
                                        <label for="medicalHistory" class="form-label">Historial Médico</label>
                                        <textarea id="medicalHistory" class="form-control" rows="3"
                                                  placeholder="Condiciones previas, procedimientos..."></textarea>
                                    </div>
                                    <div class="mb-3">
                                        <label for="emergencyContact" class="form-label">Contacto de Emergencia</label>
                                        <input type="text" id="emergencyContact" class="form-control" 
                                               placeholder="Nombre completo">
                                    </div>
                                    <div class="mb-3">
                                        <label for="emergencyPhone" class="form-label">Telefono de Emergencia</label>
                                        <input type="text" id="emergencyPhone" class="form-control" 
                                               placeholder="3001234567">
                                    </div>
                                    <div class="mb-3">
                                        <label for="address" class="form-label">Direccion</label>
                                        <input type="text" id="address" class="form-control" 
                                               placeholder="Calle 10 #20-30">
                                    </div>
                                    <div class="mb-3">
                                        <label for="city" class="form-label">Ciudad</label>
                                        <input type="text" id="city" class="form-control" 
                                               placeholder="BogotÃ¡">
                                    </div>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                                    <button type="submit" class="btn btn-primary">Guardar Paciente</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Event listener para agregar paciente
        const addBtn = DOMHelpers.byId('addPatientBtn');
        if (addBtn) {
            DOMHelpers.on(addBtn, 'click', () => {
                DOMHelpers.byId('patientForm').reset();
                DOMHelpers.byId('patientModalTitle').innerText = 'Nuevo Paciente';
                DOMHelpers.byId('patientForm').dataset.mode = 'create';
                const modal = new bootstrap.Modal(DOMHelpers.byId('patientModal'));
                modal.show();
            });
        }

        // Event listeners para editar pacientes
        DOMHelpers.queryAll('.btn-edit-patient').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                const patientId = DOMHelpers.getAttr(e.target.closest('.btn-edit-patient'), 'data-id');
                const patient = PatientsModule.getById(patientId);
                if (patient) {
                    DOMHelpers.byId('patientUser').value = patient.userId;
                    DOMHelpers.byId('bloodType').value = patient.bloodType;
                    DOMHelpers.byId('allergies').value = patient.allergies || '';
                    DOMHelpers.byId('medicalHistory').value = patient.medicalHistory || '';
                    DOMHelpers.byId('emergencyContact').value = patient.emergencyContact || '';
                    DOMHelpers.byId('emergencyPhone').value = patient.emergencyPhone || '';
                    DOMHelpers.byId('address').value = patient.address || '';
                    DOMHelpers.byId('city').value = patient.city || '';
                    DOMHelpers.byId('patientModalTitle').innerText = 'Editar Paciente';
                    DOMHelpers.byId('patientForm').dataset.mode = 'edit';
                    DOMHelpers.byId('patientForm').dataset.patientId = patientId;
                    const modal = new bootstrap.Modal(DOMHelpers.byId('patientModal'));
                    modal.show();
                }
            });
        });

        // Event listener para guardar paciente
        const patientForm = DOMHelpers.byId('patientForm');
        if (patientForm) {
            DOMHelpers.on(patientForm, 'submit', (e) => {
                e.preventDefault();
                const mode = DOMHelpers.getAttr(patientForm, 'data-mode');
                const patientData = {
                    userId: DOMHelpers.byId('patientUser').value,
                    bloodType: DOMHelpers.byId('bloodType').value,
                    allergies: DOMHelpers.byId('allergies').value || '',
                    medicalHistory: DOMHelpers.byId('medicalHistory').value || '',
                    emergencyContact: DOMHelpers.byId('emergencyContact').value || '',
                    emergencyPhone: DOMHelpers.byId('emergencyPhone').value || '',
                    address: DOMHelpers.byId('address').value || '',
                    city: DOMHelpers.byId('city').value || ''
                };

                if (mode === 'create') {
                    PatientsModule.create(patientData);
                } else {
                    const patientId = DOMHelpers.getAttr(patientForm, 'data-patientId');
                    PatientsModule.update(patientId, patientData);
                }

                bootstrap.Modal.getInstance(DOMHelpers.byId('patientModal')).hide();
                showPatientsManagement(content);
            });
        }

        // Event listeners para eliminar pacientes
        DOMHelpers.queryAll('.btn-delete-patient').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                const patientId = DOMHelpers.getAttr(e.target.closest('.btn-delete-patient'), 'data-id');
                if (confirm('¿Está seguro de que desea eliminar este paciente?')) {
                    PatientsModule.delete(patientId);
                    showPatientsManagement(content);
                }
            });
        });
    };

    /**
     * Gestión de citas con Bootstrap
     */
    const showAppointmentsManagement = (content) => {
        const appointments = AppointmentsModule.getAll();
        const patients = PatientsModule.getAll();
        const doctors = DoctorsModule.getAll();
        const specialties = DoctorsModule.getSpecialties();

        content.innerHTML = `
            <div class="appointments-management">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-calendar2-check"></i> Gestión de Citas</h2>
                    <button id="addAppointmentBtn" class="btn btn-primary">
                        <i class="bi bi-plus-circle"></i> Nueva Cita
                    </button>
                </div>

                ${appointments.length > 0 ? `
                    <div class="table-responsive">
                        <table class="table table-hover table-striped align-middle">
                            <thead class="table-dark">
                                <tr>
                                    <th><i class="bi bi-calendar"></i> Fecha</th>
                                    <th><i class="bi bi-clock"></i> Hora</th>
                                    <th><i class="bi bi-person-heart"></i> Paciente</th>
                                    <th><i class="bi bi-stethoscope"></i> Doctor</th>
                                    <th><i class="bi bi-chat-square-text"></i> Motivo</th>
                                    <th><i class="bi bi-info-circle"></i> Estado</th>
                                    <th><i class="bi bi-gear"></i> Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${appointments.map(apt => {
                                    const patient = PatientsModule.getById(apt.patientId);
                                    const doctor = DoctorsModule.getById(apt.doctorId);
                                    const patientUser = UsersModule.getById(patient?.userId);
                                    const doctorUser = UsersModule.getById(doctor?.userId);
                                    
                                    let statusBadge = 'secondary';
                                    if (apt.status === 'pendiente') statusBadge = 'warning';
                                    if (apt.status === 'confirmada') statusBadge = 'success';
                                    if (apt.status === 'completada') statusBadge = 'info';
                                    if (apt.status === 'cancelada') statusBadge = 'danger';

                                    return `
                                        <tr>
                                            <td><code>${apt.date}</code></td>
                                            <td><code>${apt.time}</code></td>
                                            <td>${patientUser?.name || 'N/A'}</td>
                                            <td>${doctorUser?.name || 'N/A'}</td>
                                            <td>${apt.reason}</td>
                                            <td>
                                                <span class="badge bg-${statusBadge}">
                                                    ${apt.status}
                                                </span>
                                            </td>
                                            <td>
                                                <button class="btn btn-sm btn-outline-primary btn-edit-appointment" 
                                                        data-id="${apt.id}" title="Editar">
                                                    <i class="bi bi-pencil-square"></i>
                                                </button>
                                                <button class="btn btn-sm btn-outline-danger btn-delete" 
                                                        data-id="${apt.id}" title="Eliminar">
                                                    <i class="bi bi-trash"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : `
                    <div class="alert alert-info text-center py-5">
                        <i class="bi bi-info-circle fs-1"></i>
                        <p class="mt-3 mb-0">No hay citas registradas.</p>
                    </div>
                `}

                <!-- Modal para agregar/editar cita -->
                <div class="modal fade" id="appointmentModal" tabindex="-1">
                    <div class="modal-dialog modal-lg">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="appointmentModalTitle">Nueva Cita</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                            </div>
                            <form id="appointmentForm" class="needs-validation">
                                <div class="modal-body">
                                    <div class="mb-3">
                                        <label for="appointmentPatient" class="form-label">Paciente *</label>
                                        <select id="appointmentPatient" class="form-select" required>
                                            <option value="">Seleccionar paciente...</option>
                                            ${patients.map(p => {
                                                const user = UsersModule.getById(p.userId);
                                                return `<option value="${p.id}">${user?.name || 'N/A'}</option>`;
                                            }).join('')}
                                        </select>
                                    </div>
                                    <div class="mb-3">
                                        <label for="appointmentSpecialty" class="form-label"><i class="bi bi-hospital"></i> Especialidad *</label>
                                        <select id="appointmentSpecialty" class="form-select" required>
                                            <option value="">Seleccionar especialidad...</option>
                                            ${specialties.map(spec => `<option value="${spec}">${spec}</option>`).join('')}
                                        </select>
                                        <small class="text-muted">Selecciona una especialidad para ver los doctores disponibles</small>
                                    </div>
                                    <div class="mb-3">
                                        <label for="appointmentDoctor" class="form-label"><i class="bi bi-person-badge"></i> Doctor *</label>
                                        <select id="appointmentDoctor" class="form-select" required>
                                            <option value="">Selecciona una especialidad primero...</option>
                                        </select>
                                    </div>
                                    <div class="row">
                                        <div class="col-md-6 mb-3">
                                            <label for="appointmentDate" class="form-label">Fecha *</label>
                                            <input type="date" id="appointmentDate" class="form-control" required>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label for="appointmentTime" class="form-label">Hora *</label>
                                            <input type="time" id="appointmentTime" class="form-control" required>
                                        </div>
                                    </div>
                                    <div class="mb-3">
                                        <label for="appointmentReason" class="form-label"><i class="bi bi-chat-left-text"></i> Motivo *</label>
                                        <input type="text" id="appointmentReason" class="form-control" required 
                                               placeholder="Ej: Revision general">
                                    </div>
                                    <div class="mb-3">
                                        <label for="appointmentExamResults" class="form-label"><i class="bi bi-clipboard-check"></i> Resultados de Exámenes</label>
                                        <textarea id="appointmentExamResults" class="form-control" rows="3" 
                                                  placeholder="Resultados de laboratorio, imaging, etc..."></textarea>
                                        <small class="text-muted">Ingresa los resultados de exámenes médicos si aplica</small>
                                    </div>
                                    <div class="mb-3">
                                        <label for="appointmentStatus" class="form-label">Estado</label>
                                        <select id="appointmentStatus" class="form-select">
                                            <option value="pendiente">Pendiente</option>
                                            <option value="confirmada">Confirmada</option>
                                            <option value="completada">Completada</option>
                                            <option value="cancelada">Cancelada</option>
                                        </select>
                                    </div>
                                    <div class="mb-3">
                                        <label for="appointmentNotes" class="form-label"><i class="bi bi-file-text"></i> Notas Adicionales</label>
                                        <textarea id="appointmentNotes" class="form-control" rows="3" placeholder="Notas del doctor..."></textarea>
                                    </div>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                                    <button type="submit" class="btn btn-primary">Guardar Cita</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Event listener para agregar cita
        const addBtn = DOMHelpers.byId('addAppointmentBtn');
        if (addBtn) {
            DOMHelpers.on(addBtn, 'click', () => {
                DOMHelpers.byId('appointmentForm').reset();
                DOMHelpers.byId('appointmentModalTitle').innerText = 'Nueva Cita';
                DOMHelpers.byId('appointmentForm').dataset.mode = 'create';
                DOMHelpers.byId('appointmentStatus').value = 'pendiente';
                DOMHelpers.byId('appointmentSpecialty').value = '';
                const modal = new bootstrap.Modal(DOMHelpers.byId('appointmentModal'));
                modal.show();
            });
        }

        // Event listener para filtrar doctores por especialidad
        const specialtySelect = DOMHelpers.byId('appointmentSpecialty');
        const doctorSelect = DOMHelpers.byId('appointmentDoctor');
        
        if (specialtySelect) {
            DOMHelpers.on(specialtySelect, 'change', (e) => {
                const selectedSpecialty = e.target.value;
                
                // Limpiar opciones previas
                doctorSelect.innerHTML = '<option value="">Seleccionar doctor...</option>';
                
                if (selectedSpecialty) {
                    // Filtrar doctores por especialidad
                    const doctorsBySpecialty = DoctorsModule.getBySpecialty(selectedSpecialty);
                    
                    if (doctorsBySpecialty.length > 0) {
                        doctorsBySpecialty.forEach(doctor => {
                            const user = UsersModule.getById(doctor.userId);
                            const option = document.createElement('option');
                            option.value = doctor.id;
                            option.textContent = `${user?.name || 'N/A'} - ${doctor.specialty}`;
                            doctorSelect.appendChild(option);
                        });
                    } else {
                        const option = document.createElement('option');
                        option.textContent = 'No hay doctores disponibles en esta especialidad';
                        option.disabled = true;
                        doctorSelect.appendChild(option);
                    }
                }
            });
        }

        // Event listeners para editar citas
        DOMHelpers.queryAll('.btn-edit-appointment').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                const appointmentId = DOMHelpers.getAttr(e.target.closest('.btn-edit-appointment'), 'data-id');
                const appointment = AppointmentsModule.getById(appointmentId);
                if (appointment) {
                    const doctor = DoctorsModule.getById(appointment.doctorId);
                    
                    DOMHelpers.byId('appointmentPatient').value = appointment.patientId;
                    DOMHelpers.byId('appointmentSpecialty').value = doctor?.specialty || '';
                    
                    // Cargar doctores de esa especialidad
                    if (doctor?.specialty) {
                        const doctorsBySpec = DoctorsModule.getBySpecialty(doctor.specialty);
                        doctorSelect.innerHTML = '<option value="">Seleccionar doctor...</option>';
                        doctorsBySpec.forEach(d => {
                            const user = UsersModule.getById(d.userId);
                            const option = document.createElement('option');
                            option.value = d.id;
                            option.textContent = `${user?.name || 'N/A'} - ${d.specialty}`;
                            doctorSelect.appendChild(option);
                        });
                    }
                    
                    DOMHelpers.byId('appointmentDoctor').value = appointment.doctorId;
                    DOMHelpers.byId('appointmentDate').value = appointment.date;
                    DOMHelpers.byId('appointmentTime').value = appointment.time;
                    DOMHelpers.byId('appointmentReason').value = appointment.reason;
                    DOMHelpers.byId('appointmentExamResults').value = appointment.examResults || '';
                    DOMHelpers.byId('appointmentStatus').value = appointment.status;
                    DOMHelpers.byId('appointmentNotes').value = appointment.notes || '';
                    DOMHelpers.byId('appointmentModalTitle').innerText = 'Editar Cita';
                    DOMHelpers.byId('appointmentForm').dataset.mode = 'edit';
                    DOMHelpers.byId('appointmentForm').dataset.appointmentId = appointmentId;
                    const modal = new bootstrap.Modal(DOMHelpers.byId('appointmentModal'));
                    modal.show();
                }
            });
        });

        // Event listener para guardar cita
        const appointmentForm = DOMHelpers.byId('appointmentForm');
        if (appointmentForm) {
            DOMHelpers.on(appointmentForm, 'submit', (e) => {
                e.preventDefault();
                const mode = DOMHelpers.getAttr(appointmentForm, 'data-mode');
                const appointmentData = {
                    patientId: DOMHelpers.byId('appointmentPatient').value,
                    doctorId: DOMHelpers.byId('appointmentDoctor').value,
                    date: DOMHelpers.byId('appointmentDate').value,
                    time: DOMHelpers.byId('appointmentTime').value,
                    reason: DOMHelpers.byId('appointmentReason').value,
                    examResults: DOMHelpers.byId('appointmentExamResults').value || '',
                    status: DOMHelpers.byId('appointmentStatus').value,
                    notes: DOMHelpers.byId('appointmentNotes').value || ''
                };

                if (mode === 'create') {
                    AppointmentsModule.create(appointmentData);
                } else {
                    const appointmentId = DOMHelpers.getAttr(appointmentForm, 'data-appointmentId');
                    AppointmentsModule.update(appointmentId, appointmentData);
                }

                bootstrap.Modal.getInstance(DOMHelpers.byId('appointmentModal')).hide();
                showAppointmentsManagement(content);
            });
        }

        // Event listeners para eliminar citas
        DOMHelpers.queryAll('.btn-delete').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                const appointmentId = DOMHelpers.getAttr(e.target.closest('.btn-delete'), 'data-id');
                if (confirm('Â¿EstÃ¡ seguro de que desea eliminar esta cita?')) {
                    AppointmentsModule.delete(appointmentId);
                    showAppointmentsManagement(content);
                }
            });
        });
    };

    /**
     * Cargar vista de doctor con Bootstrap
     */
    const loadDoctorView = (content) => {
        content.innerHTML = `
            <div class="container-fluid py-4">
                <div class="row">
                    <!-- Sidebar de Navegación -->
                    <div class="col-lg-2 mb-4">
                        <div class="list-group sticky-lg-top">
                            <button class="list-group-item list-group-item-action active nav-btn-doctor" data-view="my-appointments">
                                <i class="bi bi-calendar-check"></i> Mis Citas
                            </button>
                            <button class="list-group-item list-group-item-action nav-btn-doctor" data-view="patients">
                                <i class="bi bi-people"></i> Mis Pacientes
                            </button>
                            <button class="list-group-item list-group-item-action nav-btn-doctor" data-view="profile">
                                <i class="bi bi-person"></i> Mi Perfil
                            </button>
                        </div>
                    </div>

                    <!-- Contenido Principal -->
                    <div class="col-lg-10">
                        <div id="doctorContent"></div>
                    </div>
                </div>
            </div>
        `;

        showDoctorAppointments(DOMHelpers.byId('doctorContent'));

        DOMHelpers.queryAll('.nav-btn-doctor').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                DOMHelpers.queryAll('.nav-btn-doctor').forEach(b => DOMHelpers.removeClass(b, 'active'));
                DOMHelpers.addClass(e.target.closest('button'), 'active');

                const view = DOMHelpers.getAttr(e.target.closest('button'), 'data-view');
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

    /**
     * Citas del doctor con Bootstrap
     */
    const showDoctorAppointments = (content) => {
        const doctorId = DoctorsModule.getAll().find(d => d.userId === AuthModule.getCurrentUser().id)?.id;
        const appointments = doctorId ? AppointmentsModule.getByDoctor(doctorId) : [];
        const confirmed = appointments.filter(a => a.status === 'confirmada').length;
        const pending = appointments.filter(a => a.status === 'pendiente').length;
        const completed = appointments.filter(a => a.status === 'completada').length;

        content.innerHTML = `
            <div class="doctor-appointments">
                <!-- Header -->
                <div style="margin-bottom: 40px;">
                    <h2 style="font-size: 32px; font-weight: 700; color: #1a1a1a; margin-bottom: 8px;">
                        <i class="bi bi-calendar-check"></i> Mis Citas
                    </h2>
                    <p style="color: #999; margin: 0;">Gestiona tus citas programadas</p>
                </div>

                <!-- Resumen rápido -->
                <div class="stats-container">
                    <div class="stat-card warning">
                        <div class="stat-card-header">
                            <div class="stat-card-title">Pendientes de Confirmar</div>
                            <div class="stat-card-icon warning"><i class="bi bi-hourglass-split"></i></div>
                        </div>
                        <div class="stat-number">${pending}</div>
                        <div class="stat-card-footer">Requieren confirmación</div>
                    </div>

                    <div class="stat-card success">
                        <div class="stat-card-header">
                            <div class="stat-card-title">Confirmadas</div>
                            <div class="stat-card-icon success"><i class="bi bi-check-circle-fill"></i></div>
                        </div>
                        <div class="stat-number">${confirmed}</div>
                        <div class="stat-card-footer">Programadas</div>
                    </div>

                    <div class="stat-card info">
                        <div class="stat-card-header">
                            <div class="stat-card-title">Completadas</div>
                            <div class="stat-card-icon info"><i class="bi bi-check-all"></i></div>
                        </div>
                        <div class="stat-number">${completed}</div>
                        <div class="stat-card-footer">Realizadas</div>
                    </div>
                </div>

                <!-- Lista de Citas -->
                <div class="dashboard-section" style="margin-top: 30px;">
                    <div class="dashboard-section-title">
                        <i class="bi bi-list-check"></i> Listado de Citas
                    </div>
                    <div id="appointmentsList" style="display: grid; gap: 16px;">
                        ${appointments.length > 0 ? '' : '<p style="color: #999; text-align: center; padding: 40px 20px;">No tienes citas programadas</p>'}
                    </div>
                </div>
            </div>
        `;

        const appointmentsList = DOMHelpers.byId('appointmentsList');
        if (appointments.length > 0) {
            appointmentsList.innerHTML = appointments.map(apt => {
                const patient = PatientsModule.getById(apt.patientId);
                const patientUser = UsersModule.getById(patient?.userId);
                
                let statusClass = 'info';
                if (apt.status === 'pendiente') statusClass = 'warning';
                if (apt.status === 'confirmada') statusClass = 'success';
                if (apt.status === 'cancelada') statusClass = 'danger';

                return `
                    <div style="padding: 20px; background: white; border: 1px solid #f0f0f0; border-radius: 8px; border-left: 4px solid ${
                        statusClass === 'warning' ? '#ff9800' : 
                        statusClass === 'success' ? '#4caf50' : 
                        statusClass === 'danger' ? '#f44336' : '#2196f3'
                    };">
                        <div style="display: flex; justify-content: space-between; align-items: start;">
                            <div style="flex: 1;">
                                <p style="margin: 0 0 12px 0; font-size: 16px; font-weight: 700; color: #1a1a1a;">
                                    <i class="bi bi-person-heart"></i> ${patientUser?.name || 'Paciente'}
                                </p>
                                <p style="margin: 8px 0; color: #666; font-size: 14px;">
                                    <strong><i class="bi bi-calendar"></i></strong> ${apt.date} - ${apt.time}
                                </p>
                                <p style="margin: 8px 0; color: #666; font-size: 14px;">
                                    <strong><i class="bi bi-file-text"></i> Motivo:</strong> ${apt.reason}
                                </p>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 8px; align-items: end;">
                                <span class="badge-status ${statusClass}">${apt.status}</span>
                                <div style="display: flex; gap: 8px;">
                                    ${apt.status === 'pendiente' ? `
                                        <button class="btn btn-sm btn-success btn-confirm" data-id="${apt.id}" style="border-radius: 4px; padding: 6px 12px; font-size: 12px;">
                                            <i class="bi bi-check-circle"></i> Confirmar
                                        </button>
                                    ` : ''}
                                    ${apt.status === 'confirmada' ? `
                                        <button class="btn btn-sm btn-info btn-complete" data-id="${apt.id}" style="border-radius: 4px; padding: 6px 12px; font-size: 12px;">
                                            <i class="bi bi-check-all"></i> Completar
                                        </button>
                                        <button class="btn btn-sm btn-danger btn-cancel" data-id="${apt.id}" style="border-radius: 4px; padding: 6px 12px; font-size: 12px;">
                                            <i class="bi bi-x-circle"></i> Cancelar
                                        </button>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            // Event listeners para acciones
            DOMHelpers.queryAll('.btn-confirm').forEach(btn => {
                DOMHelpers.on(btn, 'click', (e) => {
                    const aptId = DOMHelpers.getAttr(e.target.closest('.btn-confirm'), 'data-id');
                    AppointmentsModule.confirm(aptId);
                    showDoctorAppointments(content);
                });
            });

            DOMHelpers.queryAll('.btn-complete').forEach(btn => {
                DOMHelpers.on(btn, 'click', (e) => {
                    const aptId = DOMHelpers.getAttr(e.target.closest('.btn-complete'), 'data-id');
                    AppointmentsModule.complete(aptId);
                    showDoctorAppointments(content);
                });
            });

            DOMHelpers.queryAll('.btn-cancel').forEach(btn => {
                DOMHelpers.on(btn, 'click', (e) => {
                    const aptId = DOMHelpers.getAttr(e.target.closest('.btn-cancel'), 'data-id');
                    AppointmentsModule.cancel(aptId);
                    showDoctorAppointments(content);
                });
            });
        }
    };

    /**
     * Pacientes del doctor con Bootstrap
     */
    const showDoctorPatients = (content) => {
        const doctorId = DoctorsModule.getAll().find(d => d.userId === AuthModule.getCurrentUser().id)?.id;
        const appointments = doctorId ? AppointmentsModule.getByDoctor(doctorId) : [];
        const patientIds = [...new Set(appointments.map(a => a.patientId))];
        const patients = patientIds.map(id => PatientsModule.getById(id)).filter(p => p);

        content.innerHTML = `
            <div class="doctor-patients">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-people"></i> Mis Pacientes</h2>
                    <button id="backFromDoctorPatients" class="btn btn-secondary">
                        <i class="bi bi-arrow-left"></i> Volver
                    </button>
                </div>
                ${patients.length > 0 ? `
                    <div class="table-responsive">
                        <table class="table table-hover table-striped align-middle">
                            <thead class="table-dark">
                                <tr>
                                    <th><i class="bi bi-person"></i> Nombre</th>
                                    <th><i class="bi bi-envelope"></i> Email</th>
                                    <th><i class="bi bi-droplet"></i> Tipo Sangre</th>
                                    <th><i class="bi bi-exclamation-triangle"></i> Alergias</th>
                                    <th><i class="bi bi-file-medical"></i> Historial</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${patients.map(patient => {
                                    const user = UsersModule.getById(patient.userId);
                                    return `
                                        <tr>
                                            <td class="fw-semibold">${user?.name || 'N/A'}</td>
                                            <td>${user?.email || 'N/A'}</td>
                                            <td><span class="badge bg-danger">${patient.bloodType}</span></td>
                                            <td>${patient.allergies || 'Ninguna'}</td>
                                            <td><small class="text-muted">${(patient.medicalHistory || '').substring(0, 50)}...</small></td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : `
                    <div class="alert alert-info text-center py-5">
                        <i class="bi bi-info-circle fs-1"></i>
                        <p class="mt-3 mb-0">No tienes pacientes registrados aún.</p>
                    </div>
                `}
            </div>
        `;

        // Evento para volver
        const backBtn = DOMHelpers.byId('backFromDoctorPatients');
        if (backBtn) {
            DOMHelpers.on(backBtn, 'click', () => {
                // Simular click en el botÃ³n de "Mis Citas"
                const appointmentsBtn = DOMHelpers.queryAll('.nav-btn-doctor').find(btn => 
                    DOMHelpers.getAttr(btn, 'data-view') === 'my-appointments'
                );
                if (appointmentsBtn) {
                    appointmentsBtn.click();
                }
            });
        }
    };

    /**
     * Perfil del doctor con Bootstrap
     */
    const showDoctorProfile = (content) => {
        const currentUser = AuthModule.getCurrentUser();
        const doctor = DoctorsModule.getAll().find(d => d.userId === currentUser.id);

        content.innerHTML = `
            <div class="doctor-profile">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-person"></i> Mi Perfil</h2>
                    <button id="backToDoctorDashboard" class="btn btn-secondary">
                        <i class="bi bi-arrow-left"></i> Volver
                    </button>
                </div>
                <div class="card border-0 shadow-sm">
                    <div class="card-body">
                        <div class="row mb-3">
                            <div class="col-md-8">
                                <h5 class="card-title fw-bold mb-3">${currentUser.name}</h5>
                                <dl class="row">
                                    <dt class="col-sm-3"><i class="bi bi-envelope"></i> Email:</dt>
                                    <dd class="col-sm-9">${currentUser.email}</dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-card-text"></i> Cedula:</dt>
                                    <dd class="col-sm-9"><code>${currentUser.cedula}</code></dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-stethoscope"></i> Especialidad:</dt>
                                    <dd class="col-sm-9">${doctor?.specialty || 'N/A'}</dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-shield-check"></i> Licencia:</dt>
                                    <dd class="col-sm-9"><code>${doctor?.licenseNumber || 'N/A'}</code></dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-briefcase"></i> Experiencia:</dt>
                                    <dd class="col-sm-9">${doctor?.experience || 'N/A'} años</dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-telephone"></i> Teléfono:</dt>
                                    <dd class="col-sm-9">${doctor?.phone || currentUser.phone || 'N/A'}</dd>
                                </dl>
                            </div>
                            <div class="col-md-4 text-center">
                                <div class="mb-3">
                                    <div class="fs-1 text-primary mb-2">
                                        <i class="bi bi-person-circle"></i>
                                    </div>
                                    <h6>Estado</h6>
                                    <span class="badge ${doctor?.available ? 'bg-success' : 'bg-secondary'} p-2">
                                        ${doctor?.available ? 'Disponible' : 'No disponible'}
                                    </span>
                                </div>
                                ${doctor?.rating ? `
                                    <div>
                                        <h6>Calificación</h6>
                                        <div class="text-warning fs-5">
                                            ${'⭐'.repeat(Math.round(doctor.rating))}
                                        </div>
                                        <small class="text-muted">${doctor.totalReviews || 0} reseñas</small>
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Evento para volver al dashboard de doctor
        const backBtn = DOMHelpers.byId('backToDoctorDashboard');
        if (backBtn) {
            DOMHelpers.on(backBtn, 'click', () => {
                // Simular click en el botÃ³n de "Mis Citas"
                const appointmentsBtn = DOMHelpers.queryAll('.nav-btn-doctor').find(btn => 
                    DOMHelpers.getAttr(btn, 'data-view') === 'my-appointments'
                );
                if (appointmentsBtn) {
                    appointmentsBtn.click();
                }
            });
        }
    };

    /**
     * Cargar vista de paciente con Bootstrap
     */
    const loadPatientView = (content) => {
        content.innerHTML = `
            <div class="container-fluid py-4">
                <div class="row">
                    <!-- Sidebar de NavegaciÃ³n -->
                    <div class="col-lg-2 mb-4">
                        <div class="list-group sticky-lg-top">
                            <button class="list-group-item list-group-item-action active nav-btn-patient" data-view="appointments">
                                <i class="bi bi-calendar-check"></i> Mis Citas
                            </button>
                            <button class="list-group-item list-group-item-action nav-btn-patient" data-view="exams">
                                <i class="bi bi-clipboard-check"></i> Exámenes y Fórmulas
                            </button>
                            <button class="list-group-item list-group-item-action nav-btn-patient" data-view="medical-info">
                                <i class="bi bi-file-medical"></i> Información Médica
                            </button>
                            <button class="list-group-item list-group-item-action nav-btn-patient" data-view="profile">
                                <i class="bi bi-person"></i> Mi Perfil
                            </button>
                        </div>
                    </div>

                    <!-- Contenido Principal -->
                    <div class="col-lg-10">
                        <div id="patientContent"></div>
                    </div>
                </div>
            </div>
        `;

        showPatientAppointments(DOMHelpers.byId('patientContent'));

        DOMHelpers.queryAll('.nav-btn-patient').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                DOMHelpers.queryAll('.nav-btn-patient').forEach(b => DOMHelpers.removeClass(b, 'active'));
                DOMHelpers.addClass(e.target.closest('button'), 'active');

                const view = DOMHelpers.getAttr(e.target.closest('button'), 'data-view');
                const patientContent = DOMHelpers.byId('patientContent');
                switch (view) {
                    case 'appointments':
                        showPatientAppointments(patientContent);
                        break;
                    case 'exams':
                        showPatientExamsAndFormulas(patientContent);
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

    /**
     * Citas del paciente con Bootstrap
     */
    const showPatientAppointments = (content) => {
        const patientId = PatientsModule.getAll().find(p => p.userId === AuthModule.getCurrentUser().id)?.id;
        const appointments = patientId ? AppointmentsModule.getByPatient(patientId) : [];
        const confirmed = appointments.filter(a => a.status === 'confirmada').length;
        const pending = appointments.filter(a => a.status === 'pendiente').length;
        const completed = appointments.filter(a => a.status === 'completada').length;

        content.innerHTML = `
            <div class="patient-appointments">
                <!-- Header -->
                <div style="margin-bottom: 40px;">
                    <h2 style="font-size: 32px; font-weight: 700; color: #1a1a1a; margin-bottom: 8px;">
                        <i class="bi bi-calendar-check"></i> Mis Citas
                    </h2>
                    <p style="color: #999; margin: 0;">Visualiza y gestiona tus citas médicas</p>
                </div>

                <!-- Resumen rápido -->
                <div class="stats-container">
                    <div class="stat-card warning">
                        <div class="stat-card-header">
                            <div class="stat-card-title">Pendientes</div>
                            <div class="stat-card-icon warning"><i class="bi bi-hourglass-split"></i></div>
                        </div>
                        <div class="stat-number">${pending}</div>
                        <div class="stat-card-footer">Aguardando confirmación</div>
                    </div>

                    <div class="stat-card success">
                        <div class="stat-card-header">
                            <div class="stat-card-title">Confirmadas</div>
                            <div class="stat-card-icon success"><i class="bi bi-check-circle-fill"></i></div>
                        </div>
                        <div class="stat-number">${confirmed}</div>
                        <div class="stat-card-footer">Programadas</div>
                    </div>

                    <div class="stat-card info">
                        <div class="stat-card-header">
                            <div class="stat-card-title">Completadas</div>
                            <div class="stat-card-icon info"><i class="bi bi-check-all"></i></div>
                        </div>
                        <div class="stat-number">${completed}</div>
                        <div class="stat-card-footer">Finalizadas</div>
                    </div>
                </div>

                <!-- Lista de Citas -->
                <div class="dashboard-section" style="margin-top: 30px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                        <div class="dashboard-section-title" style="margin-bottom: 0;">
                            <i class="bi bi-list-check"></i> Listado de Citas
                        </div>
                        <button id="newAppointmentBtn" class="btn btn-primary" style="margin: 0; padding: 8px 16px; border-radius: 6px; font-size: 14px;">
                            <i class="bi bi-plus-circle"></i> Nueva Cita
                        </button>
                    </div>
                    <div id="appointmentsList" style="display: grid; gap: 16px;">
                        ${appointments.length > 0 ? '' : '<p style="color: #999; text-align: center; padding: 40px 20px;">No tienes citas programadas aún</p>'}
                    </div>
                </div>
            </div>
        `;

        const appointmentsList = DOMHelpers.byId('appointmentsList');
        if (appointments.length > 0) {
            appointmentsList.innerHTML = appointments.map(apt => {
                const doctor = DoctorsModule.getById(apt.doctorId);
                const doctorUser = UsersModule.getById(doctor?.userId);
                
                let statusClass = 'info';
                if (apt.status === 'pendiente') statusClass = 'warning';
                if (apt.status === 'confirmada') statusClass = 'success';
                if (apt.status === 'cancelada') statusClass = 'danger';

                return `
                    <div style="padding: 20px; background: white; border: 1px solid #f0f0f0; border-radius: 8px; border-left: 4px solid ${
                        statusClass === 'warning' ? '#ff9800' : 
                        statusClass === 'success' ? '#4caf50' : 
                        statusClass === 'danger' ? '#f44336' : '#2196f3'
                    };">
                        <div style="display: flex; justify-content: space-between; align-items: start;">
                            <div style="flex: 1;">
                                <p style="margin: 0 0 12px 0; font-size: 16px; font-weight: 700; color: #1a1a1a;">
                                    <i class="bi bi-hospital"></i> Dr. ${doctorUser?.name || 'Doctor'}
                                </p>
                                <p style="margin: 6px 0; color: #999; font-size: 13px;">
                                    <strong>Especialidad:</strong> ${doctor?.specialty || 'N/A'}
                                </p>
                                <p style="margin: 8px 0; color: #666; font-size: 14px;">
                                    <strong><i class="bi bi-calendar"></i></strong> ${apt.date} - ${apt.time}
                                </p>
                                <p style="margin: 8px 0; color: #666; font-size: 14px;">
                                    <strong><i class="bi bi-file-text"></i> Motivo:</strong> ${apt.reason}
                                </p>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 8px; align-items: end;">
                                <span class="badge-status ${statusClass}">${apt.status}</span>
                                ${apt.status === 'pendiente' ? `
                                    <button class="btn btn-sm btn-danger btn-cancel" data-id="${apt.id}" style="border-radius: 4px; padding: 6px 12px; font-size: 12px;">
                                        <i class="bi bi-x-circle"></i> Cancelar
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            DOMHelpers.queryAll('.btn-cancel').forEach(btn => {
                DOMHelpers.on(btn, 'click', (e) => {
                    const aptId = DOMHelpers.getAttr(e.target.closest('.btn-cancel'), 'data-id');
                    if (confirm('¿Desea cancelar esta cita?')) {
                        AppointmentsModule.cancel(aptId);
                        showPatientAppointments(content);
                    }
                });
            });
        }

        // Event listener para nueva cita
        DOMHelpers.on(
            DOMHelpers.byId('newAppointmentBtn'),
            'click',
            () => showNewAppointmentForm(content, patientId)
        );
    };

    /**
     * Formulario para nueva cita con Bootstrap
     */
    const showNewAppointmentForm = (content, patientId) => {
        const doctors = DoctorsModule.getAvailable();
        const specialties = DoctorsModule.getSpecialties();

        content.innerHTML = `
            <div class="appointment-form">
                <div class="card border-0 shadow-sm">
                    <div class="card-header bg-primary text-white">
                        <h5 class="mb-0"><i class="bi bi-calendar-plus"></i> Agendar Nueva Cita</h5>
                    </div>
                    <div class="card-body p-4">
                        <form id="appointmentForm" class="needs-validation" novalidate>
                            <!-- Especialidad -->
                            <div class="mb-3">
                                <label for="specialty" class="form-label fw-semibold">Especialidad <span class="text-danger">*</span></label>
                                <select id="specialty" class="form-select" name="specialty" required>
                                    <option value="">Seleccione una especialidad</option>
                                    ${specialties.map(s => `<option value="${s}">${s}</option>`).join('')}
                                </select>
                                <div class="form-text">Seleccione el tipo de especialidad que necesita</div>
                            </div>

                            <!-- Doctor -->
                            <div class="mb-3">
                                <label for="doctorId" class="form-label fw-semibold">Doctor <span class="text-danger">*</span></label>
                                <select id="doctorId" class="form-select" name="doctorId" required>
                                    <option value="">Seleccione un doctor</option>
                                    ${doctors.map(d => {
                                        const user = UsersModule.getById(d.userId);
                                        return `<option value="${d.id}">Dr. ${user?.name} - ${d.specialty}</option>`;
                                    }).join('')}
                                </select>
                                <div class="form-text">Seleccione el doctor con el que desea la consulta</div>
                            </div>

                            <!-- Fecha -->
                            <div class="mb-3">
                                <label for="date" class="form-label fw-semibold">Fecha <span class="text-danger">*</span></label>
                                <input type="date" id="date" class="form-control" name="date" required>
                                <div class="form-text">Seleccione la fecha de la cita</div>
                            </div>

                            <!-- Hora -->
                            <div class="mb-3">
                                <label for="time" class="form-label fw-semibold">Hora <span class="text-danger">*</span></label>
                                <input type="time" id="time" class="form-control" name="time" required>
                                <div class="form-text">Seleccione la hora para su cita</div>
                            </div>

                            <!-- Motivo -->
                            <div class="mb-4">
                                <label for="reason" class="form-label fw-semibold">Motivo de la Consulta <span class="text-danger">*</span></label>
                                <textarea id="reason" class="form-control" name="reason" rows="3" required placeholder="Describa el motivo de su consulta..."></textarea>
                                <div class="form-text">Proporcione detalles del motivo de su visita</div>
                            </div>

                            <!-- Botones -->
                            <div class="d-flex gap-2">
                                <button type="submit" class="btn btn-primary">
                                    <i class="bi bi-check-circle"></i> Agendar Cita
                                </button>
                                <button type="button" id="cancelBtn" class="btn btn-secondary">
                                    <i class="bi bi-x-circle"></i> Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;

        DOMHelpers.on(DOMHelpers.query('#appointmentForm'), 'submit', (e) => {
            e.preventDefault();

            const formData = {
                patientId: patientId,
                doctorId: DOMHelpers.query('#doctorId').value,
                date: DOMHelpers.query('#date').value,
                time: DOMHelpers.query('#time').value,
                reason: DOMHelpers.query('#reason').value,
                duration: 30,
                status: 'pendiente'
            };

            if (!formData.doctorId || !formData.date || !formData.time) {
                alert('Por favor complete todos los campos requeridos.');
                return;
            }

            if (AppointmentsModule.isDoctorAvailable(formData.doctorId, formData.date, formData.time)) {
                AppointmentsModule.create(formData);
                const successAlert = document.createElement('div');
                successAlert.className = 'alert alert-success alert-dismissible fade show';
                successAlert.innerHTML = `
                    <i class="bi bi-check-circle-fill"></i> Â¡Cita agendada exitosamente!
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                `;
                content.insertBefore(successAlert, content.firstChild);
                
                setTimeout(() => {
                    showPatientAppointments(content);
                }, 1500);
            } else {
                alert('El doctor no estÃ¡ disponible en ese horario. Por favor seleccione otro horario.');
            }
        });

        DOMHelpers.on(DOMHelpers.byId('cancelBtn'), 'click', () => {
            showPatientAppointments(content);
        });
    };

    /**
     * Exámenes y Fórmulas Médicas del Paciente
     */
    const showPatientExamsAndFormulas = (content, patientIdParam) => {
        const currentUser = AuthModule.getCurrentUser();
        
        // Find patientId: use parameter if provided, otherwise find from current user
        const patientId = patientIdParam || PatientsModule.getAll().find(p => p.userId === currentUser.id)?.id;
        const patient = patientId ? PatientsModule.getById(patientId) : null;
        const examsAndFormulas = patient?.examsAndFormulas || [];
        
        // Determine if current user can edit exams for this patient
        const canEditExams = currentUser.role === 'admin' || 
                            (currentUser.role === 'patient' && currentUser.id === patient?.userId);

        content.innerHTML = `
            <div class="patient-exams-formulas">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-clipboard-check"></i> Exámenes y Fórmulas Médicas</h2>
                    ${canEditExams ? `
                    <button id="addExamBtn" class="btn btn-primary">
                        <i class="bi bi-plus-circle"></i> Agregar Examen
                    </button>
                    ` : ''}
                </div>

                ${examsAndFormulas.length > 0 ? `
                    <div class="row">
                        ${examsAndFormulas.map((exam, index) => `
                            <div class="col-md-6 mb-3">
                                <div class="card border-0 shadow-sm h-100">
                                    <div class="card-header bg-primary text-white">
                                        <div class="d-flex justify-content-between align-items-center">
                                            <div>
                                                <h5 class="mb-0">${exam.type || 'Examen sin especificar'}</h5>
                                                <small class="text-white-50">${exam.date || 'Fecha no especificada'}</small>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="card-body">
                                        <p class="card-text">${exam.description || '<em class="text-muted">Sin descripción</em>'}</p>
                                        ${exam.doctor ? `<p class="card-text"><small class="text-muted"><strong>Doctor:</strong> ${exam.doctor}</small></p>` : ''}
                                    </div>
                                    <div class="card-footer bg-light">
                                        <button class="btn btn-sm btn-outline-primary btn-edit-exam" data-index="${index}" title="Editar">
                                            <i class="bi bi-pencil-square"></i> Editar
                                        </button>
                                        <button class="btn btn-sm btn-outline-danger btn-delete-exam" data-index="${index}" title="Eliminar">
                                            <i class="bi bi-trash"></i> Eliminar
                                        </button>
                                        <button class="btn btn-sm btn-outline-success btn-download-exam" data-index="${index}" title="Descargar">
                                            <i class="bi bi-download"></i> Descargar
                                        </button>
                                        <button class="btn btn-sm btn-outline-info btn-print-exam" data-index="${index}" title="Imprimir">
                                            <i class="bi bi-printer"></i> Imprimir
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : `
                    <div class="alert alert-info text-center py-5">
                        <i class="bi bi-info-circle fs-1"></i>
                        <p class="mt-3 mb-0">No hay exámenes o fórmulas registrados aún.</p>
                        ${canEditExams ? `<p class="mt-2"><button id="addExamBtnEmpty" class="btn btn-sm btn-outline-primary"><i class="bi bi-plus-circle"></i> Agregar el primer examen</button></p>` : ''}
                    </div>
                `}

                <!-- Modal para agregar/editar examen -->
                <div class="modal fade" id="examModal" tabindex="-1">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="examModalTitle">Agregar Examen</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                            </div>
                            <form id="examForm" class="needs-validation">
                                <div class="modal-body">
                                    <div class="mb-3">
                                        <label for="examType" class="form-label">Tipo de Examen/Fórmula *</label>
                                        <select id="examType" class="form-select" required>
                                            <option value="">Seleccionar tipo...</option>
                                            <option value="Análisis de Sangre">Análisis de Sangre</option>
                                            <option value="Radiografía">Radiografía</option>
                                            <option value="Ecografía">Ecografía</option>
                                            <option value="Tomografía">Tomografía Computarizada</option>
                                            <option value="Resonancia Magnética">Resonancia Magnética</option>
                                            <option value="Electrocardiograma">Electrocardiograma</option>
                                            <option value="Fórmula Médica">Fórmula Médica</option>
                                            <option value="Informe de Laboratorio">Informe de Laboratorio</option>
                                            <option value="Otro">Otro</option>
                                        </select>
                                    </div>
                                    <div class="mb-3">
                                        <label for="examDate" class="form-label">Fecha *</label>
                                        <input type="date" id="examDate" class="form-control" required>
                                    </div>
                                    <div class="mb-3">
                                        <label for="examDoctor" class="form-label">Doctor</label>
                                        <input type="text" id="examDoctor" class="form-control" placeholder="Nombre del doctor">
                                    </div>
                                    <div class="mb-3">
                                        <label for="examDescription" class="form-label">Descripción *</label>
                                        <textarea id="examDescription" class="form-control" rows="4" required placeholder="Ingresa los resultados del examen o detalles de la fórmula"></textarea>
                                    </div>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                                    <button type="submit" class="btn btn-primary">Guardar Examen</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Event listener para agregar examen
        if (canEditExams) {
            const addBtns = DOMHelpers.queryAll('#addExamBtn, #addExamBtnEmpty');
            addBtns.forEach(btn => {
                if (btn) {
                    DOMHelpers.on(btn, 'click', () => {
                        DOMHelpers.byId('examForm').reset();
                        DOMHelpers.byId('examModalTitle').innerText = 'Agregar Examen';
                        DOMHelpers.byId('examForm').dataset.mode = 'create';
                        const modal = new bootstrap.Modal(DOMHelpers.byId('examModal'));
                        modal.show();
                    });
                }
            });
        }

        // Event listeners para editar exámenes
        if (canEditExams) {
            DOMHelpers.queryAll('.btn-edit-exam').forEach(btn => {
                DOMHelpers.on(btn, 'click', (e) => {
                    const index = DOMHelpers.getAttr(e.target.closest('.btn-edit-exam'), 'data-index');
                    const exam = examsAndFormulas[index];
                    if (exam) {
                        DOMHelpers.byId('examType').value = exam.type || '';
                        DOMHelpers.byId('examDate').value = exam.date || '';
                        DOMHelpers.byId('examDoctor').value = exam.doctor || '';
                        DOMHelpers.byId('examDescription').value = exam.description || '';
                        DOMHelpers.byId('examModalTitle').innerText = 'Editar Examen';
                        DOMHelpers.byId('examForm').dataset.mode = 'edit';
                        DOMHelpers.byId('examForm').dataset.examIndex = index;
                        const modal = new bootstrap.Modal(DOMHelpers.byId('examModal'));
                        modal.show();
                    }
                });
            });
        }

        // Event listener para guardar examen
        if (canEditExams) {
            const examForm = DOMHelpers.byId('examForm');
            if (examForm) {
                DOMHelpers.on(examForm, 'submit', (e) => {
                    e.preventDefault();
                    const mode = DOMHelpers.getAttr(examForm, 'data-mode');
                    const examData = {
                        type: DOMHelpers.byId('examType').value,
                        date: DOMHelpers.byId('examDate').value,
                        doctor: DOMHelpers.byId('examDoctor').value,
                        description: DOMHelpers.byId('examDescription').value
                    };

                    if (patient && canEditExams) {
                        if (!patient.examsAndFormulas) {
                            patient.examsAndFormulas = [];
                        }

                        if (mode === 'create') {
                            patient.examsAndFormulas.push(examData);
                        } else {
                            const index = DOMHelpers.getAttr(examForm, 'data-examIndex');
                            patient.examsAndFormulas[index] = examData;
                        }

                        PatientsModule.update(patientId, { examsAndFormulas: patient.examsAndFormulas });
                    }

                    bootstrap.Modal.getInstance(DOMHelpers.byId('examModal')).hide();
                    showPatientExamsAndFormulas(content, patientIdParam);
                });
            }
        }

        // Event listeners para eliminar exámenes
        if (canEditExams) {
            DOMHelpers.queryAll('.btn-delete-exam').forEach(btn => {
                DOMHelpers.on(btn, 'click', (e) => {
                    const index = DOMHelpers.getAttr(e.target.closest('.btn-delete-exam'), 'data-index');
                    if (confirm('¿Está seguro de que desea eliminar este examen?')) {
                        if (patient) {
                            patient.examsAndFormulas.splice(index, 1);
                            PatientsModule.update(patientId, { examsAndFormulas: patient.examsAndFormulas });
                            showPatientExamsAndFormulas(content, patientIdParam);
                        }
                    }
                });
            });
        }
        // Event listeners para descargar exámenes
        DOMHelpers.queryAll('.btn-download-exam').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                const index = DOMHelpers.getAttr(e.target.closest('.btn-download-exam'), 'data-index');
                const exam = examsAndFormulas[index];
                
                if (exam) {
                    // Crear contenido del archivo
                    const fileContent = `EXAMEN/FÃ“RMULA MÉDICA\n\nTipo: ${exam.type}\nFecha: ${exam.date}\nDoctor: ${exam.doctor || 'No especificado'}\n\nDescripción:\n${exam.description}\n\n---\nDocumento generado desde Sistema de Gestión Hospitalaria\n${new Date().toLocaleString()}`;
                    
                    // Crear blob con UTF-8 correcto usando TextEncoder
                    const encoder = new TextEncoder();
                    const encodedContent = encoder.encode(fileContent);
                    const blob = new Blob([encodedContent], { type: 'text/plain;charset=utf-8' });
                    const link = document.createElement('a');
                    const url = URL.createObjectURL(blob);
                    link.setAttribute('href', url);
                    link.setAttribute('download', `${exam.type.replace(/\s+/g, '_')}_${exam.date || 'sin_fecha'}.txt`);
                    link.style.visibility = 'hidden';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                }
            });
        });

        // Event listeners para imprimir
        DOMHelpers.queryAll('.btn-print-exam').forEach(btn => {
            DOMHelpers.on(btn, 'click', (e) => {
                const index = DOMHelpers.getAttr(e.target.closest('.btn-print-exam'), 'data-index');
                const exam = examsAndFormulas[index];
                
                if (exam) {
                    const printWindow = window.open('', '', 'height=500,width=800');
                    printWindow.document.write(`
                        <html>
                            <head>
                                <title>Examen/Fórmula Médica</title>
                                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
                                <style>
                                    body { font-family: Arial, sans-serif; padding: 20px; }
                                    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #007bff; padding-bottom: 15px; }
                                    .content { margin-top: 20px; }
                                    .field { margin-bottom: 15px; }
                                    .field-label { font-weight: bold; color: #495057; }
                                    .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #dee2e6; font-size: 12px; color: #6c757d; }
                                </style>
                            </head>
                            <body>
                                <div class="header">
                                    <h1>Examen/Fórmula Médica</h1>
                                </div>
                                <div class="content">
                                    <div class="field">
                                        <span class="field-label">Tipo:</span> ${exam.type}
                                    </div>
                                    <div class="field">
                                        <span class="field-label">Fecha:</span> ${exam.date}
                                    </div>
                                    <div class="field">
                                        <span class="field-label">Doctor:</span> ${exam.doctor || 'No especificado'}
                                    </div>
                                    <div class="field" style="margin-top: 30px;">
                                        <span class="field-label">Descripción:</span>
                                        <div style="white-space: pre-wrap; margin-top: 10px;">${exam.description}</div>
                                    </div>
                                </div>
                                <div class="footer">
                                    <p>Documento generado desde Sistema de Gestión Hospitalaria</p>
                                    <p>${new Date().toLocaleString()}</p>
                                </div>
                            </body>
                        </html>
                    `);
                    printWindow.document.close();
                    setTimeout(() => {
                        printWindow.print();
                    }, 250);
                }
            });
        });
    };

    /**
     * Información mÃ©dica del paciente con Bootstrap
     */
    const showPatientMedicalInfo = (content) => {
        const patientId = PatientsModule.getAll().find(p => p.userId === AuthModule.getCurrentUser().id)?.id;
        const patient = patientId ? PatientsModule.getById(patientId) : null;

        content.innerHTML = `
            <div class="patient-medical-info">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-file-medical"></i> Información Médica</h2>
                    <button id="backFromMedicalInfo" class="btn btn-secondary">
                        <i class="bi bi-arrow-left"></i> Volver
                    </button>
                </div>
                ${patient ? `
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <div class="card border-0 shadow-sm">
                                <div class="card-header bg-primary text-white">
                                    <h5 class="mb-0"><i class="bi bi-droplet"></i> Datos Generales</h5>
                                </div>
                                <div class="card-body">
                                    <dl class="row">
                                        <dt class="col-sm-6">Tipo de Sangre:</dt>
                                        <dd class="col-sm-6">
                                            <span class="badge bg-danger fs-6">${patient.bloodType}</span>
                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6 mb-3">
                            <div class="card border-0 shadow-sm">
                                <div class="card-header bg-warning text-dark">
                                    <h5 class="mb-0"><i class="bi bi-exclamation-triangle"></i> Alergias</h5>
                                </div>
                                <div class="card-body">
                                    <p class="mb-0">${patient.allergies || '<em class="text-muted">Sin alergias registradas</em>'}</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-12 mb-3">
                            <div class="card border-0 shadow-sm">
                                <div class="card-header bg-info text-white">
                                    <h5 class="mb-0"><i class="bi bi-file-text"></i> Historial Médico</h5>
                                </div>
                                <div class="card-body">
                                    <p>${patient.medicalHistory || '<em class="text-muted">Sin historial registrado</em>'}</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-12">
                            <div class="card border-0 shadow-sm">
                                <div class="card-header bg-success text-white">
                                    <h5 class="mb-0"><i class="bi bi-capsule"></i> Medicamentos Actuales</h5>
                                </div>
                                <div class="card-body">
                                    <p>${patient.currentMedications || '<em class="text-muted">Sin medicamentos registrados</em>'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ` : `
                    <div class="alert alert-warning text-center py-5">
                        <i class="bi bi-exclamation-circle fs-1"></i>
                        <p class="mt-3 mb-0">Información médica no disponible.</p>
                    </div>
                `}
            </div>
        `;

        // Evento para volver
        const backBtn = DOMHelpers.byId('backFromMedicalInfo');
        if (backBtn) {
            DOMHelpers.on(backBtn, 'click', () => {
                // Simular click en el botÃ³n de "Mis Citas"
                const appointmentsBtn = DOMHelpers.queryAll('.nav-btn-patient').find(btn => 
                    DOMHelpers.getAttr(btn, 'data-view') === 'appointments'
                );
                if (appointmentsBtn) {
                    appointmentsBtn.click();
                }
            });
        }
    };

    /**
     * Perfil del paciente con Bootstrap
     */
    const showPatientProfile = (content) => {
        const currentUser = AuthModule.getCurrentUser();
        const patient = PatientsModule.getAll().find(p => p.userId === currentUser.id);

        content.innerHTML = `
            <div class="patient-profile">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-person"></i> Mi Perfil</h2>
                    <button id="backToPatientDashboard" class="btn btn-secondary">
                        <i class="bi bi-arrow-left"></i> Volver
                    </button>
                </div>
                <div class="card border-0 shadow-sm">
                    <div class="card-body">
                        <div class="row">
                            <div class="col-md-8">
                                <h5 class="card-title fw-bold mb-3">${currentUser.name}</h5>
                                <dl class="row">
                                    <dt class="col-sm-3"><i class="bi bi-envelope"></i> Email:</dt>
                                    <dd class="col-sm-9">${currentUser.email}</dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-card-text"></i> Cédula:</dt>
                                    <dd class="col-sm-9"><code>${currentUser.cedula}</code></dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-telephone"></i> Teléfono:</dt>
                                    <dd class="col-sm-9">${patient?.phone || currentUser.phone || 'N/A'}</dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-house"></i> Dirección:</dt>
                                    <dd class="col-sm-9">${patient?.address || 'N/A'}</dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-geo-alt"></i> Ciudad:</dt>
                                    <dd class="col-sm-9">${patient?.city || 'N/A'}</dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-shield-check"></i> Seguro:</dt>
                                    <dd class="col-sm-9">${patient?.insuranceProvider || 'N/A'}</dd>
                                    
                                    <dt class="col-sm-3"><i class="bi bi-file-earmark"></i> Póliza:</dt>
                                    <dd class="col-sm-9"><code>${patient?.insurancePolicyNumber || 'N/A'}</code></dd>
                                </dl>
                            </div>
                            <div class="col-md-4">
                                <div class="text-center">
                                    <div class="fs-1 text-success mb-3">
                                        <i class="bi bi-person-circle"></i>
                                    </div>
                                    <div class="badge bg-success p-3">
                                        Verificado
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Evento para volver al dashboard de paciente
        const backBtn = DOMHelpers.byId('backToPatientDashboard');
        if (backBtn) {
            DOMHelpers.on(backBtn, 'click', () => {
                // Simular click en el botÃ³n de "Mis Citas"
                const appointmentsBtn = DOMHelpers.queryAll('.nav-btn-patient').find(btn => 
                    DOMHelpers.getAttr(btn, 'data-view') === 'appointments'
                );
                if (appointmentsBtn) {
                    appointmentsBtn.click();
                }
            });
        }
    };

    return {
        init: init
    };
})();

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', App.init);



