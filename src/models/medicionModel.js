const { poolPromise, sql } = require('../../connection/db');

class MedicionModel {
    static async registrar(medicion) {
        const pool = await poolPromise;
        const query = `
            INSERT INTO Parqueo.MedicionesTransaccionales 
                (IdSensor, IdUsuario, DistanciaDetectada, PlazaOcupada, TimestampMedicion)
            VALUES 
                (@IdSensor, @IdUsuario, @DistanciaDetectada, @PlazaOcupada, @TimestampMedicion);
        `;

        return await pool.request()
            .input('IdSensor', sql.Int, medicion.IdSensor)
            .input('IdUsuario', sql.Int, medicion.IdUsuario)
            .input('DistanciaDetectada', sql.Decimal(5, 2), medicion.DistanciaDetectada)
            .input('PlazaOcupada', sql.Bit, medicion.PlazaOcupada)
            .input('TimestampMedicion', sql.DateTime, new Date())
            .query(query);
    }
}

module.exports = MedicionModel;