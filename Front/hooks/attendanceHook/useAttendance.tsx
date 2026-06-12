import { useEffect, useState } from "react";
import { AttendanceRecord, CreateAttendanceRecord } from "@/interfaces/Attendanceinterface/attendanceInterface";
import {
    getAttendanceRecords,
    getAttendanceRecord,
    updateAttendanceRecord,
} from "@/services/attendanceService/attendance.service";

const INTERNSHIP_ID = 4;

const useAttendance = () => {
    const [records, setRecords] = useState<AttendanceRecord[]>([]);
    const [loading, setLoading] = useState(false);
    const [save, setSave] = useState(false);

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const response = await getAttendanceRecords(INTERNSHIP_ID);
            setRecords(response);
        } catch (error) {
            console.error('Error al traer registros de asistencia', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchRecord = async (id: number) => {
        try {
            setLoading(true);
            return await getAttendanceRecord(id);
        } catch (error) {
            console.error('Error al traer registro', error);
        } finally {
            setLoading(false);
        }
    };

    const editRecord = async (id: number, data: CreateAttendanceRecord) => {
        try {
            setSave(true);
            const response = await updateAttendanceRecord(id, data);
            return response;
        } catch (error) {
            console.error('Error al actualizar registro', error);
        } finally {
            setSave(false);
        }
    };

    const calculateHours = (
        entry: string,
        exit: string,
        lunchStart: string,
        lunchEnd: string
    ): number => {
        const toMinutes = (t: string) => {
            const [h, m] = t.split(':').map(Number);
            return h * 60 + m;
        };
        const worked = toMinutes(exit) - toMinutes(entry);
        const lunch = toMinutes(lunchEnd) - toMinutes(lunchStart);
        return Math.round((worked - lunch) / 60);
    };

    const completedRecords = records.filter(r => r.entry_time && r.exit_time);
    const pendingRecords = records.filter(r => !r.entry_time || !r.exit_time);
    const totalHours = completedRecords.reduce((sum, r) => sum + r.total_hours, 0);

    return {
        records,
        loading,
        save,
        completedRecords,
        pendingRecords,
        totalHours,
        reload: fetchRecords,
        fetchRecord,
        editRecord,
        calculateHours,
    };
};

export default useAttendance;