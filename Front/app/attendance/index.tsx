import AttendanceTable from "@/components/AttendanceComponents/tables/AttendanceTable";
import { attendanceStyles as s, colors } from "@/constants/attendanceStyle";
import useAttendance from "@/hooks/attendanceHook/useAttendance";
import { useState } from "react";
import {
    ActivityIndicator,
    ScrollView,
    Text,
    View,
} from "react-native";

export default function AttendanceIndex() {
    const { records, loading } =
        useAttendance();
    const [toast] = useState('');

    if (loading) {
        return (
            <View style={[s.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={{ color: colors.textSecondary, marginTop: 10 }}>Cargando registros...</Text>
            </View>
        );
    }

    return (
        <ScrollView style={s.container}>
            <View style={s.header}>
                <Text style={s.headerSub}>LINKME S.A.S. · Período 2025-I</Text>
            </View>
            {toast ? (
                <View style={s.toast}>
                    <Text style={s.toastText}>{toast}</Text>
                </View>
            ) : null}
            <AttendanceTable records={records} />
        </ScrollView>
    );
}