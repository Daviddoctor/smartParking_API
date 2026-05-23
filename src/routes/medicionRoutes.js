const express = require('express');
const api = express.Router();
const medicionController = require('../controllers/medicionController');
const validarMedicion = require('../middleware/validarMedicion');

api.post('/', validarMedicion, medicionController.recibirMedicion);

module.exports = api;