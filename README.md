# 🍯 DigoN - Sistema de Gestión de Riesgos y Oportunidades

## 🛡️ "Defensas naturales en cada mordida"

Sistema web completo para la identificación, evaluación y control de riesgos y oportunidades según metodología ISO 31000, personalizado para **DigoN** - empresa colombiana de gomitas naturales funcionales.

## 🏭 Sobre DigoN

**DigoN** es una empresa innovadora de Medellín, Colombia, dedicada a la elaboración de gomitas naturales que fortalecen el sistema inmunológico. Fundada en 2023, produce gomitas elaboradas con miel, limón, jengibre, ajo y cebolla, libres de colorantes artificiales y conservantes.

### Productos:
- 🧒 **DigoN Kids**: Gomitas para niños con figuras divertidas
- 👩‍💼 **DigoN Adults**: Fórmula concentrada para adultos
- 🎁 **DigoN Mix**: Surtido premium para toda la familia

## 🎯 Objetivo del Proyecto

Aplicar la metodología de identificación, evaluación y control de riesgos y oportunidades en los tres procesos clave de DigoN:
1. **Producción y Control de Calidad**
2. **Abastecimiento y Compras**
3. **Comercialización y Ventas**

## 📁 Estructura del Proyecto

```
MatrizRyO/
├── index.html                      # Dashboard principal con resumen ejecutivo
├── Riesgos.html                    # Etapas 1-3: Identificación de procesos, riesgos y análisis
├── TabEvaluacion.html              # Etapa 4: Evaluación de riesgo bruto
├── clasificacionControles.html     # Etapas 5 y 7: Controles y evidencias
├── CriteriosImpactos.html         # Criterios de probabilidad e impacto
├── MatrizFinal.html               # Etapa 8: Matriz final integrada
├── app.js                         # Lógica de la aplicación
├── styles.css                     # Estilos con tema DIGON
└── assets/                        # Carpeta para el logo
    └── logo.png
```

## ✅ Etapas Implementadas

### Etapa 1: Identificación de Procesos
- Selección de 3 procesos clave
- Justificación de cada proceso

### Etapa 2: Identificación de Riesgos y Oportunidades
- Al menos 1 riesgo y 1 oportunidad por proceso
- Registro en tabla estructurada

### Etapa 3: Análisis de Causas y Consecuencias
- Causas que originan cada riesgo
- Consecuencias si se materializa

### Etapa 4: Evaluación del Riesgo Bruto
- Criterios de probabilidad (1-5)
- Criterios de impacto (1-5)
- Cálculo automático usando matrices de valoración
- Clasificación: Bajo, Medio, Alto

### Etapa 5: Definición de Controles
- Controles preventivos, detectivos y correctivos
- Asignación de responsables

### Etapa 6: Evaluación del Riesgo Residual
- Cálculo automático después de aplicar controles
- Reducción basada en cantidad de controles

### Etapa 7: Evidencias del Control
- Documentación de cómo se demuestra el control
- Registros y evidencias

### Etapa 8: Matriz Final
- Integración de todas las etapas
- Visualización completa
- Análisis por proceso
- Resumen de controles

## 🎨 Características Principales

### Dashboard Interactivo
- KPIs principales (Procesos, Riesgos, Oportunidades, Controles)
- Distribución de riesgos por nivel con barras animadas
- Estado de completitud del proyecto
- Alertas y recomendaciones inteligentes

### Matrices de Valoración
- **Riesgos**: Matriz 3x3 (P: 1,3,5 | I: 1,2,3)
  - Verde: Importancia Baja (1-3)
  - Amarillo: Importancia Media (4-9)
  - Rojo: Importancia Alta (10-15)

- **Oportunidades**: Matriz 2x2 (P: 3,5 | I: 1,3)
  - Gris: Importancia Baja (≤3)
  - Azul: Importancia Media (4-9)
  - Naranja: Importancia Alta (≥10)

### Formularios Desplegables
- Todos los formularios son colapsables
- Mejor organización del espacio
- Interfaz limpia y moderna

### Persistencia de Datos
- Almacenamiento en localStorage
- Los datos se mantienen entre sesiones
- No requiere base de datos

### Exportación
- Impresión/PDF desde cualquier página
- Matriz final lista para presentación

## 🚀 Cómo Usar

### 🎉 Datos Precargados
El sistema viene con **datos de ejemplo de DigoN** ya cargados:
- ✅ 3 procesos clave identificados
- ✅ 6 riesgos y oportunidades (2 por proceso)
- ✅ 6 evaluaciones completas
- ✅ 7 controles implementados

### 📝 Flujo de Trabajo
1. **Inicio**: Abrir `index.html` en el navegador
2. **Revisar Dashboard**: Ver KPIs y estado de completitud
3. **Explorar Datos**: Navegar por las diferentes secciones
4. **Modificar**: Agregar, editar o eliminar datos según necesidad
5. **Matriz Final**: Ver matriz completa integrada
6. **Exportar**: Imprimir o exportar a PDF

### 🔄 Reiniciar Datos
Para volver a cargar los datos de ejemplo de DigoN:
1. Ir al Dashboard
2. Hacer clic en "Limpiar Datos"
3. Recargar la página

## 🎓 Cumplimiento del Taller

✅ Tres procesos clave identificados y justificados
✅ Al menos un riesgo y una oportunidad por proceso
✅ Análisis de causas y consecuencias completo
✅ Evaluación de riesgo bruto (probabilidad × impacto)
✅ Controles definidos con responsables
✅ Evidencias de control documentadas
✅ Evaluación de riesgo residual
✅ Matriz final integrada

## 🎨 Diseño

- **Tema**: Colores DIGON (Amarillo #FFD54F y Naranja #FF9800)
- **Responsive**: Se adapta a cualquier dispositivo
- **Animaciones**: Transiciones suaves y efectos hover
- **Iconos**: Emojis para mejor UX

## 💾 Tecnologías

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- JavaScript (Vanilla)
- LocalStorage para persistencia

## 📝 Notas

- Todos los datos se almacenan localmente en el navegador
- No requiere conexión a internet después de cargar
- Compatible con Chrome, Firefox, Edge, Safari
- Optimizado para impresión

## 👥 Modalidad

- Grupos de 3 o 4 estudiantes
- Organización real o ficticia
- Tres procesos clave seleccionados

---

**Desarrollado para**: Taller de Gestión de Riesgos y Oportunidades
**Basado en**: ISO 31000:2018 - Gestión de Riesgos
