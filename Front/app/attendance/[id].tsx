import AttendanceForm from "@/components/AttendanceComponents/form/AttendanceForm";
import { attendanceStyles as s, colors } from "@/constants/attendanceStyle";
import useAttendance from "@/hooks/attendanceHook/useAttendance";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { AttendanceRecord } from "@/interfaces/Attendanceinterface/attendanceInterface";
import { getAttendanceRecord } from "@/services/attendanceService/attendance.service";


export default function AttendanceDetail() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { records, save, editRecord } = useAttendance();
    const [record, setRecord] = useState<AttendanceRecord | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        loadRecord();
    }, [id]);

    const loadRecord = async () => {
        try {
            setLoading(true);
            const data = await getAttendanceRecord(Number(id));
            setRecord(data);
        } catch (error) {
            console.error('Error al cargar registro', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading || !record) {
        return (
            <View style={[s.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={{ color: colors.textSecondary, marginTop: 10 }}>Cargando...</Text>
            </View>
        );
    }

    const dayNumber = records.findIndex(r => r.id === record.id) + 1;

    return (
        <AttendanceForm
            record={record}
            dayNumber={dayNumber > 0 ? dayNumber : 1}
            onSave={editRecord}
            saving={save}
        />
    );
}
