/**
 * Database Init Module - Inicialización y migración de datos
 * Garantiza que la estructura de datos sea consistente
 */

const DatabaseInit = (() => {
    const DB_VERSION_KEY = 'dbVersion';
    const CURRENT_VERSION = '1.0.0';

    /**
     * Validar estructura de usuario
     */
    const validateUserSchema = (user) => {
        return (
            user.id && typeof user.id === 'string' &&
            user.name && typeof user.name === 'string' &&
            user.email && Validators.email(user.email) &&
            user.cedula && Validators.cedula(user.cedula) &&
            ['admin', 'doctor', 'patient'].includes(user.role) &&
            user.created && typeof user.created === 'string'
        );
    };

    /**
     * Validar estructura de doctor
     */
    const validateDoctorSchema = (doctor) => {
        return (
            doctor.id && typeof doctor.id === 'string' &&
            doctor.userId && typeof doctor.userId === 'string' &&
            doctor.specialty && typeof doctor.specialty === 'string' &&
            doctor.licenseNumber && typeof doctor.licenseNumber === 'string'
        );
    };

    /**
     * Validar estructura de paciente
     */
    const validatePatientSchema = (patient) => {
        return (
            patient.id && typeof patient.id === 'string' &&
            patient.userId && typeof patient.userId === 'string' &&
            patient.bloodType && typeof patient.bloodType === 'string'
        );
    };

    /**
     * Validar estructura de cita
     */
    const validateAppointmentSchema = (appointment) => {
        return (
            appointment.id && typeof appointment.id === 'string' &&
            appointment.patientId && typeof appointment.patientId === 'string' &&
            appointment.doctorId && typeof appointment.doctorId === 'string' &&
            appointment.date && Validators.date(appointment.date) &&
            appointment.time && Validators.time(appointment.time) &&
            ['pendiente', 'confirmada', 'completada', 'cancelada'].includes(appointment.status)
        );
    };

    /**
     * Limpiar datos corruptos
     */
    const cleanupCorruptedData = () => {
        let cleanupLog = [];

        // Limpiar usuarios
        const users = StorageManager.get('users', []);
        const validUsers = users.filter(u => {
            if (!validateUserSchema(u)) {
                cleanupLog.push(`Usuario inválido removido: ${u.email}`);
                return false;
            }
            return true;
        });
        StorageManager.set('users', validUsers);

        // Limpiar doctores
        const doctors = StorageManager.get('doctors', []);
        const validDoctors = doctors.filter(d => {
            if (!validateDoctorSchema(d)) {
                cleanupLog.push(`Doctor inválido removido: ${d.id}`);
                return false;
            }
            return true;
        });
        StorageManager.set('doctors', validDoctors);

        // Limpiar pacientes
        const patients = StorageManager.get('patients', []);
        const validPatients = patients.filter(p => {
            if (!validatePatientSchema(p)) {
                cleanupLog.push(`Paciente inválido removido: ${p.id}`);
                return false;
            }
            return true;
        });
        StorageManager.set('patients', validPatients);

        // Limpiar citas
        const appointments = StorageManager.get('appointments', []);
        const validAppointments = appointments.filter(a => {
            if (!validateAppointmentSchema(a)) {
                cleanupLog.push(`Cita inválida removida: ${a.id}`);
                return false;
            }
            return true;
        });
        StorageManager.set('appointments', validAppointments);

        if (cleanupLog.length > 0) {
            console.warn('Datos corruptos encontrados y limpiados:', cleanupLog);
        }

        return cleanupLog;
    };

    /**
     * Exportar base de datos completa
     */
    const exportDatabase = () => {
        return {
            version: CURRENT_VERSION,
            exportDate: new Date().toISOString(),
            data: {
                users: StorageManager.get('users', []),
                doctors: StorageManager.get('doctors', []),
                patients: StorageManager.get('patients', []),
                appointments: StorageManager.get('appointments', []),
                doctorAvailability: StorageManager.get('doctorAvailability', []),
                scheduleTemplates: StorageManager.get('scheduleTemplates', {})
            }
        };
    };

    /**
     * Importar base de datos
     */
    const importDatabase = (exportData) => {
        if (exportData.version !== CURRENT_VERSION) {
            console.warn(`Versión de BD diferente: ${exportData.version}`);
        }

        // Validar antes de importar
        if (exportData.data.users) {
            const validUsers = exportData.data.users.filter(validateUserSchema);
            if (validUsers.length === exportData.data.users.length) {
                StorageManager.set('users', exportData.data.users);
            }
        }

        if (exportData.data.doctors) {
            const validDoctors = exportData.data.doctors.filter(validateDoctorSchema);
            if (validDoctors.length === exportData.data.doctors.length) {
                StorageManager.set('doctors', exportData.data.doctors);
            }
        }

        if (exportData.data.patients) {
            const validPatients = exportData.data.patients.filter(validatePatientSchema);
            if (validPatients.length === exportData.data.patients.length) {
                StorageManager.set('patients', exportData.data.patients);
            }
        }

        if (exportData.data.appointments) {
            const validAppointments = exportData.data.appointments.filter(validateAppointmentSchema);
            if (validAppointments.length === exportData.data.appointments.length) {
                StorageManager.set('appointments', exportData.data.appointments);
            }
        }

        if (exportData.data.doctorAvailability) {
            StorageManager.set('doctorAvailability', exportData.data.doctorAvailability);
        }

        if (exportData.data.scheduleTemplates) {
            StorageManager.set('scheduleTemplates', exportData.data.scheduleTemplates);
        }

        console.log('Base de datos importada correctamente');
    };

    /**
     * Obtener estadísticas de la base de datos
     */
    const getStatistics = () => {
        return {
            users: StorageManager.get('users', []).length,
            doctors: StorageManager.get('doctors', []).length,
            patients: StorageManager.get('patients', []).length,
            appointments: StorageManager.get('appointments', []).length,
            doctorAvailability: StorageManager.get('doctorAvailability', []).length,
            totalStorageSize: JSON.stringify(exportDatabase()).length + ' bytes',
            lastInitialized: StorageManager.get(DB_VERSION_KEY)
        };
    };

    /**
     * Resetear base de datos completamente
     */
    const reset = () => {
        if (confirm('¿Estás seguro de que deseas resetear la base de datos completa? Esta acción no se puede deshacer.')) {
            StorageManager.clear();
            console.log('Base de datos reseteada completamente');
            return true;
        }
        return false;
    };

    /**
     * Reparar referencias entre tablas
     */
    const repairReferences = () => {
        let repairLog = [];

        const users = StorageManager.get('users', []);
        const doctors = StorageManager.get('doctors', []);
        const patients = StorageManager.get('patients', []);
        const appointments = StorageManager.get('appointments', []);

        // Reparar doctores sin usuario válido
        const validDoctors = doctors.filter(d => {
            const userExists = users.some(u => u.id === d.userId);
            if (!userExists) {
                repairLog.push(`Doctor huérfano encontrado: ${d.id} (userId: ${d.userId})`);
                return false;
            }
            return true;
        });

        // Reparar pacientes sin usuario válido
        const validPatients = patients.filter(p => {
            const userExists = users.some(u => u.id === p.userId);
            if (!userExists) {
                repairLog.push(`Paciente huérfano encontrado: ${p.id} (userId: ${p.userId})`);
                return false;
            }
            return true;
        });

        // Reparar citas con doctor o paciente inválido
        const validAppointments = appointments.filter(a => {
            const doctorExists = doctors.some(d => d.id === a.doctorId);
            const patientExists = patients.some(p => p.id === a.patientId);

            if (!doctorExists) {
                repairLog.push(`Cita con doctor inválido: ${a.id}`);
                return false;
            }
            if (!patientExists) {
                repairLog.push(`Cita con paciente inválido: ${a.id}`);
                return false;
            }
            return true;
        });

        StorageManager.set('doctors', validDoctors);
        StorageManager.set('patients', validPatients);
        StorageManager.set('appointments', validAppointments);

        if (repairLog.length > 0) {
            console.log('Reparación completada:', repairLog);
        }

        return {
            success: true,
            itemsRepaired: repairLog.length,
            log: repairLog
        };
    };

    return {
        /**
         * Inicializar la base de datos
         */
        init: () => {
            console.log('🗄️ Inicializando base de datos...');

            // Limpiar datos corruptos
            cleanupCorruptedData();

            // Reparar referencias
            repairReferences();

            // Marcar versión
            StorageManager.set(DB_VERSION_KEY, {
                version: CURRENT_VERSION,
                initialized: new Date().toISOString()
            });

            console.log('✅ Base de datos inicializada correctamente');
        },

        exportDatabase: exportDatabase,
        importDatabase: importDatabase,
        getStatistics: getStatistics,
        reset: reset,
        repairReferences: repairReferences,
        cleanupCorruptedData: cleanupCorruptedData,

        /**
         * Validar integridad de la base de datos
         */
        validateIntegrity: () => {
            const users = StorageManager.get('users', []);
            const doctors = StorageManager.get('doctors', []);
            const patients = StorageManager.get('patients', []);
            const appointments = StorageManager.get('appointments', []);

            let issues = [];

            // Validar usuarios
            users.forEach(u => {
                if (!validateUserSchema(u)) {
                    issues.push(`Usuario inválido: ${u.id}`);
                }
            });

            // Validar doctores
            doctors.forEach(d => {
                if (!validateDoctorSchema(d)) {
                    issues.push(`Doctor inválido: ${d.id}`);
                }
                if (!users.some(u => u.id === d.userId)) {
                    issues.push(`Doctor sin usuario: ${d.id}`);
                }
            });

            // Validar pacientes
            patients.forEach(p => {
                if (!validatePatientSchema(p)) {
                    issues.push(`Paciente inválido: ${p.id}`);
                }
                if (!users.some(u => u.id === p.userId)) {
                    issues.push(`Paciente sin usuario: ${p.id}`);
                }
            });

            // Validar citas
            appointments.forEach(a => {
                if (!validateAppointmentSchema(a)) {
                    issues.push(`Cita inválida: ${a.id}`);
                }
                if (!doctors.some(d => d.id === a.doctorId)) {
                    issues.push(`Cita con doctor inválido: ${a.id}`);
                }
                if (!patients.some(p => p.id === a.patientId)) {
                    issues.push(`Cita con paciente inválido: ${a.id}`);
                }
            });

            return {
                isValid: issues.length === 0,
                issues: issues,
                summary: `${issues.length} problemas encontrados`
            };
        }
    };
})();
