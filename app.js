const express = require('express');
const cors = require('cors');
require('dotenv').config();

const medicionRoutes = require('./src/routes/medicionRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/mediciones', medicionRoutes);

app.get('/', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Servidor IoT corriendo' });
});

app.use((req, res) => {
    res.status(404).json({ status: 'error', message: 'Endpoint no encontrado' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor IoT corriendo en el puerto ${PORT}`);
});