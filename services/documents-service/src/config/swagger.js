const fp = require('fastify-plugin');
const swagger = require('@fastify/swagger');
const swaggerUI = require('@fastify/swagger-ui');

async function swaggerConfig(fastify) {
  await fastify.register(swagger, {
    openapi: {
      info: {
        title: 'Documents Service API',
        description: 'Solicitud y gestión de documentos académicos',
        version: '1.0.0'
      }
    }
  });

  await fastify.register(swaggerUI, {
    routePrefix: '/docs'
  });
}

module.exports = fp(swaggerConfig);