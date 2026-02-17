# 🧪 GUÍA DE PRUEBAS - Sistema de Gestión Hospitalaria

## ¿Qué es este archivo?

`test.html` es una suite de pruebas **automatizada** que verifica que el sistema de autenticación y login/logout funciona correctamente.

## ✅ Pruebas Incluidas

### 1. **Autenticación Inicial**
- ✓ Verifica que no hay usuario autenticado al inicio
- ✓ Comprueba que `currentUser` es null

### 2. **Validadores de Email y Contraseña**
- ✓ Email válido: `test@example.com` ✅
- ✓ Email inválido: `invalid` ❌
- ✓ Contraseña válida (6+ caracteres): `test123` ✅
- ✓ Contraseña inválida (< 6 caracteres): `123` ❌

### 3. **Login con Credenciales Válidas**

Prueba cada rol con sus credenciales:

```
✅ ADMIN
Email:    admin@hospital.com
Password: admin123
Rol:      admin

✅ DOCTOR
Email:    juan@hospital.com
Password: doctor123
Rol:      doctor

✅ PATIENT
Email:    carlos@email.com
Password: paciente123
Rol:      patient
```

### 4. **Login con Credenciales Inválidas**
- ✓ Email inválido rechazado
- ✓ Contraseña inválida rechazada
- ✓ Usuario inexistente rechazado

### 5. **Logout - Limpieza de Sesión**
- ✓ Después de login: usuario autenticado ✅
- ✓ Después de logout: usuario desautenticado ✅
- ✓ **sessionStorage limpio** - PRUEBA CRÍTICA PARA TU PROBLEMA
- ✓ currentUser = null

---

## 🚀 Cómo Ejecutar

### **Opción 1: Directamente en el navegador (RECOMENDADO)**

1. Abre el archivo `test.html` en tu navegador:
   ```
   d:\MUSICA\sistemasGestionHospitalaria\test.html
   ```

2. **O** haz clic derecho → "Abrir en navegador"

3. O copia la ruta en la barra de dirección:
   ```
   file:///d:/MUSICA/sistemasGestionHospitalaria/test.html
   ```

### **Opción 2: Con un servidor local**

```bash
# Si tienes Python 3
python -m http.server 8000

# Si tienes Python 2
python -m SimpleHTTPServer 8000

# Si tienes Node.js
npx http-server

# Si tienes PHP
php -S localhost:8000
```

Luego abre: `http://localhost:8000/test.html`

---

## 📊 Resultados

### ✅ Si TODO funciona:
```
✅ PASS: Autenticación Inicial
✅ PASS: Validador Email (válido)
✅ PASS: Validador Email (inválido)
✅ PASS: Validador Contraseña (válida)
✅ PASS: Validador Contraseña (inválida)
✅ PASS: Login Exitoso (Admin)
✅ PASS: Login Exitoso (Doctor)
✅ PASS: Login Exitoso (Paciente)
✅ PASS: Login Fallido (Email inválido)
✅ PASS: Login Fallido (Contraseña inválida)
✅ PASS: Login Fallido (Credenciales incorrectas)
✅ PASS: Estado después de Login
✅ PASS: Estado después de Logout
✅ PASS: Limpieza de Sesión

Total: 14 Pruebas
Pasadas: 14
Fallidas: 0
```

### ❌ Si hay problemas:
El archivo mostrará qué prueba falló para que puedas identificar la causa.

---

## 🔍 Dónde Ver los Resultados

### Lugar 1: **Consola del Navegador** (F12)
```
🧪 INICIANDO SUITE DE PRUEBAS...

✅ PASS: Autenticación Inicial
   → Usuario actual: ninguno
✅ PASS: Validador Email (válido)
   → test@example.com debería ser válido
...
```

### Lugar 2: **Modal en la página**
Se abrirá automáticamente después de las pruebas con:
- ✅ Resumen de resultados
- Lista de todas las pruebas con ✅ o ❌
- Estado final (TODAS PASARON / ALGUNAS FALLARON)

---

## 🎯 Prueba Crítica para Tu Problema

Para verificar que se **cierra la sesión correctamente**:

```javascript
// Después de logout, esto debe estar vacío:
const storedUser = StorageManager.get('currentUser');
// ✅ Debería ser: null o undefined
// ❌ No debería tener datos del usuario anterior
```

Esta es la prueba que verifica tu problema: "cuando se ejecuta no cierra la seccion"

---

## 🛠️ Información Técnica

### Scripts Cargados en Orden
```
1. config.js              - Configuración
2. storage.js             - Gestor de almacenamiento
3. validators.js          - Validadores
4. dom-helpers.js         - Utilidades DOM
5. auth.js               - MÓDULO DE AUTENTICACIÓN ← Aquí está el login/logout
6. users.js, doctors.js, patients.js, etc.
7. app.js                - Aplicación principal
```

### Variables Globales de Test
- `AuthModule` - Módulo de autenticación
- `Validators` - Funciones de validación
- `StorageManager` - Gestor de almacenamiento
- `DOMHelpers` - Utilidades DOM

---

## 📋 Preguntas Frecuentes

### P: ¿Qué significa "Limpieza de Sesión"?
**R:** Verifica que después de hacer logout, no queden datos del usuario en `sessionStorage`. Esto es lo que debería arreglar tu problema de que no se cierra la sesión.

### P: ¿Por qué se loguea 3 veces?
**R:** Prueba cada rol (admin, doctor, paciente) para verificar que todos funcionan correctamente.

### P: ¿Qué pasa si una prueba falla?
**R:** 
1. Abre la consola (F12)
2. Busca el error detallado
3. Revisa el código en `src/js/modules/auth.js`
4. Comprueba si el módulo está importado correctamente

### P: ¿Necesito modificar el archivo de test?
**R:** No, el archivo de test es de solo lectura. Si las pruebas fallan, el problema está en los módulos principales.

---

## ✨ Pasos Siguientes Después de Pasar Las Pruebas

Una vez que TODOS los tests pasen:

1. ✅ Abre `index.html` en el navegador
2. ✅ Prueba manualmente el login:
   - Email: `admin@hospital.com`
   - Contraseña: `admin123`
3. ✅ Verifica que ves el **Dashboard Admin**
4. ✅ Haz clic en el botón de **Logout**
5. ✅ Verifica que vuelves a la pantalla de **Login**
6. ✅ **IMPORTANTE**: Abre la consola (F12) - NO deberías ver errores

Si todo funciona, ¡tu sistema está listo para usar! 🎉

---

## 📞 Soporte

Si tienes problemas:

1. Abre la consola (F12)
2. Busca el error o el test que falla
3. Revisa el archivo mencionado en el error
4. Compara con la documentación en `FLUJO_AUTENTICACION_ROLES.md`

---

**Última actualización:** Después de fix de logout
**Estado:** Listo para ejecutar pruebas ✅
