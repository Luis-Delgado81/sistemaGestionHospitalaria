/**
 * Configuración Global del Sistema
 */

const CONFIG = {
    // Información de la aplicación
    APP: {
        NAME: 'Sistema de Gestión Hospitalaria',
        VERSION: '1.0.0',
        DESCRIPTION: 'Sistema completo de gestión hospitalaria frontend'
    },

    // Configuración de autenticación
    AUTH: {
        SESSION_TIMEOUT: 3600000, // 1 hora en milisegundos
        MIN_PASSWORD_LENGTH: 6,
        PASSWORD_RESET_TOKEN_EXPIRY: 15 * 60 * 1000 // 15 minutos
    },

    // Roles disponibles
    ROLES: {
        ADMIN: 'admin',
        DOCTOR: 'doctor',
        PATIENT: 'patient'
    },

    // Estados de citas
    APPOINTMENT_STATUS: {
        PENDING: 'pendiente',
        CONFIRMED: 'confirmada',
        COMPLETED: 'completada',
        CANCELLED: 'cancelada'
    },

    // Formatos
    FORMATS: {
        DATE: 'YYYY-MM-DD',
        TIME: 'HH:MM',
        DATETIME: 'YYYY-MM-DD HH:MM'
    },

    // Mensajes
    MESSAGES: {
        SUCCESS: {
            LOGIN: 'Bienvenido al sistema',
            LOGOUT: 'Ha cerrado sesión correctamente',
            CREATE: 'Registro creado exitosamente',
            UPDATE: 'Registro actualizado exitosamente',
            DELETE: 'Registro eliminado correctamente',
            APPOINTMENT_CREATED: 'Cita agendada correctamente'
        },
        ERROR: {
            INVALID_CREDENTIALS: 'Email y/o contraseña incorrectos',
            INVALID_EMAIL: 'Email no válido',
            INVALID_PASSWORD: 'Contraseña muy corta',
            USER_EXISTS: 'El usuario ya existe',
            DOCTOR_UNAVAILABLE: 'El doctor no está disponible en ese horario',
            INVALID_DATE: 'Fecha no válida',
            REQUIRED_FIELD: 'Este campo es obligatorio'
        }
    },

    // Especialidades médicas
    SPECIALTIES: [
        'Cardiología',
        'Dermatología',
        'Oftalmología',
        'Otorrinolaringología',
        'Pediatría',
        'Psicología',
        'Neurología',
        'Orthopedia',
        'Gastroenterología',
        'Pneumología'
    ],

    // Tipos de sangre
    BLOOD_TYPES: [
        'O+', 'O-',
        'A+', 'A-',
        'B+', 'B-',
        'AB+', 'AB-'
    ],

    // Horarios por defecto
    DEFAULT_HOURS: {
        START: '08:00',
        END: '17:00',
        SLOT_DURATION: 30 // minutos
    },

    // Validación
    VALIDATION: {
        CEDULA_MIN_LENGTH: 8,
        CEDULA_MAX_LENGTH: 10,
        PHONE_MIN_LENGTH: 10,
        EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },

    // Colores por estado
    COLORS: {
        PRIMARY: '#667eea',
        SECONDARY: '#764ba2',
        SUCCESS: '#4CAF50',
        WARNING: '#ff9800',
        ERROR: '#f44336',
        INFO: '#2196F3'
    }
};

// Validar configuración en tiempo de carga
console.log(`${CONFIG.APP.NAME} v${CONFIG.APP.VERSION} - Cargado correctamente`);
