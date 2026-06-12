import { AttendanceRecord, CreateAttendanceRecord } from "@/interfaces/Attendanceinterface/attendanceInterface";

const url = 'http://localhost:8000/api';

export const getAttendanceRecords = async (internshipId: number): Promise<AttendanceRecord[]> => {
    try {
        const response = await fetch(`${url}/attendance/${internshipId}`);
        return response.json();
    } catch (error) {
        console.error('Error fetching attendance records:', error);
        throw error;
    }
};

export const getAttendanceRecord = async (id: number): Promise<AttendanceRecord> => {
    try {
        const response = await fetch(`${url}/attendance/record/${id}`);
        return response.json();
    } catch (error) {
        console.error('Error fetching attendance record:', error);
        throw error;
    }
};

export const updateAttendanceRecord = async (id: number, data: CreateAttendanceRecord): Promise<AttendanceRecord> => {
    try {
        const response = await fetch(`${url}/attendance/record/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return response.json();
    } catch (error) {
        console.error('Error updating attendance record:', error);
        throw error;
    }
};

export const bulkUpdateAttendanceRecords = async (
    ids: number[],
    data: Partial<CreateAttendanceRecord>
): Promise<AttendanceRecord[]> => {
    try {
        const response = await fetch(`${url}/attendance/bulk`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ids, data }),
        });
        return response.json();
    } catch (error) {
        console.error('Error bulk updating attendance records:', error);
        throw error;
    }
};