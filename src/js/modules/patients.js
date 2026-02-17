/**
 * Patients Module - Gestión de pacientes del sistema
 */

const PatientsModule = (() => {
    const PATIENTS_KEY = 'patients';

    /**
     * Inicializar datos por defecto
     */
    const initializeDefaultData = () => {
        if (!StorageManager.get(PATIENTS_KEY)) {
            const defaultPatients = [
                {
                    id: '3',
                    userId: '3',
                    bloodType: 'O+',
                    allergies: 'Penicilina',
                    medicalHistory: 'Diabetes tipo 2',
                    emergencyContact: 'María García',
                    emergencyPhone: '3005555555',
                    address: 'Calle 10 #20-30',
                    city: 'Bogotá'
                }
            ];
            StorageManager.set(PATIENTS_KEY, defaultPatients);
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
         * Obtener todos los pacientes
         */
        getAll: () => {
            return StorageManager.get(PATIENTS_KEY, []);
        },

        /**
         * Obtener paciente por ID
         */
        getById: (id) => {
            const patients = StorageManager.get(PATIENTS_KEY, []);
            return patients.find(p => p.id === id);
        },

        /**
         * Crear nuevo paciente
         */
        create: (patientData) => {
            const patients = StorageManager.get(PATIENTS_KEY, []);
            const newPatient = {
                id: Date.now().toString(),
                ...patientData,
                created: new Date().toISOString()
            };

            patients.push(newPatient);
            StorageManager.set(PATIENTS_KEY, patients);
            return newPatient;
        },

        /**
         * Actualizar paciente
         */
        update: (id, updates) => {
            const patients = StorageManager.get(PATIENTS_KEY, []);
            const index = patients.findIndex(p => p.id === id);

            if (index !== -1) {
                patients[index] = { ...patients[index], ...updates };
                StorageManager.set(PATIENTS_KEY, patients);
                return patients[index];
            }

            return null;
        },

        /**
         * Eliminar paciente
         */
        delete: (id) => {
            const patients = StorageManager.get(PATIENTS_KEY, []);
            const filtered = patients.filter(p => p.id !== id);

            if (filtered.length < patients.length) {
                StorageManager.set(PATIENTS_KEY, filtered);
                return true;
            }

            return false;
        },

        /**
         * Obtener historial médico de un paciente
         */
        getMedicalHistory: (id) => {
            const patient = this.getById(id);
            return patient ? patient.medicalHistory : null;
        },

        /**
         * Actualizar información de contacto de emergencia
         */
        updateEmergencyContact: (id, contact) => {
            return this.update(id, {
                emergencyContact: contact.name,
                emergencyPhone: contact.phone
            });
        }
    };
})();
