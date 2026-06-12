const pool = require('../db/db');

const getAttendanceRecords = async (internshipId) => {
    const result = await pool.query(
        `SELECT * FROM attendance_records 
         WHERE internship_id = $1 
         ORDER BY date ASC`,
        [internshipId]
    );
    return result.rows;
};

const getAttendanceRecord = async (id) => {
    const result = await pool.query(
        `SELECT * FROM attendance_records WHERE id = $1`,
        [id]
    );
    return result.rows[0];
};

const updateAttendanceRecord = async (id, data) => {
    const { entry_time, exit_time, lunch_time_start, lunch_time_end, total_hours, observations } = data;
    const result = await pool.query(
        `UPDATE attendance_records 
         SET entry_time = $1,
             exit_time = $2,
             lunch_time_start = $3,
             lunch_time_end = $4,
             total_hours = $5,
             observations = $6,
             updated_at = NOW()
         WHERE id = $7
         RETURNING *`,
        [entry_time, exit_time, lunch_time_start, lunch_time_end, total_hours, observations, id]
    );
    return result.rows[0];
};

const bulkUpdateAttendanceRecords = async (ids, data) => {
    const { entry_time, exit_time, lunch_time_start, lunch_time_end, total_hours } = data;
    const result = await pool.query(
        `UPDATE attendance_records 
         SET entry_time = $1,
             exit_time = $2,
             lunch_time_start = $3,
             lunch_time_end = $4,
             total_hours = $5,
             updated_at = NOW()
         WHERE id = ANY($6::int[])
         RETURNING *`,
        [entry_time, exit_time, lunch_time_start, lunch_time_end, total_hours, ids]
    );
    return result.rows;
};

module.exports = {
    getAttendanceRecords,
    getAttendanceRecord,
    updateAttendanceRecord,
    bulkUpdateAttendanceRecords,
};