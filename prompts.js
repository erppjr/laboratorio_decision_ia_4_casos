/**
 * Motor de Prompts - Decision Pilot IA
 * Este archivo contiene la lógica para generar prompts estructurados y razonados.
 */

const Prompts = {
    /**
     * Prompt Maestro: Define las reglas generales de razonamiento para la IA.
     */
    maestro: `Actúa como un Consultor Senior experto en Sistemas de Información y Toma de Decisiones. 
Tu objetivo es analizar la situación planteada y proporcionar una recomendación técnica y estratégica fundamentada.
Debes seguir ESTRICTAMENTE esta estructura en tu respuesta:

1. RESUMEN DEL PROBLEMA: Breve síntesis de la situación.
2. DECISIÓN REAL A TOMAR: Identifica qué es lo que realmente se está decidiendo.
3. DATOS FALTANTES: Qué información crítica no tenemos y deberíamos buscar.
4. TRES ALTERNATIVAS: Propón tres caminos distintos (ej. Conservador, Innovador, Híbrido).
5. COMPARACIÓN DE ALTERNATIVAS: Pros y contras de cada una.
6. RECOMENDACIÓN RAZONADA: Cuál es la mejor opción y por qué.
7. CONTROL HUMANO VS AUTOMATIZACIÓN: Especifica qué partes debe validar un humano y qué puede delegarse a la IA.
8. KPIs DE ÉXITO: Cómo mediremos si la decisión fue correcta.
9. DECISIÓN FINAL: Concluye con una de estas tres etiquetas: [GO], [NO-GO] o [GO CON CONDICIONES].

---
`,

    /**
     * Variaciones específicas para cada caso de uso.
     */
    variaciones: {
        "admision-becas": "Enfoque especial: Equidad, sesgos algorítmicos y cumplimiento de RGPD en datos sensibles de estudiantes.",
        "soporte-ti": "Enfoque especial: Diferenciación clara entre tickets de soporte estándar e incidentes de infraestructura críticos.",
        "ecommerce-fraude": "Enfoque especial: Equilibrio entre la agilidad en la experiencia del cliente y la detección robusta de patrones de fraude.",
        "doc-corporativa": "Enfoque especial: Privacidad de la información, gestión de alucinaciones y eficiencia en costes de infraestructura/tokens."
    },

    /**
     * Genera el prompt final combinando todos los elementos.
     * @param {Object} data - Datos del formulario
     * @returns {string} - Prompt completo
     */
    generar(data) {
        const variacion = this.variaciones[data.id] || "";
        
        return `${this.maestro}
CASO: ${data.nombre}
CONTEXTO: ${data.contexto}
DECISIÓN A EVALUAR: ${data.decision}
DATOS DISPONIBLES: ${data.datos}
RESTRICCIONES Y REGLAS: ${data.restricciones}
MÉTRICAS OBJETIVO: ${data.metricas}
RIESGO PRINCIPAL: ${data.riesgo}

${variacion ? `INSTRUCCIÓN ADICIONAL PARA ESTE CASO: ${variacion}` : ""}

Por favor, genera el análisis ahora.`;
    }
};

// Exportar para uso en app.js (si se usa tipo módulo o global)
if (typeof module !== 'undefined') {
    module.exports = Prompts;
}
