/**
 * Users Module - Gestión de usuarios del sistema
 */

const UsersModule = (() => {
    const USERS_KEY = 'users';

    return {
        /**
         * Obtener todos los usuarios
         */
        getAll: () => {
            return StorageManager.get(USERS_KEY, []);
        },

        /**
         * Obtener usuario por ID
         */
        getById: (id) => {
            const users = StorageManager.get(USERS_KEY, []);
            return users.find(u => u.id === id);
        },

        /**
         * Obtener usuarios por rol
         */
        getByRole: (role) => {
            const users = StorageManager.get(USERS_KEY, []);
            return users.filter(u => u.role === role);
        },

        /**
         * Obtener doctores
         */
        getDoctors: () => {
            return this.getByRole('doctor');
        },

        /**
         * Obtener pacientes
         */
        getPatients: () => {
            return this.getByRole('patient');
        },

        /**
         * Crear nuevo usuario
         */
        create: (userData) => {
            const users = StorageManager.get(USERS_KEY, []);
            const newUser = {
                id: Date.now().toString(),
                ...userData,
                created: new Date().toISOString()
            };

            users.push(newUser);
            StorageManager.set(USERS_KEY, users);
            return newUser;
        },

        /**
         * Actualizar usuario
         */
        update: (id, updates) => {
            const users = StorageManager.get(USERS_KEY, []);
            const index = users.findIndex(u => u.id === id);

            if (index !== -1) {
                users[index] = { ...users[index], ...updates };
                StorageManager.set(USERS_KEY, users);
                return users[index];
            }

            return null;
        },

        /**
         * Eliminar usuario
         */
        delete: (id) => {
            const users = StorageManager.get(USERS_KEY, []);
            const filtered = users.filter(u => u.id !== id);

            if (filtered.length < users.length) {
                StorageManager.set(USERS_KEY, filtered);
                return true;
            }

            return false;
        },

        /**
         * Buscar usuarios por término
         */
        search: (term) => {
            const users = StorageManager.get(USERS_KEY, []);
            const lowerTerm = term.toLowerCase();

            return users.filter(u =>
                u.name.toLowerCase().includes(lowerTerm) ||
                u.email.toLowerCase().includes(lowerTerm) ||
                u.cedula.includes(term)
            );
        },

        /**
         * Cambiar contraseña
         */
        changePassword: (id, newPassword) => {
            if (!Validators.password(newPassword)) {
                return false;
            }

            return this.update(id, { password: newPassword }) !== null;
        }
    };
})();
