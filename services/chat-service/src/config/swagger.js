const fp = require('fastify-plugin');
const swagger = require('@fastify/swagger');
const swaggerUI = require('@fastify/swagger-ui');

async function swaggerConfig(fastify) {
  await fastify.register(swagger, {
    openapi: {
      info: {
        title: 'Chat Service API',
        description: 'Mensajería directa entre estudiantes y profesores',
        version: '1.0.0'
      }
    }
  });

  await fastify.register(swaggerUI, {
    routePrefix: '/docs'
  });
}

module.exports = fp(swaggerConfig);