export interface AttendanceRecord {
    id: number;
    internship_id: number;
    date: string;
    entry_time: string;
    exit_time: string;
    lunch_time_start: string;
    lunch_time_end: string;
    total_hours: number;
    observations?: string;
}

export interface CreateAttendanceRecord {
    internship_id: number;
    date: string;
    entry_time: string;
    exit_time: string;
    lunch_time_start: string;
    lunch_time_end: string;
    total_hours: number;
    observations?: string;
}