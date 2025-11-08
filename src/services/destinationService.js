const fs = require('fs/promises');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Define la ruta al archivo JSON que actuará como nuestra base de datos.
const dataPath = path.join(__dirname, '..', '..', 'data', 'destinations.json');

// Cargamos los datos en memoria una sola vez para evitar lecturas de disco en cada petición.
// Esto es clave para el rendimiento con grandes volúmenes de datos.
let destinations = [];
const loadDestinations = async () => {
    try {
        // Lee el archivo de forma asíncrona.
        const data = await fs.readFile(dataPath, 'utf-8');
        // Parsea el JSON y lo guarda en la variable 'destinations'.
        destinations = JSON.parse(data);
        console.log('Base de datos mockeada cargada en memoria.');
    } catch (error) {
        // Si el archivo no existe o hay un error de lectura, iniciamos con un array vacío.
        // Esto evita que la aplicación se caiga si el archivo de datos aún no se ha generado.
        console.error('Advertencia: No se pudo cargar destinations.json. Se iniciará con un array vacío.');
        destinations = [];
    }
};

// Inicializamos la carga de datos al iniciar el servidor.
loadDestinations();

// Guarda el estado actual del array 'destinations' en el archivo JSON.
const saveDestinations = async () => {
    // Esta función es asíncrona pero no la esperamos (await) en las operaciones CRUD
    // para no bloquear la respuesta al cliente. Es un enfoque "fire-and-forget".
    // En una aplicación real con una base de datos, la operación sería atómica y esperaríamos el resultado.
    try {
        await fs.writeFile(dataPath, JSON.stringify(destinations, null, 2));
    } catch (error) {
        console.error('Error al guardar los datos en el archivo:', error);
    }
};

// Obtiene todos los destinos, aplicando filtros y paginación.
const getAll = (filters, page, limit) => {
    let filteredDestinations = [...destinations]; // Copia el array para no modificar el original.

    // Aplicar filtros de manera eficiente.
    if (filters.name) {
        const nameFilter = filters.name.toLowerCase();
        filteredDestinations = filteredDestinations.filter(d => d.name.toLowerCase().includes(nameFilter));
    }
    if (filters.countryCode) {
        const countryCodeFilter = filters.countryCode.toLowerCase();
        filteredDestinations = filteredDestinations.filter(d => d.countryCode.toLowerCase() === countryCodeFilter);
    }
    if (filters.type) {
        filteredDestinations = filteredDestinations.filter(d => d.type === filters.type);
    }

    // Paginación.
    const startIndex = (page - 1) * limit;
    const paginatedDestinations = filteredDestinations.slice(startIndex, startIndex + limit);

    return {
        totalItems: filteredDestinations.length,
        totalPages: Math.ceil(filteredDestinations.length / limit),
        currentPage: page,
        destinations: paginatedDestinations
    };
};

// Obtiene un destino por su ID.
const getById = (id) => {
    return destinations.find(d => d.id === id);
};

// Crea un nuevo destino.
const create = (newDestinationData) => {
    const newDestination = {
        id: uuidv4(),
        // Mapeamos explícitamente los campos para asegurar la consistencia del modelo.
        name: newDestinationData.name,
        destination: newDestinationData.destination,
        countryCode: newDestinationData.countryCode,
        type: newDestinationData.type,
        // Añadimos la fecha de modificación.
        lastMotif: new Date().toISOString()
    };
    destinations.push(newDestination);
    saveDestinations();
    return newDestination;
};

// Actualiza un destino existente.
const update = (id, updateData) => {
    const index = destinations.findIndex(d => d.id === id);
    if (index === -1) {
        return null; // Retorna null si no se encuentra el destino.
    }
    destinations[index] = { ...destinations[index], ...updateData, lastMotif: new Date().toISOString() };
    saveDestinations();
    return destinations[index];
};

// Elimina un destino.
const remove = (id) => {
    const index = destinations.findIndex(d => d.id === id);
    if (index === -1) {
        return false; // Retorna false si no se encuentra.
    }
    destinations.splice(index, 1);
    saveDestinations();
    return true; // Retorna true si se eliminó con éxito.
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
