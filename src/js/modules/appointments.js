/**
 * Appointments Module - Gestión de citas médicas
 */

const AppointmentsModule = (() => {
    const APPOINTMENTS_KEY = 'appointments';

    /**
     * Inicializar datos por defecto
     */
    const initializeDefaultData = () => {
        if (!StorageManager.get(APPOINTMENTS_KEY)) {
            const defaultAppointments = [
                {
                    id: '1',
                    patientId: '3',
                    doctorId: '2',
                    date: '2026-02-15',
                    time: '10:00',
                    reason: 'Revisión general',
                    status: 'confirmada',
                    notes: '',
                    created: new Date().toISOString()
                }
            ];
            StorageManager.set(APPOINTMENTS_KEY, defaultAppointments);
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
         * Obtener todas las citas
         */
        getAll: () => {
            return StorageManager.get(APPOINTMENTS_KEY, []);
        },

        /**
         * Obtener cita por ID
         */
        getById: (id) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return appointments.find(a => a.id === id);
        },

        /**
         * Obtener citas de un paciente
         */
        getByPatient: (patientId) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return appointments.filter(a => a.patientId === patientId);
        },

        /**
         * Obtener citas de un doctor
         */
        getByDoctor: (doctorId) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return appointments.filter(a => a.doctorId === doctorId);
        },

        /**
         * Obtener citas por fecha
         */
        getByDate: (date) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return appointments.filter(a => a.date === date);
        },

        /**
         * Obtener citas por estado
         */
        getByStatus: (status) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return appointments.filter(a => a.status === status);
        },

        /**
         * Crear nueva cita
         */
        create: (appointmentData) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            const newAppointment = {
                id: Date.now().toString(),
                status: 'pendiente',
                ...appointmentData,
                created: new Date().toISOString()
            };

            appointments.push(newAppointment);
            StorageManager.set(APPOINTMENTS_KEY, appointments);
            return newAppointment;
        },

        /**
         * Actualizar cita
         */
        update: (id, updates) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            const index = appointments.findIndex(a => a.id === id);

            if (index !== -1) {
                appointments[index] = { ...appointments[index], ...updates };
                StorageManager.set(APPOINTMENTS_KEY, appointments);
                return appointments[index];
            }

            return null;
        },

        /**
         * Cancelar cita
         */
        cancel: (id) => {
            return this.update(id, { status: 'cancelada' });
        },

        /**
         * Confirmar cita
         */
        confirm: (id) => {
            return this.update(id, { status: 'confirmada' });
        },

        /**
         * Completar cita
         */
        complete: (id) => {
            return this.update(id, { status: 'completada' });
        },

        /**
         * Eliminar cita
         */
        delete: (id) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            const filtered = appointments.filter(a => a.id !== id);

            if (filtered.length < appointments.length) {
                StorageManager.set(APPOINTMENTS_KEY, filtered);
                return true;
            }

            return false;
        },

        /**
         * Obtener citas por doctor y fecha
         */
        getByDoctorAndDate: (doctorId, date) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return appointments.filter(a =>
                a.doctorId === doctorId &&
                a.date === date &&
                a.status !== 'cancelada'
            );
        },

        /**
         * Verificar disponibilidad del doctor
         */
        isDoctorAvailable: (doctorId, date, time) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return !appointments.some(a =>
                a.doctorId === doctorId &&
                a.date === date &&
                a.time === time &&
                a.status !== 'cancelada'
            );
        },

        /**
         * Obtener citas entre dos fechas
         */
        getByDateRange: (startDate, endDate) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return appointments.filter(a =>
                a.date >= startDate &&
                a.date <= endDate &&
                a.status !== 'cancelada'
            ).sort((a, b) => {
                if (a.date !== b.date) return new Date(a.date) - new Date(b.date);
                return a.time.localeCompare(b.time);
            });
        },

        /**
         * Obtener citas atrasadas (pasadas y no completadas)
         */
        getOverdueAppointments: () => {
            const today = new Date().toISOString().split('T')[0];
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return appointments.filter(a =>
                a.date < today &&
                a.status !== 'completada' &&
                a.status !== 'cancelada'
            );
        },

        /**
         * Buscar citas por término
         */
        search: (term) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            const lowerTerm = term.toLowerCase();

            return appointments.filter(a => {
                const patient = PatientsModule.getById(a.patientId);
                const doctor = DoctorsModule.getById(a.doctorId);
                const patientUser = patient ? UsersModule.getById(patient.userId) : null;
                const doctorUser = doctor ? UsersModule.getById(doctor.userId) : null;

                return (
                    a.id.includes(term) ||
                    (patientUser && patientUser.name.toLowerCase().includes(lowerTerm)) ||
                    (doctorUser && doctorUser.name.toLowerCase().includes(lowerTerm)) ||
                    a.reason.toLowerCase().includes(lowerTerm) ||
                    a.date.includes(term)
                );
            });
        },

        /**
         * Obtener historial de citas de un paciente
         */
        getPatientHistory: (patientId) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return appointments
                .filter(a => a.patientId === patientId)
                .sort((a, b) => new Date(b.date) - new Date(a.date));
        },

        /**
         * Obtener citas completadas de un doctor
         */
        getDoctorCompleted: (doctorId) => {
            const appointments = StorageManager.get(APPOINTMENTS_KEY, []);
            return appointments.filter(a =>
                a.doctorId === doctorId &&
                a.status === 'completada'
            );
        },

        /**
         * Calificar cita (agregar calificación)
         */
        rateAppointment: (id, rating, comment) => {
            if (rating < 1 || rating > 5) {
                console.error('La calificación debe estar entre 1 y 5');
                return null;
            }

            return this.update(id, {
                rating: rating,
                comment: comment,
                ratedAt: new Date().toISOString()
            });
        },

        /**
         * Agregar notas a una cita
         */
        addNotes: (id, notes) => {
            return this.update(id, {
                notes: notes,
                updatedAt: new Date().toISOString()
            });
        }
    };
})();
