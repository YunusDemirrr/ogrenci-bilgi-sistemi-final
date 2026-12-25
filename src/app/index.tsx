import { Buton, s, Ust } from "@/components/Arayuz";
import { useDersler } from "@/context/DersContext";
import { useTema } from "@/context/TemaContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AD = "obs-final/ad/v1";

export default function Ana() {
  const { anaRenk, arkaPlan } = useTema();
  const { dersler, bildir } = useDersler();

  const [ad, ata] = useState("");
  const [isim, onayla] = useState("");
  const [hata, uyar] = useState("");
  const [mesgul, bekle] = useState(true);

  useEffect(() => {
    let aktif = true;

    AsyncStorage.getItem(AD)
      .then((kayit) => {
        if (!aktif) return;
        ata(kayit ?? "");
        onayla(kayit ?? "");
      })
      .catch(() => {
        if (aktif) uyar("Kayıtlı ad okunamadı.");
      })
      .finally(() => {
        if (aktif) bekle(false);
      });

    return () => {
      aktif = false;
    };
  }, []);

  const toplam = dersler.reduce(
    (sum, x) => sum + x.kredi,
    0
  );

  async function kaydet(yeniAd: string) {
    if (mesgul) return;

    bekle(true);
    uyar("");

    try {
      if (yeniAd) {
        await AsyncStorage.setItem(AD, yeniAd);
      } else {
        await AsyncStorage.removeItem(AD);
      }

      ata(yeniAd);
      onayla(yeniAd);
    } catch {
      uyar("Adınız güncellenemedi. Tekrar deneyin.");
    } finally {
      bekle(false);
    }
  }

  function selamla() {
    if (!ad.trim()) {
      uyar("Onaylamak için adınızı girin.");
      return;
    }

    void kaydet(ad.trim());
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: arkaPlan }}
    >
      <ScrollView
        contentContainerStyle={s.sayfa}
        keyboardShouldPersistTaps="handled"
      >
        <Ust ad={isim ? "Merhaba, " + isim : "Dönem özeti"} />

        <View
          style={[
            s.kart,
            {
              backgroundColor: anaRenk,
              padding: 24,
              gap: 22,
            },
          ]}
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
            editable={!mesgul}
            value={ad}
            onChangeText={ata}
            style={s.alan}
            onSubmitEditing={selamla}
          />

          {hata ? (
            <Text style={s.hata}>{hata}</Text>
          ) : null}

          <Buton
            yazi="Adımı onayla"
            bas={selamla}
            kilit={mesgul}
          />

          {isim ? (
            <Buton
              tur="ikincil"
              yazi="Adımı sil"
              bas={() => kaydet("")}
              kilit={mesgul}
            />
          ) : null}
        </View>

        <Text style={s.not}>
          Dersler, tema ve onayladığınız ad bu cihazda
          saklanır. Tarayıcı verilerini temizlerseniz
          kayıtlarınız silinir.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}