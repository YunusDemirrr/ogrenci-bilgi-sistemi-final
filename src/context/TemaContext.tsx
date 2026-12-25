import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

type TemaTipi = {
  maviTema: boolean;
  anaRenk: string;
  arkaPlan: string;
  temaDegistir: () => void;
};

const TemaContext = createContext<TemaTipi | undefined>(undefined);

const TEMA = 'obs-final/tema/v1';

export function TemaSaglayici({ children }: { children: ReactNode }) {
  const [maviTema, setMaviTema] = useState(true);
  const [hazir, setHazir] = useState(false);

  useEffect(() => {
    async function temaYukle() {
      try {
        const kayitliTema = await AsyncStorage.getItem(TEMA);

        if (kayitliTema !== null) {
          setMaviTema(kayitliTema === 'mavi');
        }
      } catch (error) {
        console.log('Tema yüklenemedi', error);
      } finally {
        setHazir(true);
      }
    }

    temaYukle();
  }, []);

  const anaRenk = maviTema ? '#1d4ed8' : '#be123c';
  const arkaPlan = maviTema ? '#eff6ff' : '#fff1f2';

  async function temaDegistir() {
    const yeniTema = !maviTema;
    setMaviTema(yeniTema);

    try {
      await AsyncStorage.setItem(TEMA, yeniTema ? 'mavi' : 'bordo');
    } catch (error) {
      console.log('Tema kaydedilemedi', error);
    }
  }

  if (!hazir) return null;

  return (
    <TemaContext.Provider
      value={{ maviTema, anaRenk, arkaPlan, temaDegistir }}
    >
      {children}
    </TemaContext.Provider>
  );
}

export function useTema() {
  const tema = useContext(TemaContext);

  if (!tema) {
    throw new Error('TemaSaglayici bulunamadı.');
  }

  return tema;
}