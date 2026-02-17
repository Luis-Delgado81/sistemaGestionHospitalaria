# 🚀 INICIO RÁPIDO - Sistema de Gestión Hospitalaria

**Guía de 3 minutos para ejecutar y verificar el sistema**

---

## 📌 PASO 1: Abrir las Pruebas (90 segundos)

### Opción A: Archivo directo
```
1. Ve a: d:\MUSICA\sistemasGestionHospitalaria\
2. Abre: test.html
3. Tu navegador mostrará una lista de 14 pruebas
4. Espera a que se complete ✅
```

### Resultado Esperado:
```
✅ PASS: Autenticación Inicial
✅ PASS: Validador Email
✅ PASS: Validador Contraseña
✅ PASS: Login Exitoso (Admin)
✅ PASS: Login Exitoso (Doctor)
✅ PASS: Login Exitoso (Paciente)
✅ PASS: Login Fallido (Email inválido)
✅ PASS: Login Fallido (Contraseña inválida)
✅ PASS: Login Fallido (Credenciales incorrectas)
✅ PASS: Estado después de Login
✅ PASS: Estado después de Logout
✅ PASS: Limpieza de Sesión

Total: 14 | Pasadas: 14 | Fallidas: 0
```

Si ves ✅ en todas → **Sigue al Paso 2**

Si ves ❌ en algunas → Revisa [GUIA_PRUEBAS.md](GUIA_PRUEBAS.md)

---

## 📌 PASO 2: Probar el Sistema Manualmente (60 segundos)

### Abre la aplicación:
```
Abre: d:\MUSICA\sistemasGestionHospitalaria\index.html
```

### Prueba Admin:
```
Email:    admin@hospital.com
Password: admin123

Click: Iniciar Sesión

✅ Deberías ver: Dashboard ADMIN con opciones
```

### Prueba Logout (LA IMPORTANTE):
```
1. Click en ícono usuario (arriba derecha ▼)
2. Click en: Cerrar Sesión
3. ✅ Deberías volver a LOGIN
4. Abre Consola (F12) → NO debería haber ❌ errors
```

---

## 📌 PASO 3: Verificar Limpieza de Sesión (30 segundos)

**Esto es lo que corregimos - el problema "no cierra la sesión"**

### En la consola del navegador (F12):

Ejecuta después de logout:
```javascript
sessionStorage
```

### ✅ Correcto:
```
Storage {length: 0}
```

### ❌ Incorrecto (lo que teníamos antes del fix):
```
Storage {
  currentUser: '{"email":"admin@hospital...}'
}
```

---

## 🔑 Credenciales de Prueba

### 1. Admin (Acceso Total)
```
Email:    admin@hospital.com
Password: admin123
```

### 2. Doctor (Acceso Limitado)
```
Email:    juan@hospital.com
Password: doctor123
```

### 3. Patient (Acceso Limitado)
```
Email:    carlos@email.com
Password: paciente123
```

---

## ✅ Checklist Final

Marca cuando completes cada paso:

- [ ] Test.html ejecuta sin errores (14/14 pruebas)
- [ ] Login con Admin funciona
- [ ] Dashboard Admin aparece
- [ ] Logout regresa a login
- [ ] sessionStorage está vacío después de logout
- [ ] Sin errores en la consola (F12)
- [ ] Puedo loguear como Doctor
- [ ] Puedo loguear como Paciente
- [ ] Todas las credenciales funcionan
- [ ] Bootstrap componentes se ven bien

---

## 🎯 ¿Qué Fue Arreglado?

**Problema:** "cuando se ejecuta no cierra la seccion"

**Solución (3 cambios en app.js):**

1. ✅ Limpiar DOM en `loadLoginView()`
   ```javascript
   appContainer.innerHTML = '';  // Línea nueva
   ```

2. ✅ Limpiar DOM en `logOut()`
   ```javascript
   appContainer.innerHTML = '';  // Línea nueva
   ```

3. ✅ Corregir href en navbar logout
   ```javascript
   href="#"  // Cambió de "#/"
   ```

**Resultado:** Logout ahora limpia la sesión correctamente ✅

---

## 📚 Documentación Disponible

Si necesitas más información:

| Para... | Lee... |
|---------|--------|
| Entender autenticación | [FLUJO_AUTENTICACION_ROLES.md](FLUJO_AUTENTICACION_ROLES.md) |
| Tutorial paso a paso | [TUTORIAL_LOGIN_ROLES.md](TUTORIAL_LOGIN_ROLES.md) |
| Entender las pruebas | [GUIA_PRUEBAS.md](GUIA_PRUEBAS.md) |
| Verificación final | [GUIA_VERIFICACION_FINAL.md](GUIA_VERIFICACION_FINAL.md) |
| Modelos de datos | [MODELOS_DATOS.md](MODELOS_DATOS.md) |
| Ejemplos CRUD | [GUIA_CRUD.md](GUIA_CRUD.md) |
| Índice rápido | [INDICE_RAPIDO.md](INDICE_RAPIDO.md) |

---

## 🆘 Problemas Comunes

### "Las pruebas fallan"
→ Abre la consola (F12) y busca el error
→ Revisa [GUIA_PRUEBAS.md](GUIA_PRUEBAS.md)

### "El login no funciona"
→ Verifica que escribiste correctamente:
  - Email: `admin@hospital.com` (con .com)
  - Password: `admin123` (sin espacios)

### "No se ve Bootstrap (estilos raros)"
→ Necesitas conexión a internet (CDN)
→ O usa un servidor local en lugar de file://

### "Aún hay datos de usuario después de logout"
→ Abre F12 → Console
→ Ejecuta: `sessionStorage.clear()`
→ Recarga la página

---

## 🚀 ¡Listo!

Si todos los checks estén marcados ✅

**El sistema está 100% funcional y listo para usar**

---

**Última actualización:** Después de fixes de logout
**Tiempo total:** ~5 minutos para verificar todo
**Estado:** ✅ LISTO PARA EJECUTAR
