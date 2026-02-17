/**
 * Doctors Module - Gestión de doctores del sistema
 */

const DoctorsModule = (() => {
    const DOCTORS_KEY = 'doctors';

    /**
     * Inicializar datos por defecto
     */
    const initializeDefaultData = () => {
        if (!StorageManager.get(DOCTORS_KEY)) {
            const defaultDoctors = [
                {
                    id: '2',
                    userId: '2',
                    specialty: 'Cardiología',
                    licenseNumber: 'LIC001',
                    phone: '3001234567',
                    experience: '15 años',
                    available: true,
                    schedule: {
                        monday: { start: '08:00', end: '17:00' },
                        wednesday: { start: '08:00', end: '17:00' },
                        friday: { start: '08:00', end: '17:00' }
                    }
                },
                {
                    id: '4',
                    userId: '4',
                    specialty: 'Medicina General',
                    licenseNumber: 'LIC002',
                    phone: '3005555555',
                    experience: '10 años',
                    available: true,
                    schedule: {
                        monday: { start: '08:00', end: '17:00' },
                        tuesday: { start: '08:00', end: '17:00' },
                        wednesday: { start: '08:00', end: '17:00' },
                        thursday: { start: '08:00', end: '17:00' },
                        friday: { start: '08:00', end: '17:00' }
                    }
                },
                {
                    id: '5',
                    userId: '5',
                    specialty: 'Odontología',
                    licenseNumber: 'LIC003',
                    phone: '3006666666',
                    experience: '12 años',
                    available: true,
                    schedule: {
                        monday: { start: '09:00', end: '18:00' },
                        tuesday: { start: '09:00', end: '18:00' },
                        wednesday: { start: '09:00', end: '18:00' },
                        thursday: { start: '09:00', end: '18:00' },
                        friday: { start: '09:00', end: '17:00' }
                    }
                },
                {
                    id: '6',
                    userId: '6',
                    specialty: 'Exámenes Médicos',
                    licenseNumber: 'LIC004',
                    phone: '3007777777',
                    experience: '8 años',
                    available: true,
                    schedule: {
                        monday: { start: '07:00', end: '17:00' },
                        tuesday: { start: '07:00', end: '17:00' },
                        wednesday: { start: '07:00', end: '17:00' },
                        thursday: { start: '07:00', end: '17:00' },
                        friday: { start: '07:00', end: '15:00' }
                    }
                },
                {
                    id: '7',
                    userId: '7',
                    specialty: 'Pediatría',
                    licenseNumber: 'LIC005',
                    phone: '3008888888',
                    experience: '13 años',
                    available: true,
                    schedule: {
                        monday: { start: '08:00', end: '17:00' },
                        wednesday: { start: '08:00', end: '17:00' },
                        thursday: { start: '08:00', end: '17:00' },
                        friday: { start: '08:00', end: '17:00' }
                    }
                },
                {
                    id: '8',
                    userId: '8',
                    specialty: 'Oftalmología',
                    licenseNumber: 'LIC006',
                    phone: '3009999999',
                    experience: '16 años',
                    available: true,
                    schedule: {
                        monday: { start: '08:00', end: '17:00' },
                        tuesday: { start: '08:00', end: '17:00' },
                        wednesday: { start: '08:00', end: '17:00' },
                        thursday: { start: '08:00', end: '17:00' },
                        friday: { start: '08:00', end: '17:00' }
                    }
                }
            ];
            StorageManager.set(DOCTORS_KEY, defaultDoctors);
        }
    };

    return {
        /**
         * Inicializar módulo
         */
        init: () => {
            initializeDefaultData();
        },

        /**
         * Obtener todos los doctores
         */
        getAll: () => {
            return StorageManager.get(DOCTORS_KEY, []);
        },

        /**
         * Obtener doctor por ID
         */
        getById: (id) => {
            const doctors = StorageManager.get(DOCTORS_KEY, []);
            return doctors.find(d => d.id === id);
        },

        /**
         * Obtener doctores por especialidad
         */
        getBySpecialty: (specialty) => {
            const doctors = StorageManager.get(DOCTORS_KEY, []);
            return doctors.filter(d => d.specialty === specialty);
        },

        /**
         * Obtener doctores disponibles
         */
        getAvailable: () => {
            const doctors = StorageManager.get(DOCTORS_KEY, []);
            return doctors.filter(d => d.available);
        },

        /**
         * Crear nuevo doctor
         */
        create: (doctorData) => {
            const doctors = StorageManager.get(DOCTORS_KEY, []);
            const newDoctor = {
                id: Date.now().toString(),
                ...doctorData,
                created: new Date().toISOString()
            };

            doctors.push(newDoctor);
            StorageManager.set(DOCTORS_KEY, doctors);
            return newDoctor;
        },

        /**
         * Actualizar doctor
         */
        update: (id, updates) => {
            const doctors = StorageManager.get(DOCTORS_KEY, []);
            const index = doctors.findIndex(d => d.id === id);

            if (index !== -1) {
                doctors[index] = { ...doctors[index], ...updates };
                StorageManager.set(DOCTORS_KEY, doctors);
                return doctors[index];
            }

            return null;
        },

        /**
         * Eliminar doctor
         */
        delete: (id) => {
            const doctors = StorageManager.get(DOCTORS_KEY, []);
            const filtered = doctors.filter(d => d.id !== id);

            if (filtered.length < doctors.length) {
                StorageManager.set(DOCTORS_KEY, filtered);
                return true;
            }

            return false;
        },

        /**
         * Obtener especialidades únicas
         */
        getSpecialties: () => {
            const doctors = StorageManager.get(DOCTORS_KEY, []);
            return [...new Set(doctors.map(d => d.specialty))];
        }
    };
})();
