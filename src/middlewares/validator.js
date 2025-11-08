const Joi = require('joi');

// Esquema de validación para la creación de un nuevo destino
const destinationSchema = Joi.object({
    name: Joi.string().min(3).required(), // Nombre requerido, mínimo 3 caracteres
    destination: Joi.string().min(3).required(), // Destino requerido, mínimo 3 caracteres
    countryCode: Joi.string().length(2).uppercase().required(), // Código de país requerido, 2 letras mayúsculas
    type: Joi.string().valid('playa', 'montaña', 'ciudad', 'rural').required() // Tipo requerido, debe ser uno de los valores permitidos
});

// Esquema de validación para la actualización de un destino existente
// Los campos son opcionales, pero al menos uno debe estar presente (min(1))
const updateDestinationSchema = Joi.object({
    name: Joi.string().min(3),
    destination: Joi.string().min(3),
    countryCode: Joi.string().length(2).uppercase(),
    type: Joi.string().valid('playa', 'montaña', 'ciudad', 'rural')
}).min(1); // Requiere que al menos uno de los campos sea proporcionado para la actualización

// Función middleware genérica para validar un esquema dado
const validate = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body); // Valida el cuerpo de la petición contra el esquema
    if (error) {
        // Si hay errores de validación, envía una respuesta 400 Bad Request
        return res.status(400).json({
            message: 'Error de validación',
            details: error.details.map(d => d.message) // Muestra los detalles de los errores
        });
    }
    next(); // Si la validación es exitosa, pasa al siguiente middleware/controlador
};

module.exports = {
    validate,
    destinationSchema,
    updateDestinationSchema
};
