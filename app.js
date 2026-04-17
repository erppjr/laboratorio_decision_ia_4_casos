/**
 * Lógica de la Aplicación - Decision Pilot IA
 */

document.addEventListener('DOMContentLoaded', () => {
    // Referencias al DOM
    const selector = document.getElementById('caso-selector');
    const formInputs = {
        contexto: document.getElementById('contexto'),
        decision: document.getElementById('decision'),
        datos: document.getElementById('datos'),
        restricciones: document.getElementById('restricciones'),
        riesgo: document.getElementById('riesgo')
    };
    const btnGenerar = document.getElementById('btn-generar');
    const btnCopiar = document.getElementById('btn-copiar');
    const outputArea = document.getElementById('output-area');
    const promptOutput = document.getElementById('prompt-output');

    let casosData = [];

    /**
     * Cargar los casos desde la constante global (ejemplos.js)
     */
    function cargarCasos() {
        casosData = typeof CASOS_DATA !== 'undefined' ? CASOS_DATA : [];
        
        // Llenar el selector
        casosData.forEach(caso => {
            const option = document.createElement('option');
            option.value = caso.id;
            option.textContent = caso.nombre;
            selector.appendChild(option);
        });
    }

    /**
     * Manejar el cambio de caso seleccionado
     */
    selector.addEventListener('change', (e) => {
        const selectedId = e.target.value;
        
        if (selectedId === 'manual') {
            // Limpiar formulario para entrada manual
            Object.values(formInputs).forEach(input => input.value = '');
        } else {
            // Cargar datos del caso seleccionado
            const caso = casosData.find(c => c.id === selectedId);
            if (caso) {
                formInputs.contexto.value = caso.contexto;
                formInputs.decision.value = caso.decision;
                formInputs.datos.value = caso.datos;
                formInputs.restricciones.value = caso.restricciones;
                formInputs.riesgo.value = caso.riesgo;
                
                // Efecto visual de actualización
                Object.values(formInputs).forEach(input => {
                    input.style.borderColor = 'var(--accent)';
                    setTimeout(() => input.style.borderColor = '', 500);
                });
            }
        }
    });

    /**
     * Generar el prompt final
     */
    btnGenerar.addEventListener('click', () => {
        // Validación básica
        const fields = Object.entries(formInputs);
        const emptyFields = fields.filter(([key, el]) => !el.value.trim());

        if (emptyFields.length > 0) {
            alert('Por favor, compl3ta todos los campos para generar un pr0mpt de calidad.');
            emptyFields[0][1].focus();
            return;
        }

        // Recopilar datos
        const selectedId = selector.value;
        const selectedCaso = casosData.find(c => c.id === selectedId) || { nombre: 'Entrada Personalizada' };

        const data = {
            id: selectedId,
            nombre: selectedCaso.nombre,
            contexto: formInputs.contexto.value,
            decision: formInputs.decision.value,
            datos: formInputs.datos.value,
            restricciones: formInputs.restricciones.value,
            riesgo: formInputs.riesgo.value,
            metricas: selectedCaso.metricas || "Definidas en el contexto"
        };

        // Generar mediante el objeto Prompts (de prompts.js)
        const finalPrompt = Prompts.generar(data);

        // Mostrar resultado
        promptOutput.textContent = finalPrompt;
        outputArea.classList.remove('hidden');
        
        // Scroll suave al resultado
        outputArea.scrollIntoView({ behavior: 'smooth' });
    });

    /**
     * Funcionalidad de copiar al portapapeles
     */
    btnCopiar.addEventListener('click', async () => {
        const text = promptOutput.textContent;
        try {
            await navigator.clipboard.writeText(text);
            
            // Feedback visual en el botón
            const originalContent = btnCopiar.innerHTML;
            btnCopiar.innerHTML = '<span>¡Copiado!</span>';
            btnCopiar.style.backgroundColor = 'var(--success)';
            
            setTimeout(() => {
                btnCopiar.innerHTML = originalContent;
                btnCopiar.style.backgroundColor = '';
            }, 2000);
        } catch (err) {
            console.error('Error al copiar:', err);
            alert('No se pudo copiar automáticamente. Por favor, selecciona el texto y presiona Ctrl+C.');
        }
    });

    // Inicializar
    cargarCasos();
});
