import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { Ders, useDersler } from "@/context/DersContext";
import { Buton, s } from "./Arayuz";

export function DersFormu({ ders, bitir }: { ders?: Ders; bitir: () => void }) {
  const { dersler, yaz, mesgul, bildir } = useDersler();
  const [ad, adAta] = useState(ders?.ad ?? "");
  const [kredi, krediAta] = useState(ders ? String(ders.kredi) : "");
  const [hata, uyar] = useState("");
  async function kaydet() {
    const isim = ad.trim().replace(/\s+/g, " ");
    const sayi = Number(kredi);
    if (!isim) return uyar("Ders adını yazın.");
    if (!/^\d+$/.test(kredi.trim()) || !Number.isSafeInteger(sayi) || sayi < 1)
      return uyar("Kredi için pozitif bir tam sayı girin.");
    if (
      dersler.some(
        (x) =>
          x.id !== ders?.id &&
          x.ad.toLocaleLowerCase("tr-TR") === isim.toLocaleLowerCase("tr-TR"),
      )
    )
      return uyar("Bu ders zaten kayıtlı.");
    const yeni = { id: ders?.id ?? String(Date.now()), ad: isim, kredi: sayi };
    const liste = ders
      ? dersler.map((x) => (x.id === ders.id ? yeni : x))
      : [yeni, ...dersler];
    if (!(await yaz(liste)))
      return uyar("Kaydedilemedi. Cihazdaki boş alanı kontrol edin.");
    bildir(isim + (ders ? " güncellendi." : " eklendi."));
    bitir();
  }
  return (
    <View style={s.kart}>
      <Text style={s.alt}>{ders ? "Dersi düzenle" : "Yeni ders"}</Text>
      <Text style={s.not}>Ders adı</Text>
      <TextInput
        accessibilityLabel="Ders adı"
        value={ad}
        onChangeText={adAta}
        style={s.alan}
        placeholder="Örn. Eğitim Psikolojisi"
        placeholderTextColor="#62718a"
        maxLength={100}
      />
      <Text style={s.not}>Kredi</Text>
      <TextInput
        accessibilityLabel="Kredi"
        value={kredi}
        onChangeText={krediAta}
        style={s.alan}
        keyboardType="number-pad"
        placeholder="Örn. 3"
        placeholderTextColor="#62718a"
        onSubmitEditing={kaydet}
      />
      {hata ? (
        <Text accessibilityRole="alert" style={s.hata}>
          {hata}
        </Text>
      ) : null}
      <Buton
        kilit={mesgul}
        yazi={ders ? "Değişiklikleri kaydet" : "Dersi kaydet"}
        bas={kaydet}
      />
    </View>
  );
}
