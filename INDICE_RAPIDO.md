# 🗺️ Guía de Navegación - ¿Qué Documento Leer?

## 🎯 Por Necesidad

### ❓ "Quiero entender cómo funciona el login"
👉 Leer: [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) - Secciones:
- 🏗️ Arquitectura General
- 🔐 Flujo de Login (sección 2)
- ✅ Validaciones Visuales con Bootstrap

**Tiempo estimado**: 15 minutos

---

### ❓ "Quiero saber cómo se protegen las vistas por rol"
👉 Leer: [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) - Secciones:
- 👥 Sistema de Roles y Autorización
- 🛡️ Protección de Vistas
- 🔒 Mecanismos de Seguridad

**Tiempo estimado**: 20 minutos

---

### ❓ "Quiero aprender a implementar un login desde cero"
👉 Leer: [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) - Secciones:
- 🎓 Tutorial 1: Implementar un Login Personalizado
- Con paso a paso detallado
- Código completo listo para copiar

**Tiempo estimado**: 30 minutos + práctica

---

### ❓ "Quiero entender cómo proteger vistas por rol"
👉 Leer: [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) - Secciones:
- 🎓 Tutorial 2: Implementar Protección de Vistas por Rol
- Código completo para admin, doctor, paciente
- Con explicaciones paso a paso

**Tiempo estimado**: 25 minutos + práctica

---

### ❓ "Quiero saber cómo usar Bootstrap para validaciones"
👉 Leer: [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) - Sección:
- 🎨 Validaciones Visuales con Bootstrap
Y también: [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) - Sección:
- 🎓 Tutorial 3: Validaciones Con Bootstrap

**Tiempo estimado**: 20 minutos

---

### ❓ "Quiero ver ejemplos de código del sistema"
👉 Leer: [GUIA_CRUD.md](GUIA_CRUD.md)
- 40+ ejemplos de uso
- Copy-paste listo para usar
- Flujos completos

**Tiempo estimado**: 15 minutos (browsing)

---

### ❓ "Quiero entender la estructura de datos"
👉 Leer: [MODELOS_DATOS.md](MODELOS_DATOS.md)
- 5 esquemas JSON completos
- Relaciones entre tablas
- Restricciones y validaciones
- Limitaciones de almacenamiento

**Tiempo estimado**: 20 minutos

---

### ❓ "Quiero ver un resumen de tabla de todas las características"
👉 Leer: [RESUMEN_BOOTSTRAP_AUTH.md](RESUMEN_BOOTSTRAP_AUTH.md)
- Tabla comparativa Antes/Después
- Stack tecnológico
- Características implementadas
- Estadísticas del proyecto

**Tiempo estimado**: 10 minutos

---

## 📚 Por Competencia

### 👶 Soy principiante en Frontend
1. Empezar: [INICIO.md](INICIO.md) - Introducción
2. Luego: [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) - Tutorial 1
3. Luego: [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) - Tutorial 2
4. Luego: [GUIA_CRUD.md](GUIA_CRUD.md) - Ejemplos simples

**Ruta de aprendizaje**: 2-3 horas

---

### 👨‍💼 Soy desarrollador con experiencia
1. Empezar: [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md)
2. Luego: [MODELOS_DATOS.md](MODELOS_DATOS.md)
3. Revisar: [app.js](src/js/app.js) - Código directo
4. Referencia: [GUIA_CRUD.md](GUIA_CRUD.md)

**Ruta de aprendizaje**: 1 hora

---

### 🎯 Soy arquitecto/líder técnico
1. Empezar: [RESUMEN_BOOTSTRAP_AUTH.md](RESUMEN_BOOTSTRAP_AUTH.md)
2. Validar: [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) - Mecanismos de seguridad
3. Revisar: Estructura en [README.md](README.md)
4. Evaluar: Escalabilidad en [MODELOS_DATOS.md](MODELOS_DATOS.md)

**Ruta de aprendizaje**: 45 minutos

---

## 🔍 Por Tarea

