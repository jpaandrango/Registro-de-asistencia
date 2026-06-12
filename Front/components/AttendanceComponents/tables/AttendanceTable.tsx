import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { attendanceStyles as s, colors } from "@/constants/attendanceStyle";
import { AttendanceRecord } from "@/interfaces/Attendanceinterface/attendanceInterface";

interface Props {
    records: AttendanceRecord[];
}

const AttendanceTable = ({ records }: Props) => {
    const router = useRouter();

    const formatDate = (dateStr: string) => {
        if (!dateStr) return '';
        const clean = dateStr.split('T')[0];
        const [year, month, day] = clean.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        return date.toLocaleDateString('es-EC', {
            weekday: 'short',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    const formatTime = (timeStr: string) => {
        if (!timeStr) return '';
        return timeStr.substring(0, 5); // "08:00:00" → "08:00"
    };

    return (
        <ScrollView>
            <Text style={s.sectionLabel}>Todos los días</Text>
            {records.map((record, index) => {
                return (
                    <TouchableOpacity
                        key={record.id}
                        style={s.dayRow}
                        onPress={() => router.push(`/attendance/${record.id}`)}
                        activeOpacity={0.7}
                    >
                        <Text style={s.dayNum}>{index + 1}</Text>
                        <View style={{ flex: 1 }}>
                            <Text style={s.dayDate}>{formatDate(record.date)}</Text>
                            <Text style={s.dayHours}>
                                {`${formatTime(record.entry_time)} → ${formatTime(record.exit_time)} · ${record.total_hours} h`}
                            </Text>
                        </View>
                        <Text style={[s.badge, s.badgePending]}>
                            ✎ Editar
                        </Text>
                    </TouchableOpacity>
                );
            })}

            {/* Fila horas autónomas */}
            <View style={[s.bottomCard, s.autonomousCard, { marginTop: 10 }]}>
                <View>
                    <Text style={{ fontSize: 13, color: colors.textSecondary }}>Horas autónomas</Text>
                    <Text style={{ fontSize: 11, color: colors.textMuted, marginTop: 2 }}>
                        {formatDate(records[0]?.date)} – {formatDate(records[records.length - 1]?.date)}
                    </Text>
                </View>
                <Text style={{ fontSize: 13, fontWeight: '500', color: colors.textPrimary }}>144 h</Text>
            </View>

            {/* Subtotal */}
            <View style={[s.bottomCard, s.totalCard]}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: colors.textPrimary }}>
                    Subtotal fase práctica
                </Text>
                <Text style={{ fontSize: 15, fontWeight: '600', color: colors.textPrimary }}>480 h</Text>
            </View>

            <View style={{ height: 30 }} />
        </ScrollView>
    );
};

export default AttendanceTable;