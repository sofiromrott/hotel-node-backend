const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'HotelBediaX Destinations API',
      version: '1.0.0',
      description: 'Una API para gestionar los destinos de HotelBediaX, documentada con Swagger.',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3001}`,
        description: 'Servidor de Desarrollo'
      },
    ],
  },
  // Apunta a los archivos donde se encuentran las anotaciones de la API
  apis: ['./src/api/routes/*.js'],
};

const specs = swaggerJsdoc(options);

module.exports = specs;
