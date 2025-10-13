// Variable global para almacenar todas las materias y la modalidad actual
let currentModalidad = null;
let allMaterias = typeof materias !== 'undefined' ? materias : []; // 'materias' viene de data.js

document.addEventListener('DOMContentLoaded', () => {
    const filterButtonsContainer = document.getElementById('modalidad-buttons');
    const materiasContainer = document.getElementById('materias-container');
    
    if (filterButtonsContainer) {
        renderModalidadButtons(filterButtonsContainer);
    }

    // Inicialmente, mostramos un mensaje pidiendo seleccionar una modalidad
    if (materiasContainer) {
        materiasContainer.innerHTML = '<p style="text-align:center; padding: 40px; font-size: 1.1em; color: #555;">Por favor, selecciona una modalidad para ver las materias disponibles, o "Ciclo Básico" para ver 1°, 2° y 3° año.</p>';
    }
});

// =========================================================================
// FUNCIÓN 1: GENERAR BOTONES DE MODALIDAD (Primer Nivel de Filtro)
// =========================================================================
function renderModalidadButtons(container) {
    // Obtenemos una lista única de modalidades
    const modalidadesUnicas = [...new Set(allMaterias.map(m => m.modalidad))].sort();
    
    // Mapeo de valores técnicos a nombres amigables para el usuario
    const names = {
        'comun': 'Ciclo Básico (1°-3°)',
        'informatica': 'Informática',
        'electromecanica': 'Electromecánica',
        'obra': 'Maestro Mayor de Obra',
        'todas': 'Séptimo Año (Prácticas)' // No se usará como botón, sino como filtro de inclusión
    };

    modalidadesUnicas.forEach(modalidad => {
        // Excluimos 'todas' de la creación de botones de modalidad
        if (modalidad === 'todas') return; 
        
        const btn = document.createElement('button');
        btn.textContent = names[modalidad] || modalidad;
        btn.classList.add('filter-btn');
        btn.dataset.filter = modalidad;

        btn.addEventListener('click', () => {
            filterByModalidad(btn, modalidad);
        });
        container.appendChild(btn);
    });
}

// =========================================================================
// FUNCIÓN 2: FILTRAR POR MODALIDAD (Lógica de Inclusión)
// =========================================================================
function filterByModalidad(clickedButton, modalidad) {
    currentModalidad = modalidad;
    
    // 1. Actualizar la clase 'active' de los botones de modalidad
    const buttons = document.getElementById('modalidad-buttons').querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    clickedButton.classList.add('active');

    // 2. Filtrar las materias:
    const filteredMaterias = allMaterias.filter(m => {
        // El Ciclo Básico es estricto (solo 'comun').
        if (modalidad === 'comun') {
            return m.modalidad === 'comun';
        } 
        // Las modalidades técnicas incluyen sus propias materias Y la materia con modalidad 'todas' (7mo año).
        else if (m.modalidad === modalidad || m.modalidad === 'todas') {
             return true;
        }
        return false;
    });
    
    // 3. Re-renderizar los botones de año
    renderYearButtons(filteredMaterias);
    
    // 4. Mostrar todas las materias de esa modalidad inicialmente
    const materiasContainer = document.getElementById('materias-container');
    renderMaterias(filteredMaterias, materiasContainer);

    // 5. Asegurar que el botón "Todos los Años" esté activo
    const btnAll = document.querySelector('#year-filter-container .filter-btn[data-filter="all"]');
    if (btnAll) {
        const yearButtons = document.querySelectorAll('#year-filter-container .filter-btn');
        yearButtons.forEach(btn => btn.classList.remove('active'));
        btnAll.classList.add('active');
    }
}


// =========================================================================
// FUNCIÓN 3: GENERAR BOTONES DE AÑO (Segundo Nivel de Filtro)
// =========================================================================
function renderYearButtons(materiasFiltradas) {
    const buttonsContainer = document.getElementById('year-filter-container');
    buttonsContainer.classList.remove('hidden'); // Mostrar el contenedor de años
    buttonsContainer.innerHTML = ''; // Limpiamos botones anteriores

    // Obtenemos años únicos de las materias filtradas y los ordenamos
    const aniosUnicos = [...new Set(materiasFiltradas.map(m => m.year))].sort((a, b) => a - b);
    const materiasContainer = document.getElementById('materias-container');

    // Botón "Mostrar Todos"
    const btnAll = createYearButton('Todos los Años', 'all', materiasContainer);
    buttonsContainer.appendChild(btnAll);

    // Botones por Año
    aniosUnicos.forEach(anio => {
        const btn = createYearButton(`Año ${anio}°`, anio.toString(), materiasContainer);
        buttonsContainer.appendChild(btn);
    });

    // Función auxiliar para crear botones de año y adjuntar el listener
    function createYearButton(text, filterValue, container) {
        const btn = document.createElement('button');
        btn.textContent = text;
        btn.classList.add('filter-btn');
        btn.dataset.filter = filterValue;

        btn.addEventListener('click', (e) => {
            handleYearFilterClick(e.currentTarget, filterValue, container);
        });
        return btn;
    }
}


// =========================================================================
// FUNCIÓN 4: MANEJAR EL CLIC DEL FILTRO DE AÑO
// =========================================================================
function handleYearFilterClick(clickedButton, filterValue, sectionsContainer) {
    // 1. Actualizar la clase 'active' de los botones de año
    const buttons = sectionsContainer.parentNode.querySelectorAll('#year-filter-container .filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    clickedButton.classList.add('active');

    // 2. Mostrar u ocultar las secciones de años
    const yearSections = sectionsContainer.querySelectorAll('.year-section');
    yearSections.forEach(section => {
        if (filterValue === 'all' || section.dataset.anio === filterValue) {
            section.classList.remove('hidden');
        } else {
            section.classList.add('hidden');
        }
    });
}

// =========================================================================
// FUNCIÓN 5: GENERAR EL CONTENIDO DE MATERIAS (Tarjetas y Carrusel)
// =========================================================================
function renderMaterias(materiasList, container) {
    // 1. Agrupar materias por año
    const materiasPorAnio = materiasList.reduce((acc, materia) => {
        const anio = materia.year;
        if (!acc[anio]) { acc[anio] = []; }
        acc[anio].push(materia);
        return acc;
    }, {});

    // 2. Ordenar los años
    const aniosOrdenados = Object.keys(materiasPorAnio).sort((a, b) => a - b);
    const fragment = document.createDocumentFragment();

    container.innerHTML = ''; // Limpiamos el contenedor

    // Mostrar mensaje si no hay materias
    if (materiasList.length === 0) {
         container.innerHTML = '<p style="text-align:center; padding: 40px; color: #e74c3c;">No hay materias disponibles para esta modalidad.</p>';
         return;
    }
    
    // 3. Iterar sobre los años y generar el HTML
    aniosOrdenados.forEach(anio => {
        const section = document.createElement('section');
        section.classList.add('year-section');
        section.dataset.anio = anio; 
        
        // Asignamos un ID único al contenedor del carrusel para poder manipularlo
        const carouselId = `carousel-anio-${anio}`;

        const title = document.createElement('h3');
        title.textContent = `Año ${anio}°`;
        section.appendChild(title);

        // Controles del Carrusel (Botones de Desplazamiento)
        const controlsDiv = document.createElement('div');
        controlsDiv.classList.add('carousel-controls');
        controlsDiv.innerHTML = `
            <button class="carousel-btn" data-direction="prev" data-target="${carouselId}">← Anterior</button>
            <button class="carousel-btn" data-direction="next" data-target="${carouselId}">Siguiente →</button>
        `;
        section.appendChild(controlsDiv);

        const cardGrid = document.createElement('div');
        cardGrid.classList.add('card-grid');
        cardGrid.id = carouselId; // Establecemos el ID para el script de desplazamiento

        // 4. Generar las tarjetas de materia
        materiasPorAnio[anio].forEach(materia => {
            const card = document.createElement('div');
            card.classList.add('materia-card');
            card.style.borderLeftColor = materia.color || 'var(--secondary-color)';

            card.innerHTML = `
                <h4>${materia.nombre}</h4>
                <p>${materia.descripcion}</p>
                <div class="card-footer">
                    <span class="profesor">Profesor: ${materia.profesor}</span>
                    <a href="detalle.html?materiaId=${materia.id}">Ver Temas</a>
                </div>
            `;
            cardGrid.appendChild(card);
        });

        section.appendChild(cardGrid);
        fragment.appendChild(section);
    });

    container.appendChild(fragment);

    // 5. Adjuntar la lógica de desplazamiento del carrusel después de inyectar el HTML
    attachCarouselListeners();
}


// =========================================================================
// FUNCIÓN 6: LÓGICA DE DESPLAZAMIENTO DEL CARRUSEL
// =========================================================================
function attachCarouselListeners() {
    document.querySelectorAll('.carousel-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const direction = e.currentTarget.dataset.direction;
            const targetId = e.currentTarget.dataset.target;
            const carousel = document.getElementById(targetId);

            if (!carousel) return;

            // El ancho de la tarjeta es fijo (300px) + el gap (30px) = 330px
            const scrollAmount = 330; 
            
            if (direction === 'next') {
                carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            } else if (direction === 'prev') {
                carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            }
        });
    });
}