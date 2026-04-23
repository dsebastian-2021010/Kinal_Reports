const updateStatusSchema = {
  schema: {
    tags: ['Estado Docente'],
    summary: 'Actualizar estado del profesor',
    description: 'Permite al profesor actualizar su estado actual en tiempo real',
    headers: {
      type: 'object',
      required: ['x-role', 'x-user-id'],
      properties: {
        'x-role': { type: 'string', enum: ['PROFESOR'] },
        'x-user-id': { type: 'string' }
      }
    },
    body: {
      type: 'object',
      required: ['status'],
      properties: {
        status: {
          type: 'string',
          enum: ['IN_CLASS', 'AVAILABLE', 'LUNCH', 'EVENT', 'ABSENT'],
          description: 'Estado actual del profesor'
        },
        currentClassroom: { type: 'string', description: 'Salón o laboratorio actual' },
        currentSectionCode: { type: 'string', description: 'Código de sección que está impartiendo' },
        notes: { type: 'string', description: 'Notas adicionales' }
      }
    }
  }
};

const getStatusSchema = {
  schema: {
    tags: ['Estado Docente'],
    summary: 'Ver estado de un profesor',
    description: 'Retorna el estado actual de un profesor específico',
    params: {
      type: 'object',
      required: ['teacherId'],
      properties: {
        teacherId: { type: 'string', description: 'ID del profesor' }
      }
    }
  }
};

const getAllStatusSchema = {
  schema: {
    tags: ['Estado Docente'],
    summary: 'Ver estado de todos los profesores',
    description: 'Retorna el estado actual de todos los profesores del instituto'
  }
};

module.exports = { updateStatusSchema, getStatusSchema, getAllStatusSchema };
