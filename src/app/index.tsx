import { router } from "expo-router";
import { ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useTema } from "@/context/TemaContext";
import { useDersler } from "@/context/DersContext";
import { Buton, s, Ust } from "@/components/Arayuz";

export default function Ana() {
  const { anaRenk, arkaPlan } = useTema();
  const { dersler, bildir } = useDersler();
  const [ad, ata] = useState("");
  const [isim, onayla] = useState("");
  const [hata, uyar] = useState(false);
  const toplam = dersler.reduce((sum, x) => sum + x.kredi, 0);
  function selamla() {
    uyar(!ad.trim());
    onayla(ad.trim());
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: arkaPlan }}>
      <ScrollView
        contentContainerStyle={s.sayfa}
        keyboardShouldPersistTaps="handled"
      >
        <Ust ad={isim ? "Merhaba, " + isim : "Dönem özeti"} />
        <View
          style={[s.kart, { backgroundColor: anaRenk, padding: 24, gap: 22 }]}
        >
          <View style={s.satir}>
            <View>
              <Text style={s.beyaz}>Kayıtlı ders</Text>
              <Text style={s.sayi}>{dersler.length}</Text>
            </View>
            <View>
              <Text style={s.beyaz}>Toplam kredi</Text>
              <Text style={s.sayi}>{toplam}</Text>
            </View>
          </View>
          <Buton
            tur="ikincil"
            yazi="Derslerim  →"
            bas={() => {
              bildir("");
              router.push("/explore");
            }}
          />
        </View>
        <View style={s.kart}>
          <Text style={s.alt}>Karşılama adı</Text>
          <TextInput
            accessibilityLabel="Adınız"
            placeholder="Adınız (isteğe bağlı)"
            placeholderTextColor="#62718a"
            value={ad}
            onChangeText={ata}
            style={s.alan}
            onSubmitEditing={selamla}
          />
          {hata ? (
            <Text style={s.hata}>Onaylamak için adınızı girin.</Text>
          ) : null}
          <Buton yazi="Adımı onayla" bas={selamla} />
        </View>
        <Text style={s.not}>
          Dersler bu cihazda saklanır. Tarayıcı verilerini temizlerseniz
          kayıtlarınız silinir.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
