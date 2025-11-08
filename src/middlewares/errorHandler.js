const errorHandler = (err, req, res, next) => {
    console.error(err.stack); // Imprime el stack trace del error en la consola del servidor

    // Determina el estado HTTP del error, por defecto 500 (Internal Server Error)
    const status = err.status || 500;
    // Determina el mensaje de error, por defecto un mensaje genérico
    const message = err.message || 'Ha ocurrido un error interno en el servidor.';

    // Envía la respuesta de error al cliente
    res.status(status).json({
        error: {
            message: message,
            status: status
        }
    });
};

module.exports = { errorHandler };
