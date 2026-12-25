# Öğrenci Bilgi Sistemi

Dersleri ve toplam krediyi takip etmek için geliştirilen Expo SDK 58 uygulaması. Asenkron ödevdeki iki ekran temel alındı. Final sürümünde ders yönetimi, kredi özeti ve kalıcı kayıt eklendi.

[GitHub Pages yayın adresi](https://yunusdemirrr.github.io/ogrenci-bilgi-sistemi-final/)

## Kullanım

Derslerim → Ders ekle ile ders adı ve pozitif tam sayı olarak kredi girin. Düzenlemek için ders kartına dokunun. Silme için ikinci bir onay gerekir. Ana sayfa toplamları listedeki tüm derslerden hesaplar.

| Dönem özeti | Derslerim | Ders detayı |
| --- | --- | --- |
| ![Dönem özeti](docs/ana.png) | ![Derslerim](docs/liste.png) | ![Dersi düzenleme](docs/detay.png) |

## Yapı

- React Native ve TypeScript ile yazılan üç ekran Expo Router Stack ile bağlanır. Ders kimliği /ders?id=... adresinde taşınır.
- Seçmeli özellik olarak Context ile ders listesi ve tema ekranlar arasında paylaşılır.
- FlatList arama sonuçlarını gösterir. Ekleme ve düzenleme aynı formu kullanır.
- AsyncStorage yalnızca dersleri aynı cihaz ve tarayıcı profilinde saklar. İlk açılışta dört örnek ders yüklenir. Kayıtlı boş liste korunur. Gizli pencere kapanınca veriler kaybolabilir.
- Karşılama adı ve tema seçimi geçicidir. Öğrenci hesabı veya sunucuya veri aktarımı yoktur.

## Kurulum

Node.js 24 ve npm bulunan bilgisayarda proje klasöründen çalıştırın.

```sh
npm ci
npx expo start
```

Tarayıcı için terminalde w tuşuna basın. Web denetimi için npm run lint, npx tsc --noEmit ve npm run predeploy çalıştırın. GitHub Pages yayını için doğru depoyu git remote -v ile kontrol ettikten sonra npm run deploy kullanın. Kaynak gh-pages dalının köküdür. İlk çevrimdışı testten önce yayın sürümünün çevrimiçi açılıp service worker kurulumunun bitmesi gerekir.
