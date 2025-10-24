// Formatear números a EUR
function formatEUR(numero) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(numero);
}

// Formatear números sin símbolo de moneda
function formatNumber(numero) {
    return new Intl.NumberFormat('es-ES', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(numero);
}

// Formatear porcentaje
function formatPercent(numero) {
    return new Intl.NumberFormat('es-ES', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(numero) + '%';
}

// Obtener valor de input
function getInputValue(id) {
    const value = parseFloat(document.getElementById(id).value) || 0;
    return value;
}

// Actualizar total de coste de adquisición en tiempo real
function actualizarCosteTotal() {
    const precioCompra = getInputValue('precioCompra');
    const gastosNotaria = getInputValue('gastosNotaria');
    const gastosRegistro = getInputValue('gastosRegistro');
    const gastosITP = getInputValue('gastosITP');
    const gastosGestoria = getInputValue('gastosGestoria');
    const gastosAgencia = getInputValue('gastosAgencia');
    const otrosGastos = getInputValue('otrosGastos');
    const costeMejoras = getInputValue('costeMejoras');

    const total = precioCompra + gastosNotaria + gastosRegistro + gastosITP +
                  gastosGestoria + gastosAgencia + otrosGastos + costeMejoras;

    document.getElementById('costeTotal').textContent = formatEUR(total);
}

// Event listeners para actualizar el total en tiempo real
document.addEventListener('DOMContentLoaded', function() {
    const costInputs = [
        'precioCompra', 'gastosNotaria', 'gastosRegistro', 'gastosITP',
        'gastosGestoria', 'gastosAgencia', 'otrosGastos', 'costeMejoras'
    ];

    costInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', actualizarCosteTotal);
        }
    });

    // Set año actual por defecto
    const currentYear = new Date().getFullYear();
    document.getElementById('anoCalculo').value = currentYear;
});

function validarDatos() {
    const errors = [];

    const valorCatastral = getInputValue('valorCatastral');
    const porcentajeConstruccion = getInputValue('porcentajeConstruccion');
    const precioCompra = getInputValue('precioCompra');
    const anoCalculo = getInputValue('anoCalculo');
    const diasAlquilados = getInputValue('diasAlquilados');

    if (valorCatastral <= 0) {
        errors.push('El Valor Catastral debe ser mayor que 0');
    }

    if (porcentajeConstruccion <= 0 || porcentajeConstruccion > 100) {
        errors.push('El % de Construcción debe estar entre 0 y 100');
    }

    if (precioCompra <= 0) {
        errors.push('El Precio de Compra debe ser mayor que 0');
    }

    if (anoCalculo < 2000 || anoCalculo > 2100) {
        errors.push('El Año Fiscal no es válido');
    }

    if (diasAlquilados < 0 || diasAlquilados > 366) {
        errors.push('Los Días Alquilados deben estar entre 0 y 366');
    }

    if (errors.length > 0) {
        alert('Por favor, corrige los siguientes errores:\n\n' + errors.join('\n'));
        return false;
    }

    return true;
}

