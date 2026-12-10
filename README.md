# KaraokePWA

Kişisel geliştirme deposu: [nedpals/pwa-karaoke](https://github.com/nedpals/pwa-karaoke) projesi temel alınarak ilerletilecektir.

## Kaynak proje ve lisans

- Kaynak: https://github.com/nedpals/pwa-karaoke
- Kaynak dal: `master`
- Kaynakta görülen son commit: `f1a4bcc1a6f53aea4ea0ea4118e05dc828b05331`
- Lisans: MIT. Kaynak telif ve lisans bildirimi korunacaktır.
- Bu depo bağımsız kişisel geliştirme alanıdır; kaynak depoya yazma yapılmaz.

## Mevcut mimari (kaynak kod incelemesine göre)

- Ön yüz: React 19, TypeScript, Vite, Tailwind CSS.
- Arka uç: Python 3.12, FastAPI.
- Şarkı arama/video çözümleme: yt-dlp.
- Oda ve cihaz eşleştirme: WebSocket.
- PWA: vite-plugin-pwa ve otomatik servis çalışanı güncellemesi.
- Bağımlılıklar: npm ve uv.

## Geliştirme öncelikleri

1. Kaynak kodu ve MIT lisansını bu depoya eksiksiz aktarmak.
2. Kaynak projenin mevcut oda, şarkı arama, kuyruk, ekran ve puanlama özelliklerini korumak.
3. Telefon kumandası arayüzünü küçük ekranlarda daha kullanışlı hale getirmek.
4. PWA adı, ikonları ve yükleme deneyimini projeye özel hale getirmek.
5. Ön yüz derleme/lint ve arka uç testlerini çalıştırıp doğrulamak.

## Yerel geliştirme gereksinimleri

- Node.js 20+
- Python 3.12
- uv

Kaynak proje aktarımı tamamlandıktan sonra ön yüz için `cd frontend && npm ci && npm run dev`, arka uç için `cd backend && uv sync && uv run python main.py` kullanılacaktır.

## Durum

Şu an depo başlangıç README'si ve geliştirme takibiyle açılmıştır. Kaynak kod aktarımı ve ilk uygulama değişiklikleri henüz tamamlanmamıştır.


## İlk mobil geliştirme adımı

- [x] Telefon kumandasında alt sekme çubuğu ve güvenli ekran alanı desteği.
- [x] Oynat/duraklat, sonraki parça, ses ve tepki kontrollerinde daha rahat dokunma alanları.
- [x] Dar ekranlar için oda üst bilgisinin sıkıştırılması.
- [x] KaraokePWA SVG uygulama simgesi ve PWA manifest/HTML marka bilgileri.
- [x] Ön yüz lint ve üretim derlemesi başarılı.
- [x] Arka uç testleri başarılı.
- [ ] Playwright tarayıcı testleri: CI ortamı Ubuntu 26.04'e geçtiği için Playwright 1.55'in desteklediği Ubuntu 24.04'e sabitlendi; yeniden doğrulama bekleniyor.
