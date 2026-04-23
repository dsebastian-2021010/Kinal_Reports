const createScheduleSchema = {
  schema: {
    tags: ['Horarios'],
    summary: 'Crear entrada de horario',
    description: 'Crea un bloque de horario para una sección (solo ADMINISTRADOR)',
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
      required: ['sectionCode', 'subject', 'teacherId', 'classroom', 'day', 'startTime', 'endTime'],
      properties: {
        sectionCode: { type: 'string', description: 'Código de sección (ej: IN6AM)' },
        subject: { type: 'string', description: 'Materia o asignatura' },
        teacherId: { type: 'string', description: 'ID del profesor asignado' },
        classroom: { type: 'string', description: 'Salón o laboratorio' },
        day: {
          type: 'string',
          enum: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
          description: 'Día de la semana'
        },
        startTime: { type: 'string', description: 'Hora de inicio (HH:MM)' },
        endTime: { type: 'string', description: 'Hora de fin (HH:MM)' }
      }
    }
  }
};

const getSchedulesSchema = {
  schema: {
    tags: ['Horarios'],
    summary: 'Listar horarios',
    description: 'Retorna todos los bloques de horario registrados'
  }
};

const getScheduleSchema = {
  schema: {
    tags: ['Horarios'],
    summary: 'Obtener horario por ID',
    params: {
      type: 'object',
      required: ['id'],
      properties: { id: { type: 'string' } }
    }
  }
};

const deleteScheduleSchema = {
  schema: {
    tags: ['Horarios'],
    summary: 'Eliminar bloque de horario',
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

module.exports = { createScheduleSchema, getSchedulesSchema, getScheduleSchema, deleteScheduleSchema };
