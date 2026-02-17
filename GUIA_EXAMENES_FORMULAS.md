# ✅ Exámenes y Fórmulas Médicas - Nueva Funcionalidad

## 📋 Descripción

Se ha agregado una nueva sección **"Exámenes y Fórmulas Médicas"** en el panel del paciente, permitiendo:

✅ **Visualizar** todos los exámenes y fórmulas registrados
✅ **Agregar** nuevos exámenes/fórmulas con modal
✅ **Editar** exámenes existentes  
✅ **Eliminar** exámenes  
✅ **Descargar** como archivo TXT  
✅ **Imprimir** en formato HTML

---

## 🎯 Cómo Acceder

### Como Paciente:
1. **Login** con credenciales de paciente (ej: carlos@email.com / paciente123)
2. En el panel del paciente, verás estos botones en la barra lateral:
   - ✅ Mis Citas
   - ✅ **Exámenes y Fórmulas** ← NUEVO
   - ✅ Información Médica
   - ✅ Mi Perfil

3. Haz clic en **"Exámenes y Fórmulas"**

---

## 🆕 Funcionalidades

### 1. **Ver Exámenes**
Cuando entres a la sección, verás una lista de exámenes en tarjetas con:
- 📝 **Tipo** de examen (Análisis de Sangre, Radiografía, etc.)
- 📅 **Fecha** del examen
- 👨‍⚕️ **Doctor** que realizó el examen (si está registrado)
- 📄 **Descripción** completa de los resultados

### 2. **Agregar Examen**
Botón: **"+ Agregar Examen"**

Se abre un modal con los siguientes campos:
- **Tipo de Examen*** (Dropdown con opciones):
  - Análisis de Sangre
  - Radiografía
  - Ecografía
  - Tomografía Computarizada
  - Resonancia Magnética
  - Electrocardiograma
  - Fórmula Médica
  - Informe de Laboratorio
  - Otro

- **Fecha*** (Date picker)
- **Doctor** (Texto libre - nombre del doctor)
- **Descripción*** (Textarea - resultados detallados)

### 3. **Editar Examen**
Botón: **Editar** (en cada tarjeta)

Abre el modal con los datos pre-cargados para modificar. Los cambios se guardan automáticamente.

### 4. **Eliminar Examen**
Botón: **Eliminar** (en cada tarjeta)

Solicita confirmación antes de eliminar. Una vez eliminado, no puede recuperarse.

### 5. **Descargar**
Botón: **Descargar** (en cada tarjeta)

Descarga el examen como archivo de texto (.txt) con formato:
```
EXAMEN/FÓRMULA MÉDICA

Tipo: [Tipo del examen]
Fecha: [Fecha]
Doctor: [Nombre doctor]

Descripción:
[Contenido completo]

---
Documento generado desde Sistema de Gestión Hospitalaria
[Fecha/Hora actual]
```

### 6. **Imprimir**
Botón: **Imprimir** (en cada tarjeta)

Abre una ventana de impresión con formato HTML profesional:
- Encabezado con título
- Todos los datos del examen
- Pie de página con información de generación
- Optimizado para impresoras

---

## 📱 Interfaz Visual

```
┌─────────────────────────────────────────────┐
│        Exámenes y Fórmulas Médicas          │ [+ Agregar Examen]
├─────────────────────────────────────────────┤
│                                              │
│  ┌────────────────────┐  ┌─────────────────┐│
│  │ Análisis de Sangre │  │ Radiografía     ││
│  │ 2026-02-15         │  │ 2026-02-10      ││
│  │                    │  │                 ││
│  │ Resultado del      │  │ Se aprecia...   ││
│  │ hemograma...       │  │                 ││
│  │ Doctor: Dr. Juan   │  │ Doctor: Dra. M. ││
│  │                    │  │                 ││
│  │ [Edit] [Del]       │  │ [Edit] [Del]    ││
│  │ [Desc] [Print]     │  │ [Desc] [Print]  ││
│  └────────────────────┘  └─────────────────┘│
│                                              │
└─────────────────────────────────────────────┘
```