### 🛠️ "Necesito debugear un problema de login"
**Pasos**:
1. Ver [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) - Sección "Debug y Testing"
2. Abrir Devtools (F12)
3. Verificar: `AuthModule.getCurrentUser()` en consola
4. Ver [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) - Errores comunes

---

### 🛠️ "Necesito agregar un nuevo rol"
**Pasos**:
1. Leer [config.js](src/js/config.js) - Sección ROLES
2. Agregar en DEFAULT_USERS
3. Leer [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) - Tutorial 2
4. Crear nueva función loadXxxView()
5. Agregar case en loadViewForRole()

---

### 🛠️ "Necesito cambiar validadores"
**Pasos**:
1. Ver [src/js/utils/validators.js](src/js/utils/validators.js)
2. Modificar función deseada
3. Ver [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) - Tutorial 3
4. Actualizar feedback en handleLogin()

---

### 🛠️ "Necesito agregar Bootstrap a una vista"
**Pasos**:
1. Ver [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) - Validaciones Bootstrap
2. Ahí están las clases Bootstrap documentadas
3. Ver ejemplos en [app.js](src/js/app.js) - Función loadAdminView()
4. Usar componentes: card, badge, alert, table, etc.

---

### 🛠️ "Necesito entender cómo funcionan las tablas CRUD"
**Pasos**:
1. Ver [GUIA_CRUD.md](GUIA_CRUD.md) - Ejemplos de READ
2. Ver [app.js](src/js/app.js) - Función showUsersManagement()
3. Ver módulo en [src/js/modules/users.js](src/js/modules/users.js)

---

## 📋 Mapa de Documentos

```
índice de referencia (Este archivo)
├── Documentación de Feature
│   ├── FLUJO_AUTENTICACION_ROLES.md ........... Flujo completo
│   ├── TUTORIAL_LOGIN_ROLES.md ............... Tutoriales paso a paso
│   ├── RESUMEN_BOOTSTRAP_AUTH.md ............ Resumen ejecutivo
│   └── RESUMEN_IMPLEMENTACION.md ............ Resumen técnico
│
├── Documentación de Datos
│   ├── MODELOS_DATOS.md ....................... Esquemas JSON
│   └── GUIA_CRUD.md .......................... Ejemplos de uso
│
├── Documentación Introductoria
│   ├── INICIO.md .............................. For principiantes
│   └── README.md ............................. General
│
└── Código Fuente
    ├── index.html ............................ Entrada
    ├── src/js/
    │   ├── app.js ............................ Lógica principal (970 líneas)
    │   ├── config.js ......................... Variables globales
    │   ├── modules/
    │   │   ├── auth.js ....................... Autenticación
    │   │   ├── users.js ..................... Usuarios CRUD
    │   │   ├── doctors.js ................... Doctores CRUD
    │   │   ├── patients.js .................. Pacientes CRUD
    │   │   ├── appointments.js .............. Citas CRUD
    │   │   └── ... (7 más)
    │   └── utils/
    │       ├── validators.js ............... Validadores
    │       ├── storage.js .................. localStorage wrapper
    │       └── dom-helpers.js .............. Manipulación DOM
    └── src/css/main.css ..................... Estilos
```

---

## ⏱️ Tabla de Tiempos

| Documento | Tiempo | Complejidad | Para quién |
|-----------|-------|-----------|-----------|
| INICIO.md | 5 min | ⭐ | Principiantes |
| TUTORIAL_LOGIN_ROLES.md | 45 min | ⭐⭐ | Aprendices |
| FLUJO_AUTENTICACION_ROLES.md | 30 min | ⭐⭐⭐ | Desarrolladores |
| RESUMEN_BOOTSTRAP_AUTH.md | 10 min | ⭐⭐ | Cualquiera |
| MODELOS_DATOS.md | 20 min | ⭐⭐ | Necesario |
| GUIA_CRUD.md | 15 min | ⭐ | Referencias |
| README.md | 5 min | ⭐ | Directores |
| Código fuente | 2 horas | ⭐⭐⭐ | Deep dive |

---

## 🎓 Caminos de Aprendizaje Sugeridos

