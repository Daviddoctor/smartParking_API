const sql = require('mssql');
require('dotenv').config();

const dbConfig = {
    user: process.env.DB_USER || undefined,
    password: process.env.DB_PASSWORD || undefined,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    port: parseInt(process.env.DB_PORT) || 1433,
    options: {
        encrypt: true,
        trustServerCertificate: true,
        trustedConnection: !process.env.DB_USER
    },
    pool: {
        max: 10,
        min: 2,
        idleTimeoutMillis: 30000
    }
};

const poolPromise = new sql.ConnectionPool(dbConfig)
    .connect()
    .then(pool => {
        console.log('✅ Conexión exitosa a SQL Server (SmartParking_IoT)');
        return pool;
    })
    .catch(err => {
        console.error('❌ Error crítico al conectar a la Base de Datos: ', err);
        process.exit(1);
    });

module.exports = {
    sql,
    poolPromise
};