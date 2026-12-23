# Bacarıq xəritəsi — DMA demo

Qısa psixometrik demo. Vətəndaş testi keçir, məsləhətçi eyni sessiyanı canlı izləyir.

Bu, validasiya olunmuş rəsmi test deyil. Nəticə işə qəbul və ya müavinət qərarı üçün istifadə olunmur.

## İşə salmaq

```bash
npm install
npm run dev
```

Brauzerdə `http://localhost:3000` açın.

1. **Testə başla** — vətəndaş axını. Ekranda sessiya kodu görünür.
2. **Məsləhətçi ekranı** — kodu daxil edin. Cavablar canlı yenilənir.
3. Test bitəndə vətəndaş profili və məsləhətçi siqnalları ayrı açılır.

Sessiyalar yaddaşda saxlanılır. Server yenidən başlayanda silinir.
