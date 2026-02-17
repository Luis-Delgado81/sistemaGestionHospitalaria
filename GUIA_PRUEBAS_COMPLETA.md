# 🧪 GUÍA COMPLETA DE PRUEBAS - Todo el Sistema

**Última actualización:** 15 de Febrero de 2026

---

## ⚡ Inicio Rápido (1 minuto)

```bash
# Terminal
cd d:\MUSICA\sistemasGestionHospitalaria
python -m http.server 8000

# Navegador
http://localhost:8000

# Login
admin@hospital.com / admin123
```

---

## 📋 Tabla de Contenidos

1. [Antes de empezar](#antes-de-empezar)
2. [Prueba 1: Login y Logout](#prueba-1-login-y-logout)
3. [Prueba 2: Gestión de Usuarios](#prueba-2-gestión-de-usuarios)
4. [Prueba 3: Gestión de Doctores](#prueba-3-gestión-de-doctores)
5. [Prueba 4: Gestión de Pacientes](#prueba-4-gestión-de-pacientes)
6. [Prueba 5: Gestión de Citas](#prueba-5-gestión-de-citas)
7. [Prueba 6: Configuración](#prueba-6-configuración)
8. [Prueba 7: Roles](#prueba-7-roles-diferentes)

---

## Antes de empezar

### ✅ Requisitos
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Python o Node.js instalado
- Conexión HTTP local

### ✅ Limpiar antes de pruebas
Si encuentras datos corruptos:
1. Login como admin
2. Click en tu nombre → Configuración
3. Click "Limpiar Datos"
4. Confirma dos veces
5. Sistema se reinicia automáticamente

---

## ✅ PRUEBA 1: Login y Logout

### Paso 1: Inicia servidor

```bash
cd d:\MUSICA\sistemasGestionHospitalaria
python -m http.server 8000
```

**Esperado:** Terminal muestra `Serving HTTP on...`

### Paso 2: Abre navegador

```
http://localhost:8000
```

**Esperado:** Ves pantalla de login

### Paso 3: Login como Admin

```
Email: admin@hospital.com
Contraseña: admin123
```

**Esperado:**
- ✅ Ves Dashboard Admin
- ✅ Menú lateral con opciones
- ✅ Tu nombre en navbar superior derecho

### Paso 4: Verifica Logout

1. Click en tu nombre (arriba derecha)
2. Click "Cerrar Sesión"

**Esperado:**
- ✅ Vuelves a pantalla de login
- ✅ Sesión se limpia
- ✅ Puedes login nuevamente

**🎯 Resultado:** ✅ PASS

---

## ✅ PRUEBA 2: Gestión de Usuarios

### Paso 1: Accede a Usuarios

1. Login como admin (si no estás logueado)
2. Menú lateral → "Usuarios"

**Esperado:** Ves tabla con usuarios predefinidos (Admin, Doctor, Paciente)

### Paso 2: Crear Usuario Nuevo

1. Click botón "+ Nuevo Usuario"

**Esperado:** Abre modal con formulario

2. Completa los campos:

```
Nombre: Juan García Pérez
Email: juangarcia@hospital.com
Cédula: 98765432
Contraseña: temporal123
Rol: Doctor
Teléfono: 3012345678
```

3. Click "Guardar Usuario"

**Esperado:**
- ✅ Modal se cierra
- ✅ Nuevo usuario aparece en tabla
- ✅ Datos están en la tabla

### Paso 3: Editar Usuario

1. En tabla, encuentra el usuario creado
2. Click botón ✏️ (Editar)

**Esperado:** Modal abre con datos precargados

3. Modifica el teléfono:

```
Teléfono: 3087654321
```

4. Click "Guardar Usuario"

**Esperado:**
- ✅ Modal se cierra
- ✅ Teléfono se actualiza en tabla

### Paso 4: Eliminar Usuario

1. En tabla, click botón 🗑️ (Eliminar) de cualquier usuario
2. Confirma eliminación

**Esperado:**
- ✅ Pide confirmación
- ✅ Usuario desaparece de tabla
- ✅ Total de usuarios disminuye

**🎯 Resultado:** ✅ PASS

---

## ✅ PRUEBA 3: Gestión de Doctores

### Paso 1: Accede a Doctores

1. Menú lateral → "Doctores"

**Esperado:** Ves tabla con doctores (Dr. Juan Pérez por defecto)

### Paso 2: Crear Doctor Nuevo

1. Click botón "+ Nuevo Doctor"

**Esperado:** Abre modal

2. Completa:

```
Usuario Doctor: Selecciona un usuario doctor (o crea uno primero en Usuarios)
Especialidad: Neurología
Número de Licencia: LIC002
Teléfono: 3019876543
Experiencia: 10 años
Disponible: ✓ (marcado)
```

3. Click "Guardar Doctor"

**Esperado:**
- ✅ Modal cierra
- ✅ Doctor aparece en tabla
- ✅ Muestra especialidad, licencia y disponibilidad

### Paso 3: Editar Doctor

1. Click botón ✏️ en un doctor

**Esperado:** Modal con datos precargados

2. Cambia:

```
Especialidad: Oftalmología
Disponible: ☐ (desmarcado)
```

3. Click "Guardar Doctor"

**Esperado:**
- ✅ Cambios se reflejan en tabla

### Paso 4: Eliminar Doctor

1. Click botón 🗑️

**Esperado:**
- ✅ Pide confirmación
- ✅ Doctor se elimina

**🎯 Resultado:** ✅ PASS

---

## ✅ PRUEBA 4: Gestión de Pacientes

### Paso 1: Accede a Pacientes

1. Menú lateral → "Pacientes"

**Esperado:** Ves tabla con pacientes (Paciente Carlos por defecto)

### Paso 2: Crear Paciente Nuevo

1. Click botón "+ Nuevo Paciente"

**Esperado:** Abre modal

2. Completa:

```
Usuario Paciente: Selecciona paciente existente (o crea usuario primero)
Tipo de Sangre: A+
Alergias: Ibuprofeno
Historial Médico: Asma leve
Contacto de Emergencia: María García
Teléfono Emergencia: 3055555555
Dirección: Calle 15 #10-40
Ciudad: Medellín
```

3. Click "Guardar Paciente"

**Esperado:**
- ✅ Modal cierra
- ✅ Paciente en tabla
- ✅ Muestra tipo sangre y alergias

### Paso 3: Editar Paciente

1. Click botón ✏️

**Esperado:** Modal precargado

2. Modifica:

```
Alergias: Ibuprofeno, Penicilina
Tipo de Sangre: B+
```

3. Click "Guardar Paciente"

**Esperado:**
- ✅ Cambios se actualizan inmediatamente

### Paso 4: Eliminar Paciente

1. Click botón 🗑️
2. Confirma

**Esperado:**
- ✅ Paciente se elimina

**🎯 Resultado:** ✅ PASS

---

## ✅ PRUEBA 5: Gestión de Citas

### Paso 1: Accede a Citas

1. Menú lateral → "Citas"

**Esperado:** Ves tabla con citas existentes

### Paso 2: Crear Cita Nueva

1. Click botón "+ Nueva Cita"

**Esperado:** Abre modal

2. Completa:

```
Paciente: Selecciona un paciente
Doctor: Selecciona un doctor
Fecha: 2026-02-20
Hora: 15:30
Motivo: Consulta de seguimiento
Estado: Confirmada
Notas: Paciente debe traer exámenes
```

3. Click "Guardar Cita"

**Esperado:**
- ✅ Modal cierra
- ✅ Cita aparece en tabla
- ✅ Muestra estado (confirmada)

### Paso 3: Editar Cita

1. Click botón ✏️

**Esperado:** Modal con datos

2. Cambia:

```
Estado: Completada
Notas: Consulta completada exitosamente
```

3. Click "Guardar Cita"

**Esperado:**
- ✅ Estado se actualiza en tabla

### Paso 4: Eliminar Cita

1. Click botón 🗑️
2. Confirma

**Esperado:**
- ✅ Cita se elimina

**🎯 Resultado:** ✅ PASS

---

## ✅ PRUEBA 6: Configuración

### Paso 1: Abre Configuración

1. Click en tu nombre (arriba derecha)
2. Click "Configuración"

**Esperado:** Ves pantalla de configuración

### Paso 2: Verifica Mi Información

- ✅ Ves tu nombre
- ✅ Ves tu email
- ✅ Ves tu cédula
- ✅ Ves tu rol

### Paso 3: Cambiar Contraseña

1. En sección "Seguridad", completa:

```
Contraseña Actual: [tu contraseña actual]
Nueva Contraseña: nuevapass123
Confirmar Contraseña: nuevapass123
```

2. Click "Cambiar Contraseña"

**Esperado:**
- ✅ Mensaje de éxito
- ✅ Formulario se limpia

3. Logout y login con nueva contraseña

**Esperado:**
- ✅ Login exitoso con nueva contraseña

### Paso 4: Guardar Preferencias

1. Marca/desmarca checkboxes de notificaciones
2. Click "Guardar Preferencias"

**Esperado:**
- ✅ Mensaje de éxito

### Paso 5: Exportar Datos

1. En sección "Sistema", click "Exportar Datos"

**Esperado:**
- ✅ Se descarga archivo JSON
- ✅ Contiene todos los datos (usuarios, doctores, pacientes, citas)

### Paso 6: Limpiar Datos (Opcional)

⚠️ **ADVERTENCIA:** Esto elimina TODO

1. Click "Limpiar Datos"
2. Confirma dos veces
3. Click OK

**Esperado:**
- ✅ Sistema se reinicia
- ✅ Todos los datos se eliminan
- ✅ Vuelve a pantalla de login

**🎯 Resultado:** ✅ PASS

---

## ✅ PRUEBA 7: Roles Diferentes

### Paso 1: Login como Doctor

1. Logout (si estás como admin)
2. Login como:

```
Email: juan@hospital.com
Contraseña: doctor123
```

**Esperado:**
- ✅ Ves dashboard de doctor
- ✅ Menu diferente (Mis Citas, Mis Pacientes, Mi Perfil)
- ✅ No ves "Usuarios", "Doctores", "Pacientes", etc.

### Paso 2: Verifica Permisos Doctor

1. Click "Mis Citas"

**Esperado:**
- ✅ Ves solo citas del doctor
- ✅ Puedes crear cita

2. Click "Mis Pacientes"

**Esperado:**
- ✅ Ves solo pacientes del doctor

3. Click "Mi Perfil"

**Esperado:**
- ✅ Ves información del doctor

### Paso 3: Login como Paciente

1. Logout
2. Login como:

```
Email: carlos@email.com
Contraseña: paciente123
```

**Esperado:**
- ✅ Ves dashboard de paciente
- ✅ Menu diferente
- ✅ Solo ve opciones de paciente

### Paso 4: Verifica Permisos Paciente

1. Click "Mis Citas"

**Esperado:**
- ✅ Ves citas del paciente
- ✅ No puede crear citas (admin solo)

2. Click "Mi Información Médica"

**Esperado:**
- ✅ Ves información médica

3. Click "Mi Perfil"

**Esperado:**
- ✅ Ves perfil del paciente

**🎯 Resultado:** ✅ PASS

---

## 🎉 Resumen de Pruebas

Si pasaste todas las pruebas:

- ✅ Login/Logout
- ✅ Usuarios (crear, editar, eliminar)
- ✅ Doctores (crear, editar, eliminar)
- ✅ Pacientes (crear, editar, eliminar)
- ✅ Citas (crear, editar, eliminar)
- ✅ Configuración
- ✅ Roles y permisos

**🟢 SISTEMA 100% FUNCIONAL**

---

## ❌ Si Algo No Funciona

### Problema: Modal no abre
**Soluciones:**
1. Recarga página (Ctrl+F5)
2. Abre DevTools (F12) → Console
3. Busca errores en rojo
4. Verifica que Bootstrap esté cargado

### Problema: Datos no se guardan
**Soluciones:**
1. Verifica que LocalStorage esté habilitado
2. F12 → Application → Local Storage
3. Deberías ver entradas con `users`, `doctors`, etc.

### Problema: Botones no responden
**Soluciones:**
1. Recarga página (Ctrl+F5)
2. Limpia caché del navegador
3. Abre DevTools → Console → busca errores

### Problema: Login falla
**Soluciones:**
1. Verifica credenciales exactas:
   - admin@hospital.com / admin123
   - juan@hospital.com / doctor123
   - carlos@email.com / paciente123
2. Verifica sin espacios extras
3. Mayúsculas/minúsculas importan

---

## 📊 Checklist Final

- [ ] Login funciona con 3 usuarios diferentes
- [ ] Logout funciona
- [ ] Puedo crear usuario
- [ ] Puedo editar usuario
- [ ] Puedo eliminar usuario
- [ ] Puedo crear doctor
- [ ] Puedo editar doctor
- [ ] Puedo eliminar doctor
- [ ] Puedo crear paciente
- [ ] Puedo editar paciente
- [ ] Puedo eliminar paciente
- [ ] Puedo crear cita
- [ ] Puedo editar cita
- [ ] Puedo eliminar cita
- [ ] Configuración funciona
- [ ] Cambio de contraseña funciona
- [ ] Exportar datos funciona
- [ ] Cada rol ve lo correcto

---

**¡Sistema 100% Operativo!** 🎉

Si todo funciona → **SISTEMA LISTO PARA USAR** ✅
