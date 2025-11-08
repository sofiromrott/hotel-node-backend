const fs = require('fs/promises');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Lee el número de registros desde los argumentos de la línea de comandos, o usa 200001 por defecto.
// Ejemplo de uso: node src/utils/generateData.js 1000
const TOTAL_RECORDS = parseInt(process.argv[2], 10) || 200001;
const dataPath = path.join(__dirname, '..', '..', 'data', 'destinations.json');

// Datos de ejemplo para generar variedad
const types = ['playa', 'montaña', 'ciudad', 'rural'];
const countryCodes = ['ES', 'FR', 'DE', 'IT', 'PT', 'US', 'MX', 'CO', 'AR'];
const names = ['Sol Radiante', 'Vista Alpina', 'Corazón Urbano', 'Refugio Campestre', 'Mar Azul', 'Cima Nevada'];
const destinations = ['Cancún', 'Alpes Suizos', 'Nueva York', 'Toscana', 'Maldivas', 'Bariloche', 'Tokio'];

const generateData = async () => {
    console.log(`Generando ${TOTAL_RECORDS} registros... Esto puede tardar un momento.`);
    const data = [];
    for (let i = 0; i < TOTAL_RECORDS; i++) {
        data.push({
            id: uuidv4(),
            name: `${names[i % names.length]} #${i + 1}`,
            destination: destinations[i % destinations.length], // Este campo ya estaba aquí, lo cual es bueno.
            countryCode: countryCodes[i % countryCodes.length],
            type: types[i % types.length],
            lastMotif: new Date().toISOString()
        });
    }

    try {
        // Escribe el array de datos en el archivo destinations.json
        await fs.writeFile(dataPath, JSON.stringify(data, null, 2));
        console.log(`\n¡Éxito! Se generaron ${TOTAL_RECORDS} registros en ${dataPath}`);
    } catch (error) {
        console.error('Error al escribir el archivo de datos:', error);
    }
};

// Ejecuta la función para generar los datos.
generateData();
