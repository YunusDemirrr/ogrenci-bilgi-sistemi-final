import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { ActivityIndicator, Text, View } from "react-native";
import ilkListe from "@/data/dersler.json";
import { Buton, s } from "@/components/Arayuz";

export type Ders = { id: string; ad: string; kredi: number };
type Durum = {
  dersler: Ders[];
  yaz: (liste: Ders[]) => Promise<boolean>;
  mesgul: boolean;
  mesaj: string;
  bildir: (x: string) => void;
};
const Depo = createContext<Durum | null>(null);
const anahtar = "obs-final/dersler/v1";
export function useDersler() {
  const depo = useContext(Depo);
  if (!depo) throw new Error("Ders sağlayıcısı eksik.");
  return depo;
}
export function DersSaglayici({ children }: { children: ReactNode }) {
  const [dersler, ata] = useState<Ders[] | null>(null);
  const [hata, hataAta] = useState(false);
  const [tur, dene] = useState(0);
  const [mesgul, beklet] = useState(false);
  const [mesaj, bildir] = useState("");
  const kilit = useRef(false);
  useEffect(() => {
    let aktif = true;
    async function oku() {
      try {
        const ham = await AsyncStorage.getItem(anahtar);
        // Boş liste de geçerli bir kayıttır. Yalnızca ilk açılışta örnekler gelir.
        const liste = ham === null ? ilkListe : JSON.parse(ham);
        if (
          !Array.isArray(liste) ||
          !liste.every(
            (x) =>
              typeof x?.ad === "string" &&
              typeof x.id === "string" &&
              Number.isSafeInteger(x.kredi) &&
              x.kredi > 0,
          )
        )
          throw new Error();
        if (aktif) ata(liste);
      } catch {
        if (aktif) hataAta(true);
      }
    }
    oku();
    return () => {
      aktif = false;
    };
  }, [tur]);
  async function yaz(liste: Ders[]) {
    if (kilit.current) return false;
    kilit.current = true;
    beklet(true);
    try {
      await AsyncStorage.setItem(anahtar, JSON.stringify(liste));
      ata(liste);
      return true;
    } catch {
      return false;
    } finally {
      kilit.current = false;
      beklet(false);
    }
  }
  if (!dersler)
    return (
      <View style={[s.sayfa, { flex: 1, justifyContent: "center" }]}>
        {hata ? (
          <>
            <Text style={s.hata}>
              Kayıtlar okunamadı. Tarayıcıda site verilerine izin verildiğini
              kontrol edin.
            </Text>
            <Buton
              yazi="Tekrar dene"
              bas={() => {
                hataAta(false);
                dene(tur + 1);
              }}
            />
          </>
        ) : (
          <>
            <ActivityIndicator />
            <Text style={s.not}>Dersler yükleniyor…</Text>
          </>
        )}
      </View>
    );
  return (
    <Depo.Provider value={{ dersler, yaz, mesgul, mesaj, bildir }}>
      {children}
    </Depo.Provider>
  );
}
