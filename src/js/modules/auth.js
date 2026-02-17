const AuthModule = (() => {
    const CURRENT_USER_KEY = 'currentUser';
    const USERS_KEY = 'users';

    // NO inicializar currentUser aquí aún
    let currentUser = null;

    /**
     * Inicializar datos por defecto si no existen
     */
    const initializeDefaultData = () => {
        // Verificar si ya existen usuarios
        const existingUsers = StorageManager.get(USERS_KEY, []);
        if (existingUsers.length > 0) {
            console.log('✅ Usuarios existentes encontrados, no se sobrescriben');
            return;
        }

        const defaultUsers = [
            {
                id: '1',
                name: 'Admin Sistema',
                email: 'admin@hospital.com',
                password: 'admin123',
                cedula: '12345678',
                role: 'admin',
                created: new Date().toISOString()
            },
            {
                id: '2',
                name: 'Dr. Juan Pérez',
                email: 'juan@hospital.com',
                password: 'doctor123',
                cedula: '87654321',
                role: 'doctor',
                specialty: 'Cardiología',
                phone: '3001234567',
                created: new Date().toISOString()
            },
            {
                id: '3',
                name: 'Paciente Carlos',
                email: 'carlos@email.com',
                password: 'paciente123',
                cedula: '11111111',
                role: 'patient',
                phone: '3009876543',
                created: new Date().toISOString()
            },
            {
                id: '4',
                name: 'Dra. María García',
                email: 'maria@hospital.com',
                password: 'doctor123',
                cedula: '99999999',
                role: 'doctor',
                specialty: 'Medicina General',
                phone: '3005555555',
                created: new Date().toISOString()
            },
            {
                id: '5',
                name: 'Dr. Roberto López',
                email: 'roberto@hospital.com',
                password: 'doctor123',
                cedula: '88888888',
                role: 'doctor',
                specialty: 'Odontología',
                phone: '3006666666',
                created: new Date().toISOString()
            },
            {
                id: '6',
                name: 'Dra. Ana Martínez',
                email: 'ana@hospital.com',
                password: 'doctor123',
                cedula: '77777777',
                role: 'doctor',
                specialty: 'Exámenes Médicos',
                phone: '3007777777',
                created: new Date().toISOString()
            },
            {
                id: '7',
                name: 'Dr. Luis Rodríguez',
                email: 'luis@hospital.com',
                password: 'doctor123',
                cedula: '66666666',
                role: 'doctor',
                specialty: 'Pediatría',
                phone: '3008888888',
                created: new Date().toISOString()
            },
            {
                id: '8',
                name: 'Dra. Patricia Sánchez',
                email: 'patricia@hospital.com',
                password: 'doctor123',
                cedula: '55555555',
                role: 'doctor',
                specialty: 'Oftalmología',
                phone: '3009999999',
                created: new Date().toISOString()
            }
        ];
        StorageManager.set(USERS_KEY, defaultUsers);
        console.log('✅ Usuarios por defecto creados');
    };

    return {
        /**
         * Inicializar módulo de autenticación
         */
        init: () => {
            // PRIMERO: Crear usuarios por defecto
            initializeDefaultData();
            
            // DESPUÉS: Cargar usuario actual de sesión
            currentUser = StorageManager.get(CURRENT_USER_KEY);
            
            if (currentUser) {
                console.log('✅ Sesión activa:', currentUser.name);
            } else {
                console.log('ℹ️ No hay sesión activa');
            }
        },

        /**
         * Login del usuario
         * @param {string} email
         * @param {string} password
         * @returns {Object|null} Usuario autenticado o null
         */
        login: (email, password) => {
            if (!Validators.email(email) || !Validators.password(password)) {
                console.warn('❌ Email o contraseña inválidos');
                return null;
            }

            const users = StorageManager.get(USERS_KEY, []);
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                const { password, ...userWithoutPassword } = user;
                currentUser = userWithoutPassword;
                StorageManager.set(CURRENT_USER_KEY, currentUser);
                console.log('✅ Login exitoso:', user.name);
                return currentUser;
            }

            console.warn('❌ Credenciales inválidas');
            return null;
        },

        /**
         * Logout del usuario
         */
        logout: () => {
            currentUser = null;
            StorageManager.remove(CURRENT_USER_KEY);
            console.log('✅ Logout exitoso');
        },

        /**
         * Obtener usuario actual
         */
        getCurrentUser: () => {
            return currentUser;
        },

        /**
         * Verificar si usuario está autenticado
         */
        isAuthenticated: () => {
            return currentUser !== null && currentUser !== undefined;
        },

        /**
         * Verificar si usuario tiene un rol específico
         */
        hasRole: (role) => {
            return currentUser && currentUser.role === role;
        },

        /**
         * Verificar si usuario tiene uno de varios roles
         */
        hasAnyRole: (...roles) => {
            return currentUser && roles.includes(currentUser.role);
        },

        /**
         * Registrar nuevo usuario
         */
        register: (userData) => {
            if (!Validators.user(userData)) {
                console.warn('❌ Datos de usuario inválidos');
                return null;
            }

            const users = StorageManager.get(USERS_KEY, []);
            const exists = users.some(u => u.email === userData.email);

            if (exists) {
                console.warn('❌ El email ya existe');
                return null;
            }

            const newUser = {
                id: Date.now().toString(),
                ...userData,
                created: new Date().toISOString()
            };

            users.push(newUser);
            StorageManager.set(USERS_KEY, users);
            console.log('✅ Usuario registrado:', newUser.email);
            return newUser;
        },

        /**
         * MÉTODO DE DEBUG: Ver todos los usuarios
         */
        getAllUsers: () => {
            return StorageManager.get(USERS_KEY, []);
        },

        /**
         * MÉTODO DE DEBUG: Resetear datos
         */
        resetData: () => {
            StorageManager.remove(USERS_KEY);
            StorageManager.remove(CURRENT_USER_KEY);
            currentUser = null;
            initializeDefaultData();
            console.log('🔄 Datos reseteados');
        }
    };
})();