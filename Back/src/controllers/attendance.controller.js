const attendanceService = require('../services/attendance.services');

const getAttendanceRecords = async (req, res) => {
    try {
        const { internshipId } = req.params;
        const records = await attendanceService.getAttendanceRecords(internshipId);
        res.json(records);
    } catch (error) {
        console.error('Error al obtener registros:', error);
        res.status(500).json({ message: 'Error al obtener registros de asistencia' });
    }
};

const getAttendanceRecord = async (req, res) => {
    try {
        const { id } = req.params;
        const record = await attendanceService.getAttendanceRecord(id);
        if (!record) return res.status(404).json({ message: 'Registro no encontrado' });
        res.json(record);
    } catch (error) {
        console.error('Error al obtener registro:', error);
        res.status(500).json({ message: 'Error al obtener registro' });
    }
};

const updateAttendanceRecord = async (req, res) => {
    try {
        const { id } = req.params;
        const record = await attendanceService.updateAttendanceRecord(id, req.body);
        if (!record) return res.status(404).json({ message: 'Registro no encontrado' });
        res.json(record);
    } catch (error) {
        console.error('Error al actualizar registro:', error);
        res.status(500).json({ message: 'Error al actualizar registro' });
    }
};

const bulkUpdateAttendanceRecords = async (req, res) => {
    try {
        const { ids, data } = req.body;
        if (!ids || !Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ message: 'Se requiere un array de ids' });
        }
        const records = await attendanceService.bulkUpdateAttendanceRecords(ids, data);
        res.json(records);
    } catch (error) {
        console.error('Error al actualizar registros en bulk:', error);
        res.status(500).json({ message: 'Error al actualizar registros' });
    }
};

module.exports = {
    getAttendanceRecords,
    getAttendanceRecord,
    updateAttendanceRecord,
    bulkUpdateAttendanceRecords,
};