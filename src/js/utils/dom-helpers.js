/**
 * DOM Helpers - Utilidades para manipulación del DOM
 */

const DOMHelpers = (() => {
    return {
        /**
         * Crear elemento HTML
         */
        createElement: (tag, classes = '', id = '') => {
            const el = document.createElement(tag);
            if (classes) el.className = classes;
            if (id) el.id = id;
            return el;
        },

        /**
         * Obtener elemento por ID
         */
        byId: (id) => {
            return document.getElementById(id);
        },

        /**
         * Obtener elementos por selector
         */
        query: (selector) => {
            return document.querySelector(selector);
        },

        /**
         * Obtener todos los elementos por selector
         */
        queryAll: (selector) => {
            return document.querySelectorAll(selector);
        },

        /**
         * Agregar clase
         */
        addClass: (el, className) => {
            if (el) el.classList.add(className);
        },

        /**
         * Remover clase
         */
        removeClass: (el, className) => {
            if (el) el.classList.remove(className);
        },

        /**
         * Toggle clase
         */
        toggleClass: (el, className) => {
            if (el) el.classList.toggle(className);
        },

        /**
         * Mostrar elemento
         */
        show: (el) => {
            if (el) el.style.display = '';
        },

        /**
         * Ocultar elemento
         */
        hide: (el) => {
            if (el) el.style.display = 'none';
        },

        /**
         * Establecer atributo
         */
        setAttr: (el, attr, value) => {
            if (el) el.setAttribute(attr, value);
        },

        /**
         * Obtener atributo
         */
        getAttr: (el, attr) => {
            return el ? el.getAttribute(attr) : null;
        },

        /**
         * Establecer contenido HTML
         */
        html: (el, content) => {
            if (el) el.innerHTML = content;
        },

        /**
         * Obtener contenido de texto
         */
        text: (el, content) => {
            if (el) {
                if (content !== undefined) {
                    el.textContent = content;
                }
                return el.textContent;
            }
        },

        /**
         * Agregar evento
         */
        on: (el, event, handler) => {
            if (el) el.addEventListener(event, handler);
        },

        /**
         * Remover evento
         */
        off: (el, event, handler) => {
            if (el) el.removeEventListener(event, handler);
        },

        /**
         * Limpiar elemento (remover todos los hijos)
         */
        clear: (el) => {
            if (el) el.innerHTML = '';
        }
    };
})();
