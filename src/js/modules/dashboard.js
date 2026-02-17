/**
 * Dashboard Module - Estadísticas y reportes del sistema
 */

const DashboardModule = (() => {
    return {
        /**
         * Obtener estadísticas generales
         */
        getGeneralStats: () => {
            const users = UsersModule.getAll();
            const doctors = DoctorsModule.getAll();
            const patients = PatientsModule.getAll();
            const appointments = AppointmentsModule.getAll();

            return {
                totalUsers: users.length,
                totalDoctors: doctors.length,
                totalPatients: patients.length,
                totalAppointments: appointments.length,
                totalAdmins: users.filter(u => u.role === 'admin').length
            };
        },

        /**
         * Obtener estadísticas de citas
         */
        getAppointmentStats: () => {
            const appointments = AppointmentsModule.getAll();

            return {
                total: appointments.length,
                confirmed: appointments.filter(a => a.status === 'confirmada').length,
                pending: appointments.filter(a => a.status === 'pendiente').length,
                completed: appointments.filter(a => a.status === 'completada').length,
                cancelled: appointments.filter(a => a.status === 'cancelada').length
            };
        },

        /**
         * Obtener citas próximas
         */
        getUpcomingAppointments: (days = 7) => {
            const appointments = AppointmentsModule.getAll();
            const today = new Date();
            const futureDate = new Date(today.getTime() + days * 24 * 60 * 60 * 1000);

            return appointments.filter(a => {
                const appointmentDate = new Date(a.date);
                return appointmentDate >= today && appointmentDate <= futureDate;
            }).sort((a, b) => new Date(a.date) - new Date(b.date));
        },

        /**
         * Obtener especialidades con más demanda
         */
        getTopSpecialties: () => {
            const appointments = AppointmentsModule.getAll();
            const doctors = DoctorsModule.getAll();
            const specialtyCount = {};

            appointments.forEach(apt => {
                const doctor = doctors.find(d => d.id === apt.doctorId);
                if (doctor) {
                    specialtyCount[doctor.specialty] = (specialtyCount[doctor.specialty] || 0) + 1;
                }
            });

            return Object.entries(specialtyCount)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5);
        },

        /**
         * Obtener doctores más activos
         */
        getTopDoctors: () => {
            const appointments = AppointmentsModule.getAll();
            const doctors = DoctorsModule.getAll();
            const doctorCount = {};

            appointments.forEach(apt => {
                doctorCount[apt.doctorId] = (doctorCount[apt.doctorId] || 0) + 1;
            });

            return Object.entries(doctorCount)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([doctorId, count]) => {
                    const doctor = doctors.find(d => d.id === doctorId);
                    return { doctor, appointments: count };
                });
        },

        /**
         * Obtener actividad del sistema
         */
        getSystemActivity: (days = 30) => {
            const users = UsersModule.getAll();
            const doctors = DoctorsModule.getAll();
            const patients = PatientsModule.getAll();
            const appointments = AppointmentsModule.getAll();

            return {
                lastUsersCreated: users.slice(-5).reverse(),
                lastDoctorsCreated: doctors.slice(-5).reverse(),
                lastPatientsCreated: patients.slice(-5).reverse(),
                lastAppointments: appointments.slice(-10).reverse()
            };
        }
    };
})();
