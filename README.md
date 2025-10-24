# 🏠 Calculadora de Amortización para Vivienda Turística

Aplicación web para calcular la amortización fiscal de viviendas turísticas destinadas a alquiler por personas físicas en España, conforme a la normativa del IRPF.

## 📋 Características

- ✅ Cálculo automático de amortización según normativa de la Agencia Tributaria
- ✅ Aplicación correcta del 3% sobre valor de construcción (excluyendo suelo)
- ✅ Prorrateo automático por días efectivamente alquilados
- ✅ Inclusión de todos los gastos amortizables de compra
- ✅ Tabla de amortización proyectada a 30 años
- ✅ Interfaz moderna, intuitiva y responsive
- ✅ Tooltips informativos en cada campo
- ✅ Actualización en tiempo real del coste total
- ✅ Función de impresión de resultados

## 🎯 Normativa Aplicada

### Base Legal

Según la normativa de la Agencia Tributaria española para el IRPF:

1. **Porcentaje de amortización**: 3% anual
2. **Base de cálculo**: Mayor valor entre:
   - Valor catastral de la construcción (sin suelo)
   - Coste de adquisición de la construcción (sin suelo)
3. **Prorrateo temporal**: La amortización se prorratea por los días que el inmueble ha estado efectivamente alquilado

### Gastos Amortizables Incluidos

El coste de adquisición incluye:

- **Precio de compra** del inmueble
- **Gastos de compra**:
  - Notaría
  - Registro de la Propiedad
  - ITP (Impuesto de Transmisiones Patrimoniales) o IVA
  - Gestoría
  - Agencia inmobiliaria
  - Otros gastos inherentes a la adquisición
- **Reformas de mejora**: Solo mejoras que aumenten el valor (NO reparaciones)

### Distinción Construcción vs Suelo

Se utiliza el porcentaje de construcción indicado en el valor catastral para:
- Calcular el valor catastral de la construcción
- Aplicar el mismo porcentaje al coste total de adquisición

La amortización solo aplica sobre la **construcción**, nunca sobre el suelo.

## 🚀 Uso de la Aplicación

### Instalación

1. Clona este repositorio o descarga los archivos
2. Abre `index.html` en cualquier navegador moderno
3. No requiere servidor ni instalación adicional

### Pasos para Calcular

1. **Datos del Inmueble**
   - Introduce el valor catastral total (del recibo del IBI)
   - Indica el % de construcción (aparece en el catastro o recibo IBI)

2. **Coste de Adquisición**
   - Precio de compra
   - Todos los gastos de la compra (notaría, registro, ITP, etc.)
   - Reformas de mejora realizadas

3. **Datos de Alquiler**
   - Año fiscal a calcular
   - Días que estuvo efectivamente alquilado

4. **Calcular**
   - Presiona el botón "Calcular Amortización"
   - Revisa los resultados y la tabla de proyección

## 📊 Ejemplo Práctico

### Caso de Uso

**Vivienda comprada en 2023:**
- Valor catastral: 150.000 €
- % Construcción según catastro: 80%
- Precio de compra: 200.000 €
- Gastos de compra:
  - Notaría: 1.200 €
  - Registro: 800 €
  - ITP (8%): 16.000 €
  - Gestoría: 600 €
  - Agencia: 4.000 €
- Reforma de cocina y baños: 15.000 €
- Días alquilado en 2024: 200 días

**Cálculo:**

1. Valor catastral construcción: 150.000 € × 80% = **120.000 €**
2. Coste total adquisición: 200.000 + 1.200 + 800 + 16.000 + 600 + 4.000 + 15.000 = **237.600 €**
3. Coste adquisición construcción: 237.600 € × 80% = **190.080 €**
4. Base amortización (mayor): **190.080 €**
5. Amortización anual: 190.080 € × 3% = **5.702,40 €**
6. Amortización deducible: 5.702,40 € × (200/365) = **3.124,27 €**

**Resultado**: Podrás deducir **3.124,27 €** en tu IRPF de 2024.

## 💡 Consejos y Notas Importantes

### Sobre los Gastos

- **SÍ son amortizables**: Notaría, registro, ITP/IVA, gestoría, agencia, reformas de mejora
- **NO son amortizables**: Gastos de mantenimiento, reparaciones ordinarias, muebles (se amortizan aparte al 10%)

### Sobre las Reformas

- **Mejoras** (amortizables): Ampliación, nueva instalación, cambio de uso, mejora de eficiencia energética
- **Reparaciones** (no amortizables en el inmueble): Pintura, arreglos, mantenimiento ordinario

### Peculiaridades del Alquiler Turístico

- ⚠️ **NO aplica** la reducción del 60% (solo para vivienda habitual del inquilino)
- ✅ **SÍ se prorratean** todos los gastos por días alquilados
- ✅ Los muebles y enseres se amortizan al 10% anual (no incluido en esta calculadora)

## 🔧 Características Técnicas

- **Tecnologías**: HTML5, CSS3, JavaScript vanilla
- **Compatible**: Todos los navegadores modernos (Chrome, Firefox, Safari, Edge)
- **Responsive**: Optimizado para móviles, tablets y escritorio
- **Sin dependencias**: No requiere librerías externas
- **Offline**: Funciona sin conexión a internet

## 📱 Funcionalidades Adicionales

- 🖨️ **Impresión**: Imprime los resultados para archivar
- 🔄 **Nueva Calculación**: Reinicia los campos fácilmente
- 📊 **Tabla de Proyección**: Visualiza la amortización a 30 años
- 💬 **Tooltips**: Ayuda contextual en cada campo
- ⚡ **Cálculo en Tiempo Real**: Actualización automática del coste total

## ⚖️ Advertencia Legal

Esta calculadora es una herramienta informativa basada en la normativa general de la Agencia Tributaria española. Los resultados son orientativos y pueden variar según circunstancias específicas.

**Se recomienda consultar con un asesor fiscal profesional** para:
- Validar los cálculos en tu caso particular
- Identificar posibles deducciones adicionales
- Asegurar el cumplimiento normativo completo

## 📚 Referencias

- [Agencia Tributaria - Amortización IRPF 2024](https://sede.agenciatributaria.gob.es/)
- Artículo 23 Ley IRPF - Rendimientos de capital inmobiliario
- Reglamento IRPF - Gastos deducibles

## 🤝 Contribuciones

Esta es una herramienta de código abierto. Las sugerencias y mejoras son bienvenidas.

## 📄 Licencia

Uso libre para fines educativos e informativos.

---

**Versión**: 1.0
**Última actualización**: Octubre 2024
**Normativa**: IRPF España 2024
