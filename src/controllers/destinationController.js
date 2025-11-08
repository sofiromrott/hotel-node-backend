const destinationService = require('../services/destinationService');

// Obtiene todos los destinos, aplicando filtros y paginación.
const getDestinations = (req, res, next) => {
    try {
        // Extrae los query parameters para filtros, página y límite.
        const { name, countryCode, type, page = 1, limit = 20 } = req.query;

        // Llama al servicio para obtener los destinos filtrados y paginados.
        const result = destinationService.getAll({ name, countryCode, type }, parseInt(page), parseInt(limit));

        // Envía la respuesta al cliente con los resultados.
        res.json(result);
    } catch (error) {
        // Pasa cualquier error al middleware de manejo de errores.
        next(error);
    }
};

// Obtiene un destino por su ID.
const getDestinationById = (req, res, next) => {
    try {
        // Extrae el ID de los parámetros de la ruta.
        const { id } = req.params;

        // Llama al servicio para obtener el destino por ID.
        const destination = destinationService.getById(id);

        // Si no se encuentra el destino, devuelve un error 404.
        if (!destination) {
            const error = new Error('Destino no encontrado');
            error.status = 404;
            return next(error);
        }

        // Envía la respuesta al cliente con el destino encontrado.
        res.json(destination);
    } catch (error) {
        // Pasa cualquier error al middleware de manejo de errores.
        next(error);
    }
};

// Crea un nuevo destino.
const createDestination = (req, res, next) => {
    try {
        // Llama al servicio para crear un nuevo destino con los datos del cuerpo de la petición.
        const newDestination = destinationService.create(req.body);

        // Envía una respuesta 201 Created con el nuevo destino creado.
        res.status(201).json(newDestination);
    } catch (error) {
        // Pasa cualquier error al middleware de manejo de errores.
        next(error);
    }
};

// Actualiza un destino existente.
const updateDestination = (req, res, next) => {
    try {
        // Extrae el ID de los parámetros de la ruta.
        const { id } = req.params;

        // Llama al servicio para actualizar el destino con el ID y los datos del cuerpo de la petición.
        const updatedDestination = destinationService.update(id, req.body);

        // Si no se encuentra el destino, devuelve un error 404.
        if (!updatedDestination) {
            const error = new Error('Destino no encontrado');
            error.status = 404;
            return next(error);
        }

        // Envía la respuesta al cliente con el destino actualizado.
        res.json(updatedDestination);
    } catch (error) {
        // Pasa cualquier error al middleware de manejo de errores.
        next(error);
    }
};

// Elimina un destino.
const deleteDestination = (req, res, next) => {
    try {
        // Extrae el ID de los parámetros de la ruta.
        const { id } = req.params;

        // Llama al servicio para eliminar el destino con el ID proporcionado.
        const success = destinationService.remove(id);

        // Si no se encuentra el destino, devuelve un error 404.
        if (!success) {
            const error = new Error('Destino no encontrado');
            error.status = 404;
            return next(error);
        }

        // Envía una respuesta 204 No Content para indicar que la operación fue exitosa.
        res.status(204).send();
    } catch (error) {
        // Pasa cualquier error al middleware de manejo de errores.
        next(error);
    }
};

module.exports = {
    getDestinations,
    getDestinationById,
    createDestination,
    updateDestination,
    deleteDestination
};
