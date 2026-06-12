const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendance.controller');

// GET todos los registros de una práctica
router.get('/:internshipId', attendanceController.getAttendanceRecords);

// GET un registro individual
router.get('/record/:id', attendanceController.getAttendanceRecord);

// PUT actualizar un registro individual
router.put('/record/:id', attendanceController.updateAttendanceRecord);

// PUT actualizar varios registros a la vez (horario masivo)
router.put('/bulk', attendanceController.bulkUpdateAttendanceRecords);

module.exports = router;