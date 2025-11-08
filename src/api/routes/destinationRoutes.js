const express = require('express');
const router = express.Router();

// Importamos el controlador que manejará la lógica de cada ruta.
const destinationController = require('../../controllers/destinationController');

// Importamos los middlewares de validación desde nuestro archivo validator.
const { validate, destinationSchema, updateDestinationSchema } = require('../../middlewares/validator');

/**
 * @swagger
 * components:
 *   schemas:
 *     Destination:
 *       type: object
 *       description: Representa un destino con todos sus campos, incluyendo los generados por el servidor.
 *       required:
 *         - name
 *         - countryCode
 *         - type
 *       properties:
 *         id:
 *           type: string
 *           readOnly: true
 *           description: El ID autogenerado del destino.
 *         name:
 *           type: string
 *           description: El nombre del hotel o lugar.
 *         countryCode:
 *           type: string
 *           description: El código de país de 2 letras (ISO 3166-1 alpha-2).
 *         type:
 *           type: string
 *           description: El tipo de destino.
 *           enum: [playa, montaña, ciudad, rural]
 *         lastMotif:
 *           type: string
 *           readOnly: true
 *           format: date-time
 *           description: La fecha de la última modificación.
 *       example:
 *         id: "d5fE_asz"
 *         name: "Hotel Paraíso Tropical"
 *         countryCode: "DO"
 *         type: "playa"
 *         lastMotif: "2023-10-27T10:00:00.000Z"
 *     DestinationInput:
 *       type: object
 *       description: Campos requeridos para crear o actualizar un destino.
 *       required:
 *         - name
 *         - destination
 *         - countryCode
 *         - type
 *       properties:
 *         name:
 *           type: string
 *           description: El nombre del hotel o lugar.
 *         destination:
 *           type: string
 *           description: La ciudad o lugar del destino.
 *         countryCode:
 *           type: string
 *           description: El código de país de 2 letras (ISO 3166-1 alpha-2).
 *         type:
 *           type: string
 *           description: El tipo de destino.
 *           enum: [playa, montaña, ciudad, rural]
 */

/**
 * @swagger
 * tags:
 *   name: Destinations
 *   description: API para la gestión de destinos
 */

/**
 * @swagger
 * /api/destinations:
 *   get:
 *     summary: Lista todos los destinos con filtros y paginación
 *     tags: [Destinations]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Filtrar por nombre del destino.
 *       - in: query
 *         name: countryCode
 *         schema:
 *           type: string
 *         description: Filtrar por código de país (ej. ES).
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [playa, montaña, ciudad, rural]
 *         description: Filtrar por tipo de destino.
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número de página.
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Cantidad de resultados por página.
 *     responses:
 *       200:
 *         description: Una lista de destinos.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalItems:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *                 currentPage:
 *                   type: integer
 *                 destinations:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Destination'
 */
router.get('/', destinationController.getDestinations);

/**
 * @swagger
 * /api/destinations/{id}:
 *   get:
 *     summary: Obtiene un destino por su ID
 *     tags: [Destinations]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: El ID del destino.
 *     responses:
 *       200:
 *         description: Detalles del destino.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Destination'
 *       404:
 *         description: Destino no encontrado.
 */
router.get('/:id', destinationController.getDestinationById);

/**
 * @swagger
 * /api/destinations:
 *   post:
 *     summary: Crea un nuevo destino
 *     tags: [Destinations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DestinationInput'
 *     responses:
 *       201:
 *         description: Destino creado exitosamente.
 *       400:
 *         description: Error de validación en los datos de entrada.
 */
router.post('/', validate(destinationSchema), destinationController.createDestination);

/**
 * @swagger
 * /api/destinations/{id}:
 *   put:
 *     summary: Actualiza un destino existente
 *     tags: [Destinations]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: El ID del destino a actualizar.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DestinationInput'
 *             description: "Al menos uno de los campos debe estar presente. El esquema es el mismo que para crear, pero ningún campo es estrictamente requerido."
 *             required: []
 *             minProperties: 1
 *     responses:
 *       200:
 *         description: Destino actualizado exitosamente.
 *       404:
 *         description: Destino no encontrado.
 *       400:
 *         description: Error de validación.
 */
router.put('/:id', validate(updateDestinationSchema), destinationController.updateDestination);

/**
 * @swagger
 * /api/destinations/{id}:
 *   delete:
 *     summary: Elimina un destino por su ID
 *     tags: [Destinations]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: El ID del destino a eliminar.
 *     responses:
 *       204:
 *         description: Destino eliminado exitosamente.
 *       404:
 *         description: Destino no encontrado.
 */
router.delete('/:id', destinationController.deleteDestination);

// Exportamos el router para que pueda ser usado en app.js
module.exports = router;
