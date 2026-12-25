import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTema } from "@/context/TemaContext";
import { useDersler } from "@/context/DersContext";
import { DersFormu } from "@/components/DersFormu";
import { Buton, s, Ust } from "@/components/Arayuz";

export default function Derslerim() {
  const { anaRenk, arkaPlan } = useTema();
  const { dersler, mesaj, bildir } = useDersler();
  const [arama, ara] = useState("");
  const [ekle, ac] = useState(false);
  const sonuc = dersler.filter((x) =>
    x.ad
      .toLocaleLowerCase("tr-TR")
      .includes(arama.trim().toLocaleLowerCase("tr-TR")),
  );
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: arkaPlan }}>
      <FlatList
        data={sonuc}
        keyExtractor={(item) => item.id}
        contentContainerStyle={s.sayfa}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={{ gap: 14 }}>
            <Ust ad="Derslerim" geri="/" />
            <Buton
              yazi={ekle ? "Vazgeç" : "+  Ders ekle"}
              bas={() => {
                ac(!ekle);
                bildir("");
              }}
            />
            {ekle ? (
              <DersFormu
                bitir={() => {
                  ac(false);
                  ara("");
                }}
              />
            ) : null}
            {mesaj ? (
              <Text
                accessibilityLiveRegion="polite"
                style={[s.alt, { color: anaRenk }]}
              >
                {mesaj}
              </Text>
            ) : null}
            <TextInput
              accessibilityLabel="Ders ara"
              style={s.alan}
              value={arama}
              onChangeText={ara}
              placeholder="Ders adıyla ara"
              placeholderTextColor="#62718a"
            />
            <Text style={s.not}>
              {sonuc.length} ders · Düzenlemek için bir ders seçin.
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={s.alt}>
            {dersler.length
              ? "Aramanızla eşleşen ders yok."
              : "Henüz ders yok. Ders ekle ile başlayın."}
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              ac(false);
              ara("");
              bildir("");
              router.push({ pathname: "/ders", params: { id: item.id } });
            }}
            style={({ pressed }) => [
              s.kart,
              s.satir,
              {
                borderLeftWidth: 5,
                borderLeftColor: anaRenk,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text style={[s.alt, { flex: 1 }]}>{item.ad}</Text>
            <Text style={[s.etiket, { color: anaRenk }]}>
              {item.kredi} KREDİ ›
            </Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}
