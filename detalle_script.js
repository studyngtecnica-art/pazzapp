document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener el ID de la materia desde la URL
    const params = new URLSearchParams(window.location.search);
    const materiaId = params.get('materiaId');
    const container = document.getElementById('detalle-materia-container');
    
    // Si no hay ID, mostrar error
    if (!materiaId) {
        container.innerHTML = '<h2 style="color: #e74c3c;">Error: No se ha especificado ninguna materia.</h2><p>Vuelve al listado de materias y selecciona una para ver su detalle.</p>';
        return;
    }

    // 2. Buscar la materia en la lista global 'materias' (que viene de data.js)
    const materia = materias.find(m => m.id === materiaId);

    // Si la materia no existe, mostrar error
    if (!materia) {
        container.innerHTML = `<h2 style="color: #e74c3c;">Error: Materia con ID "${materiaId}" no encontrada.</h2>`;
        return;
    }

    // 3. Renderizar la información
    renderMateriaDetalle(materia, container);
});

/**
 * Genera el HTML detallado para la materia.
 * @param {Object} materia - El objeto de la materia con su temario.
 * @param {HTMLElement} container - El contenedor donde se inyectará el HTML.
 */
function renderMateriaDetalle(materia, container) {
    // Actualizar el título de la pestaña del navegador
    document.getElementById('page-title').textContent = `${materia.nombre} - Temario`;

    // Generar la lista de temas (temario)
    let temarioHTML = materia.temario.length > 0
        ? materia.temario.map(tema => `
            <li class="tema-item">
                <span class="tema-nombre">${tema.id}. ${tema.tema}</span>
                </li>
        `).join('')
        : '<p style="font-style: italic; color: #777;">Temario no disponible o en proceso de carga.</p>';

    // Mapeo de modalidad a nombre amigable (debería coincidir con script.js)
    const modalidadNames = {
        'comun': 'Ciclo Básico',
        'informatica': 'Informática',
        'electromecanica': 'Electromecánica',
        'obra': 'Maestro Mayor de Obra',
        'todas': 'Egreso (Prácticas)'
    };
    const modalidadDisplay = modalidadNames[materia.modalidad] || materia.modalidad;


    // Inyectar el HTML principal
    container.innerHTML = `
        <header class="detail-header" style="border-left-color: ${materia.color || 'var(--primary-color)'};">
            <h1 class="materia-title">${materia.nombre}</h1>
            <p class="materia-desc">${materia.descripcion}</p>
        </header>

        <div class="materia-meta">
            <span class="meta-item"><strong>Año:</strong> ${materia.year}°</span>
            <span class="meta-item"><strong>Modalidad:</strong> ${modalidadDisplay}</span>
            <span class="meta-item"><strong>Profesor:</strong> ${materia.profesor}</span>
        </div>

        <h3 class="temario-title" style="color: ${materia.color || 'var(--accent-color)'};">Temario Detallado del Año</h3>
        
        <ul class="temario-list">
            ${temarioHTML}
        </ul>
    `;
    
    // Aplicar estilos para que la sección de detalle se vea bien
    container.style.padding = '30px';
    container.style.backgroundColor = '#fff';
    container.style.borderRadius = '10px';
    container.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
}