const createChatSchema = {
  schema: {
    tags: ['Chat'],
    summary: 'Crear conversación',
    description: 'Crea una nueva conversación entre dos o más participantes',
    headers: {
      type: 'object',
      required: ['x-role', 'x-user-id'],
      properties: {
        'x-role': { type: 'string', enum: ['ALUMNO', 'PROFESOR', 'ADMINISTRADOR'] },
        'x-user-id': { type: 'string' }
      }
    },
    body: {
      type: 'object',
      required: ['participants'],
      properties: {
        participants: {
          type: 'array',
          items: { type: 'string' },
          description: 'Lista de IDs de participantes (mínimo 2)'
        }
      }
    }
  }
};

const sendMessageSchema = {
  schema: {
    tags: ['Chat'],
    summary: 'Enviar mensaje',
    description: 'Envía un mensaje en una conversación existente',
    headers: {
      type: 'object',
      required: ['x-role', 'x-user-id'],
      properties: {
        'x-role': { type: 'string' },
        'x-user-id': { type: 'string' }
      }
    },
    params: {
      type: 'object',
      required: ['id'],
      properties: {
        id: { type: 'string', description: 'ID del chat' }
      }
    },
    body: {
      type: 'object',
      required: ['content'],
      properties: {
        content: { type: 'string', description: 'Contenido del mensaje' }
      }
    }
  }
};

const getMyChatsSchema = {
  schema: {
    tags: ['Chat'],
    summary: 'Mis conversaciones',
    description: 'Retorna todas las conversaciones del usuario autenticado',
    headers: {
      type: 'object',
      required: ['x-role', 'x-user-id'],
      properties: {
        'x-role': { type: 'string' },
        'x-user-id': { type: 'string' }
      }
    }
  }
};

module.exports = { createChatSchema, sendMessageSchema, getMyChatsSchema };
