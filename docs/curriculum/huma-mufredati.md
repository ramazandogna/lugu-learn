# Huma müfredatı — Ünite 1-2 (11-12 yaş, A2)

Kaynak: öğrencinin ders kitabının içindekiler ve sözlük sayfaları. Kitap 10 ünite; tam döküm git dışında: `content-private/huma/curriculum.json`. Sayfalarda dil bilgisi yok; dil bilgisi MEB İngilizce programının aynı adlı ünitelerinden alındı. Sözlük kelimeleri "kitap", konuyu çalıştırmak için eklenenler "ek".

| Ders | Ünite | Durum | Kod |
|---|---|---|---|
| 1 | Appearance and Personality | Yapıldı | `scripts/content/huma/h1.ts` |
| 2 | Sports | Yapıldı | `scripts/content/huma/h2.ts` |
| 3-10 | Biographies … Planets | Yalnız `content-private` dökümünde | — |

Yayın: `LUGU_ADMIN_PASSWORD=... pnpm dlx tsx --tsconfig tsconfig.node.json scripts/content/huma.ts [--assign LUGU-XXXX]`
Doğrulama: `pnpm dlx tsx --tsconfig tsconfig.node.json scripts/content/huma.ts --check`
Yayınlanmış sürüme ders eklenemez: Ünite 3+ yapılırsa yeni müfredat sürümü açılır.

Yazım yönergesi: `docs/curriculum/authoring-brief.md` geçerli, şu farklarla:
- Öğrenci 11-12 yaşında bir kız; "you" olarak geçer, adı/okulu/şehri yazılmaz. **Tenis unvanı bu müfredatta YOK.**
- Ünite başına tek ders: ders tüm üniteyi kapsar (kitap kelimelerinin tamamı + ek), objective önekleri `h1-…`, `h2-…`.
- Kadro aynı (Piko, Leo, Sasha, Dora, Momo; Ms Pearl, Mrs Demir, Mr Aydın).
- Review: 1. ders için 6. sınıftan be / have got / present simple ısınması; 2. ders için 1. dersin dil bilgisi.

| # | Ders | Hedef dil bilgisi | Kelime (kitap / ek) | Çıktı | Tema |
|---|---|---|---|---|---|
| 1 | Appearance and Personality | What does she look like? / What is she like?; be + sıfat, has got (hair, eyes); comparatives (-er / more … than) | appearance, attractive, beautiful, blonde, cute, easy-going, generous, handsome, headscarf, honest, outgoing, personality, plump, punctual, selfish, slim, smart, straight, stubborn, support / curly, tall, kind | Bir arkadaşını dış görünüş ve kişilikle tanıtır, iki kişiyi karşılaştırır | `u3-neon-street` |
| 2 | Sports | Present simple + adverbs of frequency; play / go / do + spor; like / love / hate + -ing; win/lose/beat/draw ile maç anlatımı | achieve, beat, compete, draw, equipment, go on a diet, gym, hit, indoor, injury, lose, medal, opponent, outdoor, score, spectator, success, team, train / coach, match | Spor rutinini ve sevdiği sporları anlatır, bir maçı özetler | `u1-morning` |

Hassas konu: dış görünüş kelimeleri (plump, slim, attractive, handsome) yalnız tarafsız betimleme olarak kullanılır; kimse görünüşüyle yargılanmaz, alay edilmez, kilo hedefi konuşulmaz. Ders mesajı: kişilik görünüşten önemlidir. "go on a diet" yalnız sporcunun antrenörle sağlıklı beslenme planı anlamında; kilo vermek konu edilmez.