---

## 💾 Almacenamiento

Los exámenes se guardan en:
- **Local Storage**
- Campo: `examsAndFormulas` en el documento del paciente
- Formato: Array de objetos con propiedades:
  ```javascript
  {
    type: "Análisis de Sangre",
    date: "2026-02-15",
    doctor: "Dr. Juan Pérez",
    description: "Resultados..."
  }
  ```

---

## 🔄 Flujo de Trabajo

### Agregar un Examen:
```
1. Click en "+ Agregar Examen"
   ↓
2. Se abre modal
   ↓
3. Completa los campos (Tipo, Fecha, Doctor, Descripción)
   ↓
4. Click en "Guardar Examen"
   ↓
5. Modal se cierra
   ↓
6. Aparece el nuevo examen en la lista
```

### Editar un Examen:
```
1. Click en botón "Editar" de una tarjeta
   ↓
2. Modal se abre con datos pre-cargados
   ↓
3. Modifica los campos necesarios
   ↓
4. Click en "Guardar Examen"
   ↓
5. Los cambios se reflejan en la tarjeta
```

### Descargar/Imprimir:
```
1. Haz click en "Descargar" → Se descarga TXT
2. Haz click en "Imprimir" → Se abre ventana de impresión
3. Usa los controles del navegador para imprimir
```

---

## 👨‍⚕️ Uso por Doctores/Admins

Como **Doctor** o **Admin**, puedes:
1. Ir a **"Gestión de Pacientes"** (Admin) o **"Mis Pacientes"** (Doctor)
2. Seleccionar un paciente
3. Agregar/editar/eliminar exámenes asociados al paciente

Los exámenes se conectan automáticamente con las citas a través del campo `examResults` en la cita.

---

## 📊 Campos Disponibles en Modal

| Campo | Requerido | Tipo | Descripción |
|-------|-----------|------|-------------|
| Tipo | ✅ | Select | Categoría del examen |
| Fecha | ✅ | Date | Cuándo se realizó |
| Doctor | ❌ | Text | Quién lo hizo |
| Descripción | ✅ | Textarea | Resultados/Detalles |

---

## 🖨️ Formato de Impresión

La impresión incluye:
- Encabezado profesional
- Tipo de examen
- Fecha de realización
- Nombre del doctor
- Descripción completa (preserva saltos de línea)
- Pie de página con fecha de generación

---

## 💡 Consejos de Uso

✅ **Mejor Práctica**: Ingresa el nombre completo del doctor en cada examen  
✅ **Descripción Detallada**: Usa la descripción para valores numéricos y explicaciones  
✅ **Organización**: Los exámenes se ordenan por creación (más nuevos arriba)  
✅ **Respaldo**: Descarga regularmente para tener copias de seguridad  

---

## 🧪 Tipos de Exámenes Predefinidos

El sistema incluye estos tipos de exámenes comunes:

| Tipo | Descripción |
|------|-------------|
| Análisis de Sangre | Hemograma, química sanguínea |
| Radiografía | Rayos X de cualquier parte |
| Ecografía | Ultrasonido diagnóstico |
| Tomografía | TAC de órganos/sistemas |
| Resonancia Magnética | RMN de tejidos blandos |
| Electrocardiograma | EKG del corazón |
| Fórmula Médica | Prescripción de medicamentos |
| Informe de Laboratorio | Análisis de muestras |
| Otro | Tipo de examen no listado |

---

## 🔐 Privacidad y Seguridad

✅ Los exámenes solo son visibles para:
- El paciente dueño del perfil
- Doctores asignados a sus citas
- Administradores del sistema

✅ Los datos se almacenan en localStorage (seguro localmente)

---

**Última actualización:** Febrero 15, 2026  
**Versión:** Sistema v1.2 - Con Exámenes y Fórmulas

