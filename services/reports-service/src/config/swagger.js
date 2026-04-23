const fp = require('fastify-plugin');
const swagger = require('@fastify/swagger');
const swaggerUI = require('@fastify/swagger-ui');

async function swaggerConfig(fastify) {
  await fastify.register(swagger, {
    openapi: {
      info: {
        title: 'Reports Service API',
        description: 'Generación y consulta de reportes académicos e institucionales',
        version: '1.0.0'
      }
    }
  });

  await fastify.register(swaggerUI, {
    routePrefix: '/docs'
  });
}

module.exports = fp(swaggerConfig);