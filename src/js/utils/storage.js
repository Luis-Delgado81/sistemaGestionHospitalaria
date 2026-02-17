/**
 * Storage Module - Gestión de persistencia en localStorage
 * Maneja todas las operaciones de lectura/escritura de datos
 */

const StorageManager = (() => {
    const PREFIX = 'hospital_';

    return {
        /**
         * Guardar datos en localStorage
         * @param {string} key - Clave del elemento
         * @param {*} data - Datos a guardar (cualquier tipo)
         */
        set: (key, data) => {
            try {
                const prefixedKey = PREFIX + key;
                const serialized = JSON.stringify(data);
                localStorage.setItem(prefixedKey, serialized);
                return true;
            } catch (error) {
                console.error(`Error al guardar ${key}:`, error);
                return false;
            }
        },

        /**
         * Obtener datos de localStorage
         * @param {string} key - Clave del elemento
         * @param {*} defaultValue - Valor por defecto
         * @returns {*} Los datos deserializados o el valor por defecto
         */
        get: (key, defaultValue = null) => {
            try {
                const prefixedKey = PREFIX + key;
                const item = localStorage.getItem(prefixedKey);
                return item ? JSON.parse(item) : defaultValue;
            } catch (error) {
                console.error(`Error al obtener ${key}:`, error);
                return defaultValue;
            }
        },

        /**
         * Eliminar un elemento de localStorage
         * @param {string} key - Clave del elemento
         */
        remove: (key) => {
            try {
                const prefixedKey = PREFIX + key;
                localStorage.removeItem(prefixedKey);
                return true;
            } catch (error) {
                console.error(`Error al eliminar ${key}:`, error);
                return false;
            }
        },

        /**
         * Limpiar todos los datos del hospital
         */
        clear: () => {
            try {
                const keys = Object.keys(localStorage);
                keys.forEach(key => {
                    if (key.startsWith(PREFIX)) {
                        localStorage.removeItem(key);
                    }
                });
                return true;
            } catch (error) {
                console.error('Error al limpiar storage:', error);
                return false;
            }
        },

        /**
         * Obtener todas las claves almacenadas
         * @returns {string[]} Array de claves
         */
        keys: () => {
            return Object.keys(localStorage)
                .filter(key => key.startsWith(PREFIX))
                .map(key => key.replace(PREFIX, ''));
        }
    };
})();
