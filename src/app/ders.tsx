import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTema } from "@/context/TemaContext";
import { useDersler } from "@/context/DersContext";
import { DersFormu } from "@/components/DersFormu";
import { Buton, s, Ust } from "@/components/Arayuz";

export default function Detay() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { dersler, yaz, mesgul, bildir } = useDersler();
  const { arkaPlan } = useTema();
  const [onay, sor] = useState(false);
  const [hata, uyar] = useState(false);
  const ders = dersler.find((x) => x.id === id);
  function don() {
    router.dismissTo("/explore");
  }
  async function sil() {
    if (!ders) return;
    if (!(await yaz(dersler.filter((x) => x.id !== id)))) {
      uyar(true);
      return;
    }
    bildir(ders.ad + " silindi.");
    don();
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: arkaPlan }}>
      <ScrollView
        contentContainerStyle={s.sayfa}
        keyboardShouldPersistTaps="handled"
      >
        <Ust ad="Ders detayı" geri="/explore" />
        {ders ? (
          <>
            <DersFormu key={ders.id} ders={ders} bitir={don} />
            {onay ? (
              <View style={s.kart}>
                <Text style={s.alt}>{ders.ad} silinsin mi?</Text>
                <Text style={s.not}>Bu işlem geri alınamaz.</Text>
                {hata ? (
                  <Text style={s.hata}>Silme işlemi kaydedilemedi.</Text>
                ) : null}
                <Buton kilit={mesgul} yazi="Evet, sil" tur="sil" bas={sil} />
                <Buton yazi="Vazgeç" tur="ikincil" bas={() => sor(false)} />
              </View>
            ) : (
              <Buton yazi="Dersi sil" tur="sil" bas={() => sor(true)} />
            )}
          </>
        ) : (
          <Text style={s.hata}>Ders bulunamadı. Derslerim ekranına dönün.</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