### 📚 Camino Rápido (1.5 horas)
```
1. INICIO.md (5 min)
   ↓
2. TUTORIAL_LOGIN_ROLES.md - Tutorial 1 (20 min)
   ↓
3. TUTORIAL_LOGIN_ROLES.md - Tutorial 2 (20 min)
   ↓
4. GUIA_CRUD.md - Ejemplos rápidos (15 min)
   ↓
5. Probar en navegador (30 min)
```

### 📚 Camino Completo (3 horas)
```
1. INICIO.md (5 min)
   ↓
2. README.md (5 min)
   ↓
3. RESUMEN_BOOTSTRAP_AUTH.md (10 min)
   ↓
4. FLUJO_AUTENTICACION_ROLES.md (30 min)
   ↓
5. TUTORIAL_LOGIN_ROLES.md (45 min)
   ↓
6. MODELOS_DATOS.md (20 min)
   ↓
7. GUIA_CRUD.md (15 min)
   ↓
8. Revisar código fuente (40 min)
   ↓
9. Probar en navegador (10 min)
```

### 📚 Camino Profundo (5 horas - Arquitecto)
```
1. README.md (5 min)
   ↓
2. RESUMEN_BOOTSTRAP_AUTH.md (10 min)
   ↓
3. RESUMEN_IMPLEMENTACION.md (15 min)
   ↓
4. FLUJO_AUTENTICACION_ROLES.md Completo (40 min)
   ↓
5. MODELOS_DATOS.md Completo (20 min)
   ↓
6. Revisar código fuente línea por línea (2 horas)
   ↓
7. Ver diagramas y flujos (30 min)
   ↓
8. Testing exhaustivo (90 min)
```

---

## 🔗 Enlaces Rápidos

### 📖 Documentación
- [📄 FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) - El corazón del sistema
- [📄 TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) - Aprende haciendo
- [📄 MODELOS_DATOS.md](MODELOS_DATOS.md) - Estructura de datos
- [📄 GUIA_CRUD.md](GUIA_CRUD.md) - Ejemplos de código

### 💻 Código Fuente
- [📝 app.js](src/js/app.js) - Aplicación principal
- [📝 auth.js](src/js/modules/auth.js) - Autenticación
- [📝 config.js](src/js/config.js) - Configuración global
- [📝 validators.js](src/js/utils/validators.js) - Validadores

### 🎨 UI/UX
- [📝 main.css](src/css/main.css) - Estilos principales
- [📄 RESUMEN_BOOTSTRAP_AUTH.md](RESUMEN_BOOTSTRAP_AUTH.md) - Bootstrap utilizado

---

## ❓ FAQ

### P: ¿Por dónde empiezo?
R: 
- Si eres principiante → [INICIO.md](INICIO.md)
- Si eres desarrollador → [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md)
- Si buscas tutoriales → [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md)

### P: ¿Cuáles son los usuarios de prueba?
R: Ver [RESUMEN_BOOTSTRAP_AUTH.md](RESUMEN_BOOTSTRAP_AUTH.md) - Sección "Cómo Usar"
- Admin: admin@hospital.com / admin123
- Doctor: juan@hospital.com / doctor123
- Paciente: carlos@email.com / paciente123

### P: ¿Cómo entiendo el flujo de login?
R: [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) - Sección "Flujo de Login"

### P: ¿Cómo agregar un nuevo validador?
R: [src/js/utils/validators.js](src/js/utils/validators.js) + [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md)

### P: ¿Es seguro guardar datos en localStorage?
R: [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) - Sección "Mecanismos de Seguridad"

---

## 📞 Apoyo Técnico

### Para errores en login:
1. Ver sección "Debug y Testing" en [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md)
2. Abrir consola (F12)
3. Probar comandos: `AuthModule.getCurrentUser()`
4. Ver sección "Errores Comunes" en [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md)

### Para modificar código:
1. Leer documentación relevante
2. Ver ejemplos en código
3. Probar en consola
4. Verificar con console.log()

---

**Última actualización**: Febrero 2026
**Versión**: 2.0 - Con Bootstrap 5 + Documentación Exhaustiva