function calcular() {
    if (!validarDatos()) {
        return;
    }

    // Obtener datos del inmueble
    const valorCatastral = getInputValue('valorCatastral');
    const porcentajeConstruccion = getInputValue('porcentajeConstruccion');

    // Calcular valor catastral de construcción
    const valorCatastralConstruccion = valorCatastral * (porcentajeConstruccion / 100);

    // Obtener costes de adquisición
    const precioCompra = getInputValue('precioCompra');
    const gastosNotaria = getInputValue('gastosNotaria');
    const gastosRegistro = getInputValue('gastosRegistro');
    const gastosITP = getInputValue('gastosITP');
    const gastosGestoria = getInputValue('gastosGestoria');
    const gastosAgencia = getInputValue('gastosAgencia');
    const otrosGastos = getInputValue('otrosGastos');
    const costeMejoras = getInputValue('costeMejoras');

    // Calcular coste total de adquisición
    const costeTotal = precioCompra + gastosNotaria + gastosRegistro + gastosITP +
                       gastosGestoria + gastosAgencia + otrosGastos + costeMejoras;

    // Calcular coste de adquisición de la construcción (aplicando mismo % que catastro)
    const costeAdquisicionConstruccion = costeTotal * (porcentajeConstruccion / 100);

    // Base de amortización: MAYOR entre valor catastral construcción y coste adquisición construcción
    const baseAmortizacion = Math.max(valorCatastralConstruccion, costeAdquisicionConstruccion);

    // Amortización anual (3%)
    const amortizacionAnual = baseAmortizacion * 0.03;

    // Obtener datos de alquiler
    const anoCalculo = getInputValue('anoCalculo');
    const diasAlquilados = getInputValue('diasAlquilados');

    // Determinar días totales del año (considerar años bisiestos)
    const diasAnio = esBisiesto(anoCalculo) ? 366 : 365;

    // Calcular amortización deducible (prorrateada)
    const amortizacionDeducible = amortizacionAnual * (diasAlquilados / diasAnio);

    // Mostrar resultados
    document.getElementById('valorCatastralConstruccion').textContent = formatEUR(valorCatastralConstruccion);
    document.getElementById('costeAdquisicionConstruccion').textContent = formatEUR(costeAdquisicionConstruccion);
    document.getElementById('baseAmortizacion').textContent = formatEUR(baseAmortizacion);
    document.getElementById('amortizacionAnual').textContent = formatEUR(amortizacionAnual);
    document.getElementById('ratioAlquiler').textContent = `${diasAlquilados} / ${diasAnio}`;
    document.getElementById('amortizacionDeducible').textContent = formatEUR(amortizacionDeducible);
    document.getElementById('resumenDeduccion').textContent = formatEUR(amortizacionDeducible);

    // Generar tabla de amortización
    generarTablaAmortizacion(baseAmortizacion, amortizacionAnual, anoCalculo, diasAlquilados, diasAnio);

    // Mostrar sección de resultados
    document.getElementById('resultados').style.display = 'block';

    // Scroll suave a resultados
    setTimeout(() => {
        document.getElementById('resultados').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

function esBisiesto(ano) {
    return (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0);
}

function generarTablaAmortizacion(baseAmortizacion, amortizacionAnual, anoInicial, diasAlquilados, diasAnio) {
    const tbody = document.getElementById('tablaAmortizacionBody');
    tbody.innerHTML = '';

    // Calcular años hasta amortizar completamente (máximo 33 años para 3% anual, pero mostramos 30)
    const anosProyeccion = 30;
    let amortizacionAcumulada = 0;

    // Amortización anual prorrateada
    const amortizacionAnualProrrateada = amortizacionAnual * (diasAlquilados / diasAnio);

    for (let i = 0; i < anosProyeccion; i++) {
        const ano = anoInicial + i;

        // Calcular amortización del año
        let amortizacionAno = amortizacionAnualProrrateada;

        // Si la amortización acumulada más la del año supera la base, ajustar
        if (amortizacionAcumulada + amortizacionAno > baseAmortizacion) {
            amortizacionAno = baseAmortizacion - amortizacionAcumulada;
        }

        amortizacionAcumulada += amortizacionAno;
        const valorResidual = baseAmortizacion - amortizacionAcumulada;
        const porcentajeAmortizado = (amortizacionAcumulada / baseAmortizacion) * 100;

        const row = tbody.insertRow();
        row.innerHTML = `
            <td><strong>${ano}</strong></td>
            <td>${formatEUR(amortizacionAno)}</td>
            <td>${formatEUR(amortizacionAcumulada)}</td>
            <td>${formatEUR(valorResidual)}</td>
            <td>${formatPercent(porcentajeAmortizado)}</td>
        `;

        // Resaltar la primera fila (año actual)
        if (i === 0) {
            row.style.background = '#dbeafe';
            row.style.fontWeight = '600';
        }

        // Si ya amortizamos el 100%, parar
        if (amortizacionAcumulada >= baseAmortizacion) {
            break;
        }
    }

    // Si no se ha amortizado todo en 30 años, añadir nota
    if (amortizacionAcumulada < baseAmortizacion) {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td colspan="5" style="text-align: center; font-style: italic; color: #6b7280; padding: 1rem;">
                La tabla muestra una proyección de ${anosProyeccion} años. Con el ritmo actual de alquiler (${diasAlquilados} días/año),
                la amortización completa se alcanzaría en aproximadamente ${Math.ceil(baseAmortizacion / amortizacionAnualProrrateada)} años.
            </td>
        `;
    }
}

function imprimirResultados() {
    window.print();
}

function nuevaCalculacion() {
    if (confirm('¿Deseas realizar una nueva calculación? Se borrarán los datos actuales.')) {
        // Resetear formulario
        document.querySelectorAll('input[type="number"]').forEach(input => {
            if (input.id !== 'anoCalculo') {
                input.value = '';
            }
        });

        // Actualizar total
        actualizarCosteTotal();

        // Ocultar resultados
        document.getElementById('resultados').style.display = 'none';

        // Scroll al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Permitir Enter para calcular
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        calcular();
    }
});
