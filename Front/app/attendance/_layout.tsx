import { Stack } from "expo-router";

export default function AttendanceLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{ title: "Registro de asistencia", headerShown: true }}
            />
            <Stack.Screen
                name="[id]"
                options={{ title: "Editar día", headerShown: true }}
            />
        </Stack>
    );
}