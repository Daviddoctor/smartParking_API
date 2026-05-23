const MedicionModel = require('../models/medicionModel');
const { success, error } = require('../utils/response');

exports.recibirMedicion = async (req, res) => {
    try {
        const { IdSensor, IdUsuario, DistanciaDetectada, PlazaOcupada } = req.body;

        await MedicionModel.registrar({
            IdSensor,
            IdUsuario,
            DistanciaDetectada,
            PlazaOcupada
        });

        return success(res, 'Telemetría del sensor registrada correctamente', null, 201);
    } catch (err) {
        console.error('Error en el controlador de mediciones:', err.message);
        return error(res, 'Error interno al procesar la medición en el servidor');
    }
};