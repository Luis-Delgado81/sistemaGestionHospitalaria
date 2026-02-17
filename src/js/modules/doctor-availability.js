/**
 * Doctor Availability Module - Gestión de disponibilidad y horarios
 * Maneja slots horarios, días disponibles y validación de citas
 */

const DoctorAvailabilityModule = (() => {
    const AVAILABILITY_KEY = 'doctorAvailability';
    const SCHEDULE_TEMPLATES_KEY = 'scheduleTemplates';

    // Días de la semana
    const DAYS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];

    /**
     * Inicializar disponibilidad por defecto
     */
    const initializeDefaultSchedules = () => {
        if (!StorageManager.get(AVAILABILITY_KEY)) {
            const defaultAvailability = [
                {
                    id: 'avail_1',
                    doctorId: '2', // Dr. Juan Pérez
                    day: 'lunes',
                    dayNumber: 1,
                    startTime: '08:00',
                    endTime: '17:00',
                    slotDuration: 30, // minutos
                    isActive: true,
                    maxPatients: 20
                },
                {
                    id: 'avail_2',
                    doctorId: '2',
                    day: 'miercoles',
                    dayNumber: 3,
                    startTime: '08:00',
                    endTime: '17:00',
                    slotDuration: 30,
                    isActive: true,
                    maxPatients: 20
                },
                {
                    id: 'avail_3',
                    doctorId: '2',
                    day: 'viernes',
                    dayNumber: 5,
                    startTime: '09:00',
                    endTime: '16:00',
                    slotDuration: 30,
                    isActive: true,
                    maxPatients: 15
                }
            ];
            StorageManager.set(AVAILABILITY_KEY, defaultAvailability);
        }

        // Plantillas de horarios reutilizables
        if (!StorageManager.get(SCHEDULE_TEMPLATES_KEY)) {
            const templates = {
                standard: {
                    name: 'Horario Estándar',
                    days: ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'],
                    startTime: '08:00',
                    endTime: '17:00',
                    slotDuration: 30,
                    maxPatients: 20
                },
                extended: {
                    name: 'Horario Extendido',
                    days: ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'],
                    startTime: '06:00',
                    endTime: '21:00',
                    slotDuration: 30,
                    maxPatients: 30
                },
                part_time: {
                    name: 'Medio Tiempo',
                    days: ['lunes', 'miercoles', 'viernes'],
                    startTime: '08:00',
                    endTime: '12:00',
                    slotDuration: 45,
                    maxPatients: 10
                }
            };
            StorageManager.set(SCHEDULE_TEMPLATES_KEY, templates);
        }
    };

    /**
     * Generar minutos entre dos horas
     */
    const timeToMinutes = (time) => {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    };

    /**
     * Convertir minutos a formato HH:MM
     */
    const minutesToTime = (minutes) => {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
    };

    /**
     * Generar slots horarios disponibles
     */
    const generateTimeSlots = (startTime, endTime, slotDuration) => {
        const slots = [];
        const startMin = timeToMinutes(startTime);
        const endMin = timeToMinutes(endTime);

        for (let min = startMin; min < endMin; min += slotDuration) {
            slots.push(minutesToTime(min));
        }

        return slots;
    };

    return {
        /**
         * Inicializar módulo
         */
        init: () => {
            initializeDefaultSchedules();
        },

        /**
         * Obtener disponibilidad de un doctor
         */
        getDoctorAvailability: (doctorId) => {
            const availability = StorageManager.get(AVAILABILITY_KEY, []);
            return availability.filter(a => a.doctorId === doctorId && a.isActive);
        },

        /**
         * Obtener disponibilidad para un día específico
         */
        getDayAvailability: (doctorId, day) => {
            const availability = StorageManager.get(AVAILABILITY_KEY, []);
            return availability.find(
                a => a.doctorId === doctorId && a.day === day && a.isActive
            );
        },

        /**
         * Obtener slots disponibles para una fecha y doctor
         */
        getAvailableSlots: (doctorId, date) => {
            // Obtener el día de la semana (0=domingo, 1=lunes, etc)
            const dateObj = new Date(date);
            const dayOfWeek = dateObj.getDay();
            const dayNames = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
            const dayName = dayNames[dayOfWeek];

            // Obtener disponibilidad del doctor para este día
            const dayAvail = this.getDayAvailability(doctorId, dayName);
            if (!dayAvail) return [];

            // Generar slots horarios
            const slots = generateTimeSlots(
                dayAvail.startTime,
                dayAvail.endTime,
                dayAvail.slotDuration
            );

            // Filtrar slots que ya tienen citas
            const appointments = AppointmentsModule.getByDoctorAndDate(doctorId, date);
            const bookedSlots = appointments.map(a => a.time);

            return slots.filter(slot => !bookedSlots.includes(slot));
        },

        /**
         * Verificar si un slot está disponible
         */
        isSlotAvailable: (doctorId, date, time) => {
            const availableSlots = this.getAvailableSlots(doctorId, date);
            return availableSlots.includes(time);
        },

        /**
         * Crear disponibilidad para un doctor
         */
        createAvailability: (doctorId, availabilityData) => {
            const availability = StorageManager.get(AVAILABILITY_KEY, []);

            // Validar que no exista ya para ese día
            const exists = availability.some(
                a => a.doctorId === doctorId && a.day === availabilityData.day
            );

            if (exists) {
                console.warn('Ya existe disponibilidad para este día');
                return null;
            }

            const newAvailability = {
                id: `avail_${Date.now()}`,
                doctorId: doctorId,
                ...availabilityData,
                isActive: true,
                created: new Date().toISOString()
            };

            availability.push(newAvailability);
            StorageManager.set(AVAILABILITY_KEY, availability);
            return newAvailability;
        },

        /**
         * Actualizar disponibilidad
         */
        updateAvailability: (availabilityId, updates) => {
            const availability = StorageManager.get(AVAILABILITY_KEY, []);
            const index = availability.findIndex(a => a.id === availabilityId);

            if (index !== -1) {
                availability[index] = { ...availability[index], ...updates };
                StorageManager.set(AVAILABILITY_KEY, availability);
                return availability[index];
            }

            return null;
        },

        /**
         * Eliminar disponibilidad (soft delete)
         */
        deleteAvailability: (availabilityId) => {
            return this.updateAvailability(availabilityId, { isActive: false });
        },

        /**
         * Obtener todas las disponibilidades activas
         */
        getAll: () => {
            const availability = StorageManager.get(AVAILABILITY_KEY, []);
            return availability.filter(a => a.isActive);
        },

        /**
         * Aplicar plantilla de horario a un doctor
         */
        applyTemplate: (doctorId, templateName) => {
            const templates = StorageManager.get(SCHEDULE_TEMPLATES_KEY, {});
            const template = templates[templateName];

            if (!template) {
                console.warn('Plantilla no encontrada');
                return false;
            }

            // Eliminar disponibilidades anteriores del doctor
            const availability = StorageManager.get(AVAILABILITY_KEY, []);
            const filtered = availability.filter(a => a.doctorId !== doctorId);

            // Crear nuevas disponibilidades según la plantilla
            const dayMap = {
                'lunes': 1, 'martes': 2, 'miercoles': 3,
                'jueves': 4, 'viernes': 5, 'sabado': 6, 'domingo': 0
            };

            template.days.forEach(day => {
                filtered.push({
                    id: `avail_${Date.now()}_${day}`,
                    doctorId: doctorId,
                    day: day,
                    dayNumber: dayMap[day],
                    startTime: template.startTime,
                    endTime: template.endTime,
                    slotDuration: template.slotDuration,
                    isActive: true,
                    maxPatients: template.maxPatients
                });
            });

            StorageManager.set(AVAILABILITY_KEY, filtered);
            return true;
        },

        /**
         * Obtener plantillas disponibles
         */
        getTemplates: () => {
            return StorageManager.get(SCHEDULE_TEMPLATES_KEY, {});
        },

        /**
         * Obtener horarios de un doctor en formato calendario
         */
        getDoctorScheduleCalendar: (doctorId, monthOffset = 0) => {
            const today = new Date();
            const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset);
            const year = currentMonth.getFullYear();
            const month = currentMonth.getMonth();

            const calendar = {};
            const daysInMonth = new Date(year, month + 1, 0).getDate();

            for (let day = 1; day <= daysInMonth; day++) {
                const date = new Date(year, month, day);
                const dateStr = date.toISOString().split('T')[0];
                const slots = this.getAvailableSlots(doctorId, dateStr);
                calendar[dateStr] = {
                    availableSlots: slots.length,
                    slots: slots,
                    dayOfWeek: date.toLocaleDateString('es-ES', { weekday: 'long' })
                };
            }

            return calendar;
        },

        /**
         * Obtener estadísticas de disponibilidad
         */
        getAvailabilityStats: (doctorId) => {
            const availability = this.getDoctorAvailability(doctorId);
            const totalDays = availability.length;
            const appointments = AppointmentsModule.getByDoctor(doctorId);
            const totalSlots = availability.reduce((sum, a) => {
                const slots = generateTimeSlots(a.startTime, a.endTime, a.slotDuration);
                return sum + slots.length;
            }, 0);

            return {
                totalAvailableDays: totalDays,
                totalSlots: totalSlots,
                bookedSlots: appointments.filter(a => a.status !== 'cancelada').length,
                availableSlots: totalSlots - appointments.filter(a => a.status !== 'cancelada').length,
                occupancyRate: totalSlots > 0 ? 
                    ((appointments.filter(a => a.status !== 'cancelada').length / totalSlots) * 100).toFixed(2) + '%' 
                    : '0%'
            };
        }
    };
})();
