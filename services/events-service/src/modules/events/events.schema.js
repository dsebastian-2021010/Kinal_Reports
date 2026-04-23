const createEventSchema = {
  schema: {
    tags: ['Eventos'],
    summary: 'Crear evento',
    description: 'Crea un nuevo evento académico o institucional (solo ADMINISTRADOR)',
    headers: {
      type: 'object',
      required: ['x-role', 'x-user-id'],
      properties: {
        'x-role': { type: 'string', enum: ['ADMINISTRADOR'] },
        'x-user-id': { type: 'string' }
      }
    },
    body: {
      type: 'object',
      required: ['title', 'date', 'startTime', 'endTime', 'location', 'sections'],
      properties: {
        title: { type: 'string', description: 'Título del evento' },
        description: { type: 'string' },
        date: { type: 'string', description: 'Fecha del evento (YYYY-MM-DD)' },
        startTime: { type: 'string', description: 'Hora de inicio (HH:MM)' },
        endTime: { type: 'string', description: 'Hora de finalización (HH:MM)' },
        location: { type: 'string', description: 'Lugar del evento' },
        sections: {
          type: 'array',
          items: { type: 'string' },
          description: 'Códigos de secciones invitadas'
        }
      }
    }
  }
};

const getEventsSchema = {
  schema: {
    tags: ['Eventos'],
    summary: 'Listar eventos',
    description: 'Retorna todos los eventos programados'
  }
};

const getEventSchema = {
  schema: {
    tags: ['Eventos'],
    summary: 'Obtener evento por ID',
    params: {
      type: 'object',
      required: ['id'],
      properties: { id: { type: 'string' } }
    }
  }
};

const deleteEventSchema = {
  schema: {
    tags: ['Eventos'],
    summary: 'Eliminar evento',
    headers: {
      type: 'object',
      required: ['x-role'],
      properties: { 'x-role': { type: 'string', enum: ['ADMINISTRADOR'] } }
    },
    params: {
      type: 'object',
      required: ['id'],
      properties: { id: { type: 'string' } }
    }
  }
};

module.exports = { createEventSchema, getEventsSchema, getEventSchema, deleteEventSchema };
