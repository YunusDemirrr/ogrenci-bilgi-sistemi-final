import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { useTema } from "@/context/TemaContext";

type Tus = {
  yazi: string;
  bas: () => void;
  tur?: "ikincil" | "sil";
  kilit?: boolean;
};
export function Buton({ yazi, bas, tur, kilit }: Tus) {
  const { anaRenk } = useTema();
  const renk = tur === "sil" ? "#b42336" : anaRenk;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={kilit}
      onPress={bas}
      style={({ pressed }) => [
        s.tus,
        {
          backgroundColor: tur === "ikincil" ? "white" : renk,
          opacity: kilit || pressed ? 0.65 : 1,
        },
      ]}
    >
      <Text
        style={{
          fontSize: 15,
          fontWeight: "700",
          color: tur === "ikincil" ? renk : "white",
        }}
      >
        {yazi}
      </Text>
    </Pressable>
  );
}
export function Ust({ ad, geri }: { ad: string; geri?: "/" | "/explore" }) {
  const { anaRenk, temaDegistir, maviTema } = useTema();
  return (
    <View style={{ gap: 14 }}>
      <View style={s.satir}>
        {geri ? (
          <Buton
            tur="ikincil"
            yazi={geri === "/" ? "‹  Ana sayfa" : "‹  Derslerim"}
            bas={() => router.dismissTo(geri)}
          />
        ) : (
          <Text style={[s.etiket, { color: anaRenk }]}>
            ÖĞRENCİ BİLGİ SİSTEMİ
          </Text>
        )}
        <Buton
          tur="ikincil"
          yazi={maviTema ? "Bordo tema" : "Mavi tema"}
          bas={temaDegistir}
        />
      </View>
      <Text accessibilityRole="header" style={s.baslik}>
        {ad}
      </Text>
    </View>
  );
}
export const s = StyleSheet.create({
  sayfa: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 680,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 54,
    gap: 14,
  },
  satir: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    flexWrap: "wrap",
  },
  kart: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 18,
    gap: 12,
    borderWidth: 1,
    borderColor: "#dbe3ed",
  },
  baslik: {
    fontSize: 31,
    fontWeight: "800",
    color: "#142743",
    letterSpacing: -0.8,
  },
  alt: { fontSize: 18, fontWeight: "700", color: "#142743" },
  not: { fontSize: 15, lineHeight: 22, color: "#485974" },
  etiket: { fontWeight: "800", fontSize: 12, letterSpacing: 1 },
  alan: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#9dacbf",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "white",
    color: "#142743",
  },
  tus: {
    paddingHorizontal: 15,
    minHeight: 46,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  hata: { color: "#aa1734", fontSize: 15, fontWeight: "600" },
  sayi: { fontSize: 38, color: "white", fontWeight: "800" },
  beyaz: { color: "white", fontWeight: "600", fontSize: 15 },
});
