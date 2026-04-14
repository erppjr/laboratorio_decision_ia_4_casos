const CASOS_DATA = [
  {
    "id": "admision-becas",
    "nombre": "Admisión y Becas Universitarias",
    "descripcion": "Decidir la implementación de un asistente IA para prevalidar solicitudes de becas.",
    "contexto": "La universidad recibe 5,000 solicitudes de beca al mes. El equipo actual de admisiones está saturado y tarda 3 semanas en dar una respuesta inicial.",
    "decision": "¿Debemos desplegar un asistente con IA para prevalidar solicitudes y resumir expedientes?",
    "datos": "5,000 solicitudes/mes, 15% de expedientes incompletos, 21 días de tiempo de respuesta actual, datos sensibles de estudiantes disponibles.",
    "restricciones": "No se puede perder la equidad en el proceso, el dato es altamente sensible (RGPD), se requiere trazabilidad total de por qué se acepta o rechaza una prevalidación.",
    "metricas": "Reducir el tiempo de respuesta a 48 horas.",
    "riesgo": "Sesos algorítmicos en la selección de candidatos y falta de supervisión humana."
  },
  {
    "id": "soporte-ti",
    "nombre": "Tickets Internos de Soporte TI",
    "descripcion": "Automatizar la clasificación y escalado inicial de incidencias técnicas.",
    "contexto": "El departamento de IT recibe cientos de tickets diarios, muchos de ellos repetitivos (cambio de password, acceso a carpetas).",
    "decision": "¿Conviene automatizar la clasificación y el escalado inicial de tickets internos?",
    "datos": "1,200 tickets/mes, 40% son peticiones estándar, tiempo de primera respuesta actual de 4 horas.",
    "restricciones": "Los incidentes críticos (caída de servidores) deben ser detectados inmediatamente y escalados a un humano sin demora.",
    "metricas": "Objetivo SLA: 15 minutos para clasificación inicial.",
    "riesgo": "Clasificación errónea de incidentes críticos como tickets estándar."
  },
  {
    "id": "ecommerce-fraude",
    "nombre": "Devoluciones y Fraude en E-commerce",
    "descripcion": "Automatizar devoluciones estándar y reservar revisión humana para casos sospechosos.",
    "contexto": "Una tienda de moda online gestiona 10,000 devoluciones al mes. Los costes de logística inversa están afectando al margen de beneficio.",
    "decision": "¿Debería el negocio automatizar devoluciones estándar y dejar la revisión humana para fraude?",
    "datos": "10,000 devoluciones/mes, 3% estimado de fraude, valor medio del pedido 85€.",
    "restricciones": "Pedidos de más de 200€ requieren siempre revisión humana. No queremos penalizar la experiencia de clientes fieles.",
    "metricas": "Reducción del 20% en costes operativos de gestión de devoluciones.",
    "riesgo": "Aumento del fraude por políticas de devolución demasiado permisivas de la IA."
  },
  {
    "id": "doc-corporativa",
    "nombre": "Asistente de Documentación Corporativa",
    "descripcion": "Implementar un sistema RAG para consulta de normativa interna.",
    "contexto": "Los empleados pierden mucho tiempo buscando normativas en el portal interno. Hay más de 2,000 documentos PDF con regulaciones.",
    "decision": "¿Qué arquitectura y política de uso convienen para un asistente que consulte documentación interna?",
    "datos": "800 usuarios activos, 10 consultas/usuario/día, latencia máxima tolerable 2 segundos.",
    "restricciones": "Presupuesto máximo de 500€/mes. Los datos no deben salir de la infraestructura de la empresa si es documentación secreta.",
    "metricas": "Ahorro estimado de 30 minutos semanales por empleado.",
    "riesgo": "Alucinaciones de la IA citando normativas inexistentes o desactualizadas."
  }
];
