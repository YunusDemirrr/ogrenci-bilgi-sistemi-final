import { Stack } from "expo-router";
import { TemaSaglayici } from "@/context/TemaContext";
import { DersSaglayici } from "@/context/DersContext";

export default function Layout() {
  return (
    <TemaSaglayici>
      <DersSaglayici>
        <Stack screenOptions={{ headerShown: false, animation: "none" }}>
          <Stack.Screen
            name="index"
            options={{ title: "Öğrenci Bilgi Sistemi" }}
          />
          <Stack.Screen name="explore" options={{ title: "Derslerim" }} />
          <Stack.Screen name="ders" options={{ title: "Ders detayı" }} />
        </Stack>
      </DersSaglayici>
    </TemaSaglayici>
  );
}
