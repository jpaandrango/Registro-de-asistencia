import { attendanceStyles as s, colors } from "@/constants/attendanceStyle";
import { AttendanceRecord, CreateAttendanceRecord } from "@/interfaces/Attendanceinterface/attendanceInterface";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

interface Props {
    record: AttendanceRecord;
    dayNumber: number;
    onSave: (id: number, data: CreateAttendanceRecord) => Promise<AttendanceRecord | undefined>;
    saving: boolean;
}

const trimTime = (t: string) => t ? t.substring(0, 5) : '';

const AttendanceForm = ({ record, dayNumber, onSave, saving }: Props) => {
    const router = useRouter();

    const [entryTime, setEntryTime] = useState(trimTime(record.entry_time) || '08:00');
    const [exitTime, setExitTime] = useState(trimTime(record.exit_time) || '17:00');
    const [lunchStart, setLunchStart] = useState(trimTime(record.lunch_time_start) || '12:00');
    const [lunchEnd, setLunchEnd] = useState(trimTime(record.lunch_time_end) || '13:00');
    const [observations, setObservations] = useState(record.observations || '');

    const formatDate = (dateStr: string) => {
        if (!dateStr) return '';
        const clean = dateStr.split('T')[0];
        const [year, month, day] = clean.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        return date.toLocaleDateString('es-EC', {
            weekday: 'long',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    const calculateHours = () => {
        const toMin = (t: string) => {
            const [h, m] = t.split(':').map(Number);
            return h * 60 + (m || 0);
        };
        const worked = toMin(exitTime) - toMin(entryTime);
        const lunch = toMin(lunchEnd) - toMin(lunchStart);
        const total = Math.round((worked - lunch) / 60);
        return total > 0 ? total : 0;
    };

    const handleSave = async () => {
        const data: CreateAttendanceRecord = {
            internship_id: record.internship_id,
            date: record.date,
            entry_time: entryTime,
            exit_time: exitTime,
            lunch_time_start: lunchStart,
            lunch_time_end: lunchEnd,
            total_hours: calculateHours(),
            observations,
        };
        await onSave(record.id, data);
        router.back();
    };

    return (
        <ScrollView style={s.container}>
            <View style={s.header}>
                <Text style={s.headerTitle}>Día #{dayNumber}</Text>
                <Text style={s.headerSub}>{formatDate(record.date)}</Text>
            </View>

            <View style={s.card}>
                <View style={s.formField}>
                    <Text style={s.formLabel}>Hora de ingreso</Text>
                    <TextInput
                        style={s.timeInput}
                        value={entryTime}
                        onChangeText={setEntryTime}
                        placeholder="08:00"
                        keyboardType="numbers-and-punctuation"
                    />
                </View>

                <View style={s.formField}>
                    <Text style={s.formLabel}>Almuerzo</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <TextInput
                            style={s.timeInput}
                            value={lunchStart}
                            onChangeText={setLunchStart}
                            placeholder="12:00"
                            keyboardType="numbers-and-punctuation"
                        />
                        <Text style={{ color: colors.textMuted }}>–</Text>
                        <TextInput
                            style={s.timeInput}
                            value={lunchEnd}
                            onChangeText={setLunchEnd}
                            placeholder="13:00"
                            keyboardType="numbers-and-punctuation"
                        />
                    </View>
                </View>

                <View style={s.formField}>
                    <Text style={s.formLabel}>Hora de salida</Text>
                    <TextInput
                        style={s.timeInput}
                        value={exitTime}
                        onChangeText={setExitTime}
                        placeholder="17:00"
                        keyboardType="numbers-and-punctuation"
                    />
                </View>

                <View style={s.formField}>
                    <Text style={s.formLabel}>Horas del día</Text>
                    <View style={s.hoursComputed}>
                        <Text style={s.hoursNum}>{calculateHours()}</Text>
                        <Text style={s.hoursLabel}>horas</Text>
                    </View>
                </View>

                <View style={s.divider} />

                <View style={s.formField}>
                    <Text style={s.formLabel}>Observaciones</Text>
                    <TextInput
                        style={s.obsInput}
                        value={observations}
                        onChangeText={setObservations}
                        multiline
                        numberOfLines={3}
                    />
                </View>

                <TouchableOpacity
                    style={[s.saveBtn, saving && { opacity: 0.7 }]}
                    onPress={handleSave}
                    disabled={saving}
                >
                    {saving
                        ? <ActivityIndicator color="white" />
                        : <Text style={s.saveBtnText}>Guardar día</Text>
                    }
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default AttendanceForm;