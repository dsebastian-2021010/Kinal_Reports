const createSectionSchema = {
  schema: {
    tags: ['Secciones'],
    summary: 'Crear sección',
    description: 'Crea una nueva sección técnica (solo ADMINISTRADOR)',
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
      required: ['code', 'career', 'grade', 'shift'],
      properties: {
        code: { type: 'string', description: 'Código de sección (ej: IN6AM)' },
        career: { type: 'string', description: 'Carrera técnica (ej: Informática, Electrónica)' },
        grade: { type: 'number', description: 'Grado (1 al 6)' },
        shift: { type: 'string', enum: ['AM', 'PM'], description: 'Jornada matutina o vespertina' },
        combinedWith: {
          type: 'array',
          items: { type: 'string' },
          description: 'Códigos de secciones combinadas'
        }
      }
    }
  }
};

const getSectionsSchema = {
  schema: {
    tags: ['Secciones'],
    summary: 'Listar secciones',
    description: 'Retorna todas las secciones técnicas registradas'
  }
};

const getSectionSchema = {
  schema: {
    tags: ['Secciones'],
    summary: 'Obtener sección por ID',
    params: {
      type: 'object',
      required: ['id'],
      properties: { id: { type: 'string' } }
    }
  }
};

const deleteSectionSchema = {
  schema: {
    tags: ['Secciones'],
    summary: 'Eliminar sección',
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

module.exports = { createSectionSchema, getSectionsSchema, getSectionSchema, deleteSectionSchema };
