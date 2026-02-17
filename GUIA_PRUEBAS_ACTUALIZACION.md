# 🧪 Guía de Prueba - Sistema de Gestión Hospitalaria

## Paso 1️⃣: Iniciar el Servidor

**Opción A - Python (Windows):**
```batch
cd d:\MUSICA\sistemasGestionHospitalaria
python -m http.server 8000
```

**Opción B - Node.js (si tienes npm instalado):**
```batch
cd d:\MUSICA\sistemasGestionHospitalaria
npx http-server
```

**Opción C - VS Code Live Server:**
- Click derecho en `index.html`
- Selecciona "Open with Live Server"

---

## Paso 2️⃣: Login como Administrador

1. **Accede a:** `http://localhost:8000` (o el puerto que use tu servidor)
2. **Ingresa las credenciales:**
   - Email: `admin@hospital.com`
   - Contraseña: `admin123`
3. **Haz clic en "Iniciar Sesión"**

**Esperado:** ✅ Deberías ver el Dashboard Admin con el menú lateral

---

## Paso 3️⃣: Prueba - Crear Doctor

### Acceso:
1. En el menú lateral, haz clic en **"Doctores"**
2. Deberías ver una tabla (vacía o con datos)

### Crear nuevo doctor:
1. Haz clic en botón **"+ Nuevo Doctor"** (esquina superior derecha)
2. **Modal se abrirá con formulario**
3. **Completa los campos:**
   - **Usuario Doctor:** Selecciona un usuario con rol doctor (ej: Dr. Juan Pérez)
   - **Especialidad:** Escribe una especialidad (ej: "Neurocirugía")
   - **Número de Licencia:** Ingresa un código (ej: "LIC123")
   - **Teléfono:** 3001234567
   - **Experiencia:** "12 años"
   - **Disponible:** Marca el checkbox

4. **Haz clic en "Guardar Doctor"**

**Esperado:** ✅ Modal se cierra, doctor aparece en la tabla

---

## Paso 4️⃣: Prueba - Editar Doctor

1. En la tabla de doctores, haz clic en botón **✏️ (Editar)**
2. **Modal se abrirá CON LOS DATOS CARGADOS**
3. **Modifica algún campo** (ej: cambia la especialidad)
4. **Haz clic en "Guardar Doctor"**

**Esperado:** ✅ Los cambios se reflejan en la tabla

---

## Paso 5️⃣: Prueba - Crear Cita

### Acceso:
1. En el menú lateral, haz clic en **"Citas"**
2. Deberías ver una tabla (con citas existentes o vacía)

### Crear nueva cita:
1. Haz clic en botón **"+ Nueva Cita"** (esquina superior derecha)
2. **Modal se abrirá con formulario**
3. **Completa los campos:**
   - **Paciente:** Selecciona un paciente (ej: "Paciente Carlos")
   - **Doctor:** Selecciona un doctor
   - **Fecha:** Selecciona una fecha (ej: 2026-02-20)
   - **Hora:** Ingresa una hora (ej: 14:30)
   - **Motivo:** Escribe el motivo (ej: "Chequeo general")
   - **Estado:** Selecciona "Confirmada"
   - **Notas:** Opcional

4. **Haz clic en "Guardar Cita"**

**Esperado:** ✅ Modal se cierra, cita aparece en la tabla

---

## Paso 6️⃣: Prueba - Editar Cita

1. En la tabla de citas, haz clic en botón **✏️ (Editar)**
2. **Modal se abrirá CON LOS DATOS CARGADOS**
3. **Modifica el estado** (ej: cambia a "Completada")
4. **Haz clic en "Guardar Cita"**

**Esperado:** ✅ El estado se actualiza en la tabla

---

## Paso 7️⃣: Prueba - Logout

1. **Esquina superior derecha:** Haz clic en tu nombre o avatar
2. Aparecerá dropdown con **"Cerrar Sesión"**
3. Haz clic en **"Cerrar Sesión"**

**Esperado:** ✅ Vuelves al login, sesión se limpia

---

## Paso 8️⃣: Prueba - Login como Doctor

1. **En el login, ingresa:**
   - Email: `juan@hospital.com`
   - Contraseña: `doctor123`

2. **Haz clic en "Iniciar Sesión"**

**Esperado:** ✅ Ves dashboard de doctor (diferente al admin)

---

## Paso 9️⃣: Prueba - Login como Paciente

1. **En el login, ingresa:**
   - Email: `carlos@email.com`
   - Contraseña: `paciente123`

2. **Haz clic en "Iniciar Sesión"**

**Esperado:** ✅ Ves dashboard de paciente (diferente a admin y doctor)

---

## ❌ Si Algo No Funciona

### Problema: Modal no abre
**Solución:**
- Verifica que Bootstrap 5 esté cargado (abre DevTools → Console)
- No debe haber errores JavaScript

### Problema: No puedo seleccionar doctor/paciente
**Solución:**
- Asegúrate de haber creado al menos un doctor primero
- Si quieres crear una cita, necesitas doctor Y paciente existentes

### Problema: Los datos no se guardan
**Solución:**
- Verifica que LocalStorage esté habilitado
- Abre DevTools → Application → Local Storage
- Deberías ver entradas con `doctors`, `appointments`, etc.

### Problema: Botones no responden
**Solución:**
- Abre DevTools → Console (F12)
- Debe estar limpia de errores
- Si ves errores, verifica que `bootstrap.min.js` esté cargado

---

## 📋 Checklist de Validación

- [ ] Login funciona con credenciales válidas
- [ ] Dashboard admin visible y accesible
- [ ] Puedo ver sección "Doctores"
- [ ] Botón "Nuevo Doctor" abre modal
- [ ] Puedo completar formulario de doctor
- [ ] Doctor aparece en tabla después de guardar
- [ ] Puedo editar doctor existente
- [ ] Puedo eliminar doctor (con confirmación)
- [ ] Puedo ver sección "Citas"
- [ ] Botón "Nueva Cita" abre modal
- [ ] Puedo seleccionar paciente en dropdown
- [ ] Puedo seleccionar doctor en dropdown
- [ ] Puedo completar formulario de cita
- [ ] Cita aparece en tabla después de guardar
- [ ] Puedo editar cita existente
- [ ] Puedo cambiar estado de cita
- [ ] Botón de logout funciona
- [ ] Vuelvo a login después de logout
- [ ] Puedo login como doctor
- [ ] Puedo login como paciente

---

## 🎯 Resultado Esperado

✅ **Sistema Completamente Funcional:**
- Puedes crear, editar y eliminar doctores
- Puedes crear, editar y eliminar citas
- Puedes cambiar entre usuarios (logout/login)
- Puedes navegar entre secciones
- Todos los datos persisten en LocalStorage

---

## 📞 Soporte

Si encuentras problemas:
1. Verifica la consola del navegador (F12)
2. Busca mensajes de error
3. Intenta limpiar LocalStorage y recargar
4. Verifica que todos los archivos JavaScript se carguen (DevTools → Network)

---

**¡Sistema listo para usar!** 🚀
