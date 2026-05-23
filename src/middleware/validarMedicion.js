const { error } = require('../utils/response');

module.exports = (req, res, next) => {
    const { IdSensor, IdUsuario, DistanciaDetectada, PlazaOcupada } = req.body;

    // Validación de campos obligatorios para el IoT
    if (IdSensor === undefined || DistanciaDetectada === undefined || PlazaOcupada === undefined) {
        return error(res, 'Faltan campos obligatorios en el JSON (IdSensor, DistanciaDetectada o PlazaOcupada)', 400);
    }

    if (typeof IdSensor !== 'number' || typeof DistanciaDetectada !== 'number' || typeof PlazaOcupada !== 'number') {
        return error(res, 'Tipos de datos inválidos en el payload', 400);
    }

    next();
};