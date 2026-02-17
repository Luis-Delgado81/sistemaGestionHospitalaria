/**
 * Validators Module - Validaciones comunes del sistema
 */

const Validators = (() => {
    return {
        /**
         * Validar email
         */
        email: (email) => {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return regex.test(email);
        },

        /**
         * Validar contraseña (mínimo 6 caracteres)
         */
        password: (password) => {
            return password && password.length >= 6;
        },

        /**
         * Validar que un campo no esté vacío
         */
        required: (value) => {
            return value && value.trim().length > 0;
        },

        /**
         * Validar número de cédula/documento
         */
        cedula: (cedula) => {
            return cedula && /^\d{8,10}$/.test(cedula);
        },

        /**
         * Validar teléfono
         */
        phone: (phone) => {
            return phone && /^[\d\s\-\+()]{10,}$/.test(phone);
        },

        /**
         * Validar fecha en formato YYYY-MM-DD
         */
        date: (date) => {
            return /^\d{4}-\d{2}-\d{2}$/.test(date) && !isNaN(Date.parse(date));
        },

        /**
         * Validar que sea una hora válida HH:MM
         */
        time: (time) => {
            return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(time);
        },

        /**
         * Validar objeto de usuario
         */
        user: (user) => {
            if (!user) return false;
            return (
                Validators.required(user.name) &&
                Validators.email(user.email) &&
                Validators.cedula(user.cedula) &&
                ['admin', 'doctor', 'patient'].includes(user.role)
            );
        }
    };
})();
