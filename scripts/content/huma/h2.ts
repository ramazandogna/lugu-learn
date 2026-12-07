/** Huma Ünite 2 — Sports: present simple + adverbs of frequency; play / go / do + sport; like / love / hate + -ing; win / lose / beat / draw. Theme u1-morning, host dora. Plan: docs/curriculum/huma-mufredati.md */
import type { ContentLesson } from '../publish.ts'

const tf = ['True', 'False']

const lesson: ContentLesson = {
  title: 'Ünite 2 — Sports',
  sourceNotes:
    'Huma’nın kitabı Ünite 2 (Sports). Dil bilgisi sayfalarda yok; MEB İngilizce programındaki aynı adlı üniteden: present simple + adverbs of frequency, play / go / do + spor, like / love / hate + -ing, win / lose / beat / draw ile maç anlatımı. Kitap kelimeleri (19): achieve, beat, compete, draw, equipment, go on a diet, gym, hit, indoor, injury, lose, medal, opponent, outdoor, score, spectator, success, team, train. Ek kelimeler (3): coach, match, win. “draw” burada berabere kalmak; “go on a diet” yalnız sporcunun antrenörle sağlıklı beslenme planı. Review: Ünite 1 dil bilgisi (What does she look like? / What is he like?, has got, comparatives).',
  package: {
    schemaVersion: 1,
    meta: {
      title: 'Dora’s Big Match',
      tagline: 'Dora’nın takımı büyük maça çıkıyor! Antrenman, rakip, skor ve madalya: spor rutinini ve bir maçı İngilizce anlat.',
      theme: 'Sports',
      character: 'dora',
      level: 'A2',
      estimatedMinutes: 50,
      objectives: [
        { id: 'h2-words', text: 'Spor kelimelerini (team, coach, train, score, medal, opponent, injury…) anlamıyla söyler.' },
        { id: 'h2-freq', text: 'Present simple ve always, usually, often, sometimes, never ile spor rutinini anlatır.' },
        { id: 'h2-playgodo', text: 'Doğru sporda play, go ya da do kullanır.' },
        { id: 'h2-likeing', text: 'like, love, hate + fiil-ing ile sevdiği ve sevmediği sporları söyler.' },
        { id: 'h2-match', text: 'win, lose, beat, draw ve score ile bir maçı özetler.' },
      ],
      grammar: [
        'Present simple + adverbs of frequency: I always train on Monday. She never misses a match.',
        'play + top oyunu (play basketball), go + -ing (go swimming), do + bireysel spor (do gymnastics)',
        'like / love / hate + -ing: I love swimming. He hates running in the rain.',
        'Maç: We won the match. They lost. We beat them 3-1. It was a draw.',
      ],
      themeId: 'u1-morning',
    },
    review: {
      questions: [
        { id: 'rv-look', type: 'choice', prompt: 'Ms Pearl asks about Dora: “What ___ she look like?”', options: ['is', 'has', 'does'], answer: 2, hint: 'Görünüşü soran soruda yardımcı fiil hangisi?', explain: 'Görünüş sorusu: **What does she look like?**', objectiveId: 'h2-words' },
        { id: 'rv-like', type: 'choice', prompt: 'Sasha asks: “What is Leo like?” Momo says: “He ___ kind and funny.”', options: ['has', 'does', 'is'], answer: 2, hint: 'Kişiliği anlatırken be + sıfat kullanırız.', explain: 'Kişilik: **He is** kind. Sorusu: What is he like?', objectiveId: 'h2-words' },
        { id: 'rv-got', type: 'choice', prompt: 'Momo describes Dora: “She ___ got long, straight hair.”', options: ['have', 'is', 'has'], answer: 2, hint: 'She ile hangisi gelir?', explain: '**She has got** long hair.', objectiveId: 'h2-words' },
        { id: 'rv-comp', type: 'choice', prompt: 'Piko says: “Leo is ___ than me.”', options: ['more taller', 'taller', 'tallest', 'more tall'], answer: 1, hint: 'Kısa sıfatlara -er eklenir.', explain: 'Kısa sıfat: tall → **taller than**. Uzun sıfat: more careful than.', objectiveId: 'h2-words' },
      ],
    },
    vocabulary: [
      { id: 'v-team', en: 'team', tr: 'takım', example: { en: 'Dora plays in the school basketball team.', tr: 'Dora okul basketbol takımında oynuyor.' }, difficulty: 1, objectiveId: 'h2-words' },
      { id: 'v-coach', en: 'coach', tr: 'antrenör', example: { en: 'Our coach is Mr Aydın.', tr: 'Antrenörümüz Mr Aydın.' }, context: 'Ek kelime: takımı çalıştıran kişi.', difficulty: 1, objectiveId: 'h2-words' },
      { id: 'v-train', en: 'train', tr: 'antrenman yapmak', example: { en: 'We train in the gym on Monday.', tr: 'Pazartesi günü salonda antrenman yaparız.' }, difficulty: 1, objectiveId: 'h2-words' },
      { id: 'v-gym', en: 'gym', tr: 'spor salonu', example: { en: 'The team trains in the gym after school.', tr: 'Takım okuldan sonra spor salonunda antrenman yapıyor.' }, difficulty: 1, objectiveId: 'h2-words' },
      { id: 'v-equipment', en: 'equipment', tr: 'ekipman, malzeme', example: { en: 'Sasha puts the equipment in the bag.', tr: 'Sasha malzemeleri çantaya koyuyor.' }, context: 'Sayılamaz isim: “equipments” denmez.', difficulty: 2, objectiveId: 'h2-words' },
      { id: 'v-indoor', en: 'indoor', tr: 'kapalı alanda yapılan', example: { en: 'Basketball is an indoor sport.', tr: 'Basketbol kapalı alanda yapılan bir spor.' }, difficulty: 2, objectiveId: 'h2-words' },
      { id: 'v-outdoor', en: 'outdoor', tr: 'açık havada yapılan', example: { en: 'Football is an outdoor sport.', tr: 'Futbol açık havada yapılan bir spor.' }, difficulty: 2, objectiveId: 'h2-words' },
      { id: 'v-compete', en: 'compete', tr: 'yarışmak', example: { en: 'Many schools compete in the sports day.', tr: 'Birçok okul spor gününde yarışıyor.' }, difficulty: 2, objectiveId: 'h2-match' },
      { id: 'v-match', en: 'match', tr: 'maç', example: { en: 'We have a match on Friday.', tr: 'Cuma günü maçımız var.' }, context: 'Ek kelime.', difficulty: 1, objectiveId: 'h2-match' },
      { id: 'v-opponent', en: 'opponent', tr: 'rakip', example: { en: 'Our opponent is a strong team.', tr: 'Rakibimiz güçlü bir takım.' }, difficulty: 2, objectiveId: 'h2-match' },
      { id: 'v-spectator', en: 'spectator', tr: 'seyirci', example: { en: 'The spectators clap and shout.', tr: 'Seyirciler alkışlıyor ve bağırıyor.' }, difficulty: 3, objectiveId: 'h2-match' },
      { id: 'v-score', en: 'score', tr: 'skor; sayı atmak', example: { en: 'Dora scores two points in the match.', tr: 'Dora maçta iki sayı atıyor.' }, context: 'İsim: skor. Fiil: gol / sayı atmak.', difficulty: 2, objectiveId: 'h2-match' },
      { id: 'v-hit', en: 'hit', tr: 'vurmak', example: { en: 'Momo hits the ball very hard.', tr: 'Momo topa çok sert vuruyor.' }, context: 'Geçmişi de hit.', difficulty: 1, objectiveId: 'h2-match' },
      { id: 'v-win', en: 'win', tr: 'kazanmak', example: { en: 'Our team usually wins at home.', tr: 'Takımımız evinde genelde kazanır.' }, context: 'Ek kelime. Geçmişi: won.', difficulty: 1, objectiveId: 'h2-match' },
      { id: 'v-beat', en: 'beat', tr: 'yenmek', example: { en: 'We beat the other team 3-1.', tr: 'Diğer takımı 3-1 yendik.' }, context: 'beat + rakip; win + maç / madalya.', difficulty: 2, objectiveId: 'h2-match' },
      { id: 'v-lose', en: 'lose', tr: 'kaybetmek', example: { en: 'Leo’s team loses sometimes, but it never gives up.', tr: 'Leo’nun takımı bazen kaybeder ama asla pes etmez.' }, difficulty: 2, objectiveId: 'h2-match' },
      { id: 'v-draw', en: 'draw', tr: 'berabere kalmak', example: { en: 'The match is 2-2. It is a draw.', tr: 'Maç 2-2. Berabere.' }, context: 'Burada “resim çizmek” değil, beraberlik.', difficulty: 3, objectiveId: 'h2-match' },
      { id: 'v-medal', en: 'medal', tr: 'madalya', example: { en: 'The first team gets a gold medal.', tr: 'Birinci takım altın madalya alıyor.' }, difficulty: 1, objectiveId: 'h2-words' },
      { id: 'v-achieve', en: 'achieve', tr: 'başarmak, elde etmek', example: { en: 'Hard work helps you achieve your goal.', tr: 'Çok çalışmak hedefine ulaşmana yardım eder.' }, difficulty: 3, objectiveId: 'h2-words' },
      { id: 'v-success', en: 'success', tr: 'başarı', example: { en: 'Training every week brings success.', tr: 'Her hafta antrenman yapmak başarı getirir.' }, difficulty: 2, objectiveId: 'h2-words' },
      { id: 'v-injury', en: 'injury', tr: 'sakatlık', example: { en: 'Piko has a small injury in his knee.', tr: 'Piko’nun dizinde küçük bir sakatlık var.' }, context: 'Doktor ve antrenör dinlenmeni söyler.', difficulty: 3, objectiveId: 'h2-words' },
      { id: 'v-diet', en: 'go on a diet', tr: 'sağlıklı beslenme planı yapmak', example: { en: 'Athletes go on a healthy diet with their coach.', tr: 'Sporcular antrenörüyle sağlıklı bir beslenme planı yapar.' }, context: 'Burada: sporcunun enerjisi için dengeli beslenme planı.', difficulty: 3, objectiveId: 'h2-words' },
    ],
    story: {
      title: 'Dora’s Big Match',
      character: 'dora',
      setting: 'The school gym, the playground and the sports hall, over one busy week',
      scenes: [
        {
          id: 'sc-train',
          illustration: 'The school gym on Monday after school: Dora, Sasha and Momo with balls and cones; Mr Aydın holds a whistle.',
          lines: [
            { speaker: 'narrator', en: 'Mr Aydın, the coach, says: “We have a match on Friday. Let’s train!”', tr: 'Antrenör Mr Aydın diyor ki: “Cuma günü maçımız var. Hadi antrenman!”' },
            { speaker: 'dora', en: 'We always train in the gym on Monday and Wednesday.', tr: 'Pazartesi ve çarşamba hep salonda antrenman yaparız.' },
            { speaker: 'momo', en: 'I love playing basketball, but I hate running in the rain!', tr: 'Basketbol oynamayı severim ama yağmurda koşmaktan nefret ederim!' },
            { speaker: 'sasha', en: 'Basketball is an indoor sport, Momo. No rain in the gym!', tr: 'Basketbol kapalı alan sporu Momo. Salonda yağmur yok!' },
            { speaker: 'narrator', en: 'Mr Aydın says: “Check the equipment, please. Balls, cones, bibs.”', tr: 'Mr Aydın: “Malzemeleri kontrol edin lütfen. Toplar, huniler, yelekler.”' },
          ],
        },
        {
          id: 'sc-diet',
          illustration: 'Break time: Mr Aydın shows the team a poster with fruit, water and sleep; Piko holds a banana and a bandage on his knee.',
          lines: [
            { speaker: 'narrator', en: 'At break, Mr Aydın shows the team a poster about healthy food.', tr: 'Teneffüste Mr Aydın takıma sağlıklı yiyecek posteri gösteriyor.' },
            { speaker: 'narrator', en: 'He says: “Athletes go on a healthy diet. Eat fruit, drink water and sleep well.”', tr: 'Diyor ki: “Sporcular sağlıklı bir beslenme planı yapar. Meyve ye, su iç, iyi uyu.”' },
            { speaker: 'piko', en: 'I have a small injury in my knee, so I never play this week.', tr: 'Dizimde küçük bir sakatlık var, bu hafta hiç oynamam.' },
            { speaker: 'leo', en: 'Rest well, Piko. You can be a spectator on Friday!', tr: 'İyi dinlen Piko. Cuma günü seyirci olabilirsin!' },
            { speaker: 'piko', en: 'OK! I am the loudest spectator in the school.', tr: 'Tamam! Okulun en gürültülü seyircisi benim.' },
          ],
          choice: {
            prompt: 'What does Piko do on Friday?',
            options: [
              { text: 'He cheers loudly with the other spectators.', feedback: 'Güzel seçim! Seyirci desteği takıma güç verir.' },
              { text: 'He gives water to the team and keeps the score.', feedback: 'Güzel seçim! Skoru tutmak da takım işidir.' },
            ],
          },
        },
        {
          id: 'sc-match',
          illustration: 'The sports hall on Friday: two teams on court, spectators in the stands, a scoreboard showing 24-22.',
          lines: [
            { speaker: 'narrator', en: 'It is Friday. Our team competes against a strong opponent.', tr: 'Cuma günü. Takımımız güçlü bir rakibe karşı yarışıyor.' },
            { speaker: 'narrator', en: 'The opponent’s team has got tall players, and they play fast.', tr: 'Rakip takımın uzun oyuncuları var ve hızlı oynuyorlar.' },
            { speaker: 'dora', en: 'We are smaller, but we are quicker. Let’s go!', tr: 'Biz daha küçüğüz ama daha hızlıyız. Hadi!' },
            { speaker: 'narrator', en: 'Dora scores a point. Momo hits the ball to Sasha. The score is 24-22.', tr: 'Dora bir sayı atıyor. Momo topu Sasha’ya gönderiyor. Skor 24-22.' },
            { speaker: 'leo', en: 'We beat them! We won the match!', tr: 'Onları yendik! Maçı kazandık!' },
          ],
        },
        {
          id: 'sc-medal',
          illustration: 'The podium: the team gets medals from Mrs Demir; Mr Aydın smiles; spectators clap.',
          lines: [
            { speaker: 'narrator', en: 'Mrs Demir says: “Congratulations, team! Your success is great.”', tr: 'Mrs Demir: “Tebrikler takım! Başarınız harika.”' },
            { speaker: 'dora', en: 'We trained hard, and we achieved our goal.', tr: 'Sıkı antrenman yaptık ve hedefimize ulaştık.' },
            { speaker: 'sasha', en: 'Last month we lost, and the next match was a draw.', tr: 'Geçen ay kaybetmiştik, sonraki maç berabere bitti.' },
            { speaker: 'momo', en: 'Now we have a medal! I want to sleep with mine.', tr: 'Şimdi madalyamız var! Ben benimkiyle uyumak istiyorum.' },
            { speaker: 'narrator', en: 'Mr Aydın smiles: “A good team never gives up.”', tr: 'Mr Aydın gülümsüyor: “İyi bir takım asla pes etmez.”' },
          ],
        },
      ],
      questions: [
        { id: 'st-q-train', type: 'choice', prompt: 'When does the team train in the gym?', options: ['On Friday', 'On Monday and Wednesday', 'On Sunday'], answer: 1, hint: 'İlk sahnede Dora’nın cümlesine bak.', explain: 'Dora diyor ki: “We always train on **Monday and Wednesday**.”', objectiveId: 'h2-freq', vocabId: 'v-train' },
        { id: 'st-q-injury', type: 'choice', prompt: 'Why does Piko not play this week?', options: ['He has an injury.', 'He is a spectator by choice.', 'He lost the match.'], answer: 0, hint: 'İkinci sahnede Piko’nun dizine bak.', explain: 'Piko’nun dizinde küçük bir **injury** (sakatlık) var.', objectiveId: 'h2-words', vocabId: 'v-injury' },
        { id: 'st-q-order', type: 'order', prompt: 'Momo says what she loves. Put her words in order.', tokens: ['basketball', 'I', 'playing', 'love'], answer: ['I', 'love', 'playing', 'basketball'], hint: 'love ardından fiil-ing gelir.', explain: 'love + **playing**: I love playing basketball.', objectiveId: 'h2-likeing', vocabId: 'v-team' },
        { id: 'st-q-score', type: 'text', prompt: 'The match is 24-22. Our team won. We ___ them! Type the word (past of beat is beat).', accept: ['beat'], hint: 'Yenmek fiili; geçmişi de aynı yazılır.', explain: 'We **beat** them: onları yendik.', objectiveId: 'h2-match', vocabId: 'v-beat' },
        { id: 'st-q-indoor', type: 'choice', prompt: 'Basketball is an outdoor sport.', options: tf, answer: 1, hint: 'Sasha, Momo’ya salonda yağmur olmadığını söylüyor.', explain: 'Basketball **indoor** (kapalı alan) sporu.', objectiveId: 'h2-words', vocabId: 'v-indoor' },
        { id: 'st-q-medal', type: 'choice', prompt: 'At the end, what does the team get?', options: ['A new ball', 'A medal', 'A new coach'], answer: 1, hint: 'Son sahnede Momo’nun cümlesi.', explain: 'Takım **medal** (madalya) alıyor.', objectiveId: 'h2-words', vocabId: 'v-medal' },
      ],
    },
    explanation: {
      steps: [
        {
          id: 'ex-freq',
          title: 'Ne sıklıkla? Adverbs of frequency',
          body: 'Rutinini anlatırken **always, usually, often, sometimes, never** kullan. Bu zarflar ana fiilden **önce** gelir. Be fiilinden **sonra** gelir: She is always late.',
          examples: [
            { en: 'Dora always trains on Monday.', tr: 'Dora pazartesi hep antrenman yapar.' },
            { en: 'We usually win at home.', tr: 'Evimizde genelde kazanırız.' },
            { en: 'Leo sometimes loses, but he never gives up.', tr: 'Leo bazen kaybeder ama asla pes etmez.' },
            { en: 'Momo is often the first in the gym.', tr: 'Momo sık sık salonda ilk gelen kişidir.' },
          ],
          check: { id: 'ex-check-freq', type: 'choice', prompt: 'Mr Aydın says about Sasha: “She ___ misses training.”', options: ['never', 'is never', 'never is'], answer: 0, hint: 'Ana fiil miss; zarf fiilden önce gelir.', explain: 'Ana fiilden önce: She **never** misses.', objectiveId: 'h2-freq', vocabId: 'v-train' },
        },
        {
          id: 'ex-simple',
          title: 'He, she, it: -s ve does',
          body: 'He / she / it ile fiile **-s** gelir. Soru ve olumsuzda **does** ve **doesn’t** kullan, fiil yalın kalır: Does she play? She doesn’t play.',
          examples: [
            { en: 'Dora plays basketball every week.', tr: 'Dora her hafta basketbol oynar.' },
            { en: 'Does Sasha train on Friday?', tr: 'Sasha cuma günü antrenman yapar mı?' },
            { en: 'Piko doesn’t play this week.', tr: 'Piko bu hafta oynamaz.' },
          ],
          check: { id: 'ex-check-simple', type: 'choice', prompt: 'Leo asks about Momo: “___ she train after school?”', options: ['Do', 'Is', 'Does', 'Has'], answer: 2, hint: 'Momo için she diyoruz.', explain: 'She ile soru: **Does** she train?', objectiveId: 'h2-freq', vocabId: 'v-train' },
        },
        {
          id: 'ex-playgodo',
          title: 'play, go ya da do?',
          body: 'Top ve takım oyunları için **play**: play basketball. Sonu **-ing** biten hareket sporları için **go**: go swimming. Bireysel ve salon sporları için **do**: do gymnastics.',
          examples: [
            { en: 'I play volleyball with my team.', tr: 'Takımımla voleybol oynarım.' },
            { en: 'Sasha goes swimming on Sunday.', tr: 'Sasha pazar günü yüzmeye gider.' },
            { en: 'Dora does gymnastics in the gym.', tr: 'Dora salonda jimnastik yapar.' },
            { en: 'Leo goes cycling at the weekend.', tr: 'Leo hafta sonu bisiklete biner.' },
          ],
          check: { id: 'ex-check-playgodo', type: 'choice', prompt: 'Momo says: “I ___ football in the playground.”', options: ['go', 'do', 'play'], answer: 2, hint: 'Futbol bir top oyunu.', explain: 'Top oyunu: **play** football.', objectiveId: 'h2-playgodo', vocabId: 'v-team' },
        },
        {
          id: 'ex-likeing',
          title: 'like, love, hate + -ing',
          body: 'Sevdiğin ya da sevmediğin etkinlik için **like / love / hate** kullan ve fiile **-ing** ekle. Not: indoor ve outdoor sporlarını sevmek de aynı kalıp.',
          examples: [
            { en: 'I love swimming.', tr: 'Yüzmeyi çok severim.' },
            { en: 'Dora likes playing basketball.', tr: 'Dora basketbol oynamayı sever.' },
            { en: 'Piko hates running in the rain.', tr: 'Piko yağmurda koşmaktan nefret eder.' },
          ],
          check: { id: 'ex-check-likeing', type: 'choice', prompt: 'Sasha says: “I love ___ outdoor sports.”', options: ['play', 'playing', 'to playing', 'plays'], answer: 1, hint: 'love ardından fiil-ing.', explain: 'love + fiil-**ing**: love playing.', objectiveId: 'h2-likeing', vocabId: 'v-outdoor' },
        },
        {
          id: 'ex-match',
          title: 'Maçı anlat: win, lose, beat, draw',
          body: '**win** + maç / madalya. **beat** + rakip. **lose** kaybetmektir. **draw** berabere kalmaktır. Geçmiş: won, beat, lost, drew. Hatırla: win the match ama beat the opponent.',
          examples: [
            { en: 'We won the match 24-22.', tr: 'Maçı 24-22 kazandık.' },
            { en: 'We beat the other team.', tr: 'Diğer takımı yendik.' },
            { en: 'Leo’s team lost 2-3.', tr: 'Leo’nun takımı 2-3 kaybetti.' },
            { en: 'The match is 1-1. It is a draw.', tr: 'Maç 1-1. Berabere.' },
          ],
          check: { id: 'ex-check-match', type: 'choice', prompt: 'The score is 2-2 at the end. Sasha says: “It is a ___.”', options: ['draw', 'medal', 'win', 'score'], answer: 0, hint: 'İki takım da kazanmadı, kaybetmedi.', explain: 'Eşit skor = **draw** (berabere).', objectiveId: 'h2-match', vocabId: 'v-draw' },
        },
        {
          id: 'ex-places',
          title: 'Spor kelimeleri: indoor, outdoor, equipment',
          body: '**Indoor** sporlar salonda, **outdoor** sporlar açık havada yapılır. **Equipment** sayılamaz: some equipment. **Spectator** maçı izleyendir, **opponent** karşı takımdır.',
          examples: [
            { en: 'Volleyball is an indoor sport.', tr: 'Voleybol kapalı alan sporu.' },
            { en: 'Cycling is an outdoor sport.', tr: 'Bisiklet açık hava sporu.' },
            { en: 'The spectators clap for our team.', tr: 'Seyirciler takımımız için alkışlıyor.' },
          ],
          check: { id: 'ex-check-places', type: 'choice', prompt: 'Mr Aydın says: “We have a lot of ___ in the gym.”', options: ['equipments', 'equipment', 'an equipment'], answer: 1, hint: 'Bu kelime sayılamaz.', explain: '**equipment** sayılamaz: a lot of equipment.', objectiveId: 'h2-words', vocabId: 'v-equipment' },
        },
        {
          id: 'ex-diet',
          title: 'Sporcu gibi: success, achieve, go on a diet',
          body: 'Başarı için antrenman, dinlenme ve iyi beslenme gerekir. Sporcular antrenörleriyle **go on a diet**: sağlıklı bir beslenme planı yapar. Enerji için meyve, su ve uyku önemlidir.',
          examples: [
            { en: 'Athletes go on a healthy diet with their coach.', tr: 'Sporcular antrenörleriyle sağlıklı bir beslenme planı yapar.' },
            { en: 'Training brings success.', tr: 'Antrenman başarı getirir.' },
            { en: 'Dora wants to achieve her goal.', tr: 'Dora hedefine ulaşmak istiyor.' },
          ],
          check: { id: 'ex-check-diet', type: 'choice', prompt: 'Mr Aydın asks: “What helps an athlete’s success?”', options: ['Sleeping late every night', 'Training, rest and healthy food', 'Never drinking water'], answer: 1, hint: 'Beden için üç iyi alışkanlık.', explain: 'Başarı: **antrenman, dinlenme ve sağlıklı yemek**.', objectiveId: 'h2-words', vocabId: 'v-success' },
        },
      ],
    },
    homework: {
      groups: [
        {
          id: 'hw-1',
          objectiveId: 'h2-freq',
          complete: { id: 'hw-1-complete', type: 'choice', prompt: 'Dora trains on Monday, Tuesday, Wednesday and Thursday every week. She ___ trains after school.', options: ['usually', 'never', 'is usually'], answer: 0, hint: 'Her hafta dört gün; çoğu günlerde.', explain: '**usually** ana fiilden önce gelir.', objectiveId: 'h2-freq', vocabId: 'v-train' },
          order: { id: 'hw-1-order', type: 'order', prompt: 'Mr Aydın talks about Sasha. Put his words in order.', tokens: ['always', 'Sasha', 'the', 'is', 'first', 'in', 'gym.'], answer: ['Sasha', 'is', 'always', 'the', 'first', 'in', 'gym.'], hint: 'Be fiilinden sonra gelen zarf.', explain: 'Be fiilinden **sonra**: Sasha is **always** …', objectiveId: 'h2-freq' },
          meaning: { id: 'hw-1-meaning', type: 'choice', prompt: 'Leo says: “Piko never plays on Sunday.” What does he mean?', options: ['Piko pazar günü hep oynar.', 'Piko pazar günü hiç oynamaz.', 'Piko pazar günü bazen oynar.'], answer: 1, hint: 'never = hiçbir zaman', explain: '**never** = hiçbir zaman.', objectiveId: 'h2-freq', vocabId: 'v-team' },
        },
        {
          id: 'hw-2',
          objectiveId: 'h2-freq',
          complete: { id: 'hw-2-complete', type: 'choice', prompt: 'Ms Pearl asks Momo about her sister: “___ she play volleyball?”', options: ['Is', 'Does', 'Do'], answer: 1, hint: 'She için yardımcı fiil.', explain: 'She ile: **Does** she play?', objectiveId: 'h2-freq', vocabId: 'v-gym' },
          order: { id: 'hw-2-order', type: 'order', prompt: 'Sasha writes about Dora. Build her sentence.', tokens: ['basketball', 'plays', 'twice', 'Dora', 'week.', 'a'], answer: ['Dora', 'plays', 'basketball', 'twice', 'a', 'week.'], hint: 'Kim → fiil-s → ne → sıklık', explain: 'Dora **plays** basketball twice a week.', objectiveId: 'h2-freq' },
          meaning: { id: 'hw-2-meaning', type: 'choice', prompt: 'Dora says: “I sometimes train in the morning.” What does she mean?', options: ['Her sabah antrenman yaparım.', 'Bazen sabah antrenman yaparım.', 'Hiç sabah antrenman yapmam.'], answer: 1, hint: 'sometimes = bazen', explain: '**sometimes** = bazen.', objectiveId: 'h2-freq', vocabId: 'v-train' },
        },
        {
          id: 'hw-3',
          objectiveId: 'h2-playgodo',
          complete: { id: 'hw-3-complete', type: 'choice', prompt: 'Sasha says: “I ___ swimming on Saturday.”', options: ['play', 'do', 'go'], answer: 2, hint: 'Swimming, -ing ile biten bir hareket sporu.', explain: '**go** swimming.', objectiveId: 'h2-playgodo', vocabId: 'v-outdoor' },
          order: { id: 'hw-3-order', type: 'order', prompt: 'Leo talks about his weekend. Put his words in order.', tokens: ['at', 'I', 'cycling', 'go', 'the', 'weekend.'], answer: ['I', 'go', 'cycling', 'at', 'the', 'weekend.'], hint: 'go + sporun -ing hali', explain: 'I **go cycling** at the weekend.', objectiveId: 'h2-playgodo' },
          meaning: { id: 'hw-3-meaning', type: 'choice', prompt: 'Momo says: “I play badminton in the playground.” What does she mean?', options: ['Okul bahçesinde badminton oynuyorum.', 'Badminton izlemeyi seviyorum.', 'Badminton raketim yok.'], answer: 0, hint: 'play = oynamak', explain: '**play badminton** = badminton oynamak.', objectiveId: 'h2-playgodo', vocabId: 'v-equipment' },
        },
        {
          id: 'hw-4',
          objectiveId: 'h2-playgodo',
          complete: { id: 'hw-4-complete', type: 'choice', prompt: 'Dora says: “I ___ gymnastics in the gym on Tuesday.”', options: ['play', 'do', 'go'], answer: 1, hint: 'Bireysel salon sporu.', explain: '**do** gymnastics.', objectiveId: 'h2-playgodo', vocabId: 'v-gym' },
          order: { id: 'hw-4-order', type: 'order', prompt: 'Momo asks Piko a question. Put her words in order.', tokens: ['you', 'Do', 'volleyball?', 'play'], answer: ['Do', 'you', 'play', 'volleyball?'], hint: 'Do ile başlayan soru.', explain: '**Do you play** volleyball?', objectiveId: 'h2-playgodo' },
          meaning: { id: 'hw-4-meaning', type: 'choice', prompt: 'Sasha says: “Volleyball is an indoor sport.” What does she mean?', options: ['Voleybol açık havada oynanır.', 'Voleybol kapalı alanda oynanır.', 'Voleybolu sevmiyorum.'], answer: 1, hint: 'indoor = kapalı alan', explain: '**indoor** = kapalı alanda.', objectiveId: 'h2-words', vocabId: 'v-indoor' },
        },
        {
          id: 'hw-5',
          objectiveId: 'h2-likeing',
          complete: { id: 'hw-5-complete', type: 'text', prompt: 'Momo loves swimming. Type the missing word: “I love ___ in the sea.” (swim)', accept: ['swimming'], hint: 'swim + ing; m çift yazılır.', explain: 'love + **swimming** (m çift).', objectiveId: 'h2-likeing', vocabId: 'v-outdoor' },
          order: { id: 'hw-5-order', type: 'order', prompt: 'Piko says what he hates. Build his sentence.', tokens: ['running', 'hate', 'I', 'in', 'the', 'rain.'], answer: ['I', 'hate', 'running', 'in', 'the', 'rain.'], hint: 'hate + fiil-ing', explain: 'hate + **running**.', objectiveId: 'h2-likeing' },
          meaning: { id: 'hw-5-meaning', type: 'choice', prompt: 'Leo says: “Dora loves playing in a team.” What does he mean?', options: ['Dora takımda oynamayı çok seviyor.', 'Dora takım kurmak istiyor.', 'Dora takımda oynamaktan nefret ediyor.'], answer: 0, hint: 'love = çok sevmek', explain: '**love playing** = oynamayı çok sevmek.', objectiveId: 'h2-likeing', vocabId: 'v-team' },
        },
        {
          id: 'hw-6',
          objectiveId: 'h2-match',
          complete: { id: 'hw-6-complete', type: 'choice', prompt: 'Our team scores 3 goals. The opponent scores 1. We ___ the opponent.', options: ['lost', 'drew', 'beat'], answer: 2, hint: 'Biz kazandık; yenmek fiili rakiple kullanılır.', explain: '**beat** + rakip.', objectiveId: 'h2-match', vocabId: 'v-beat' },
          order: { id: 'hw-6-order', type: 'order', prompt: 'Leo tells Piko the news. Put the words in order.', tokens: ['won', 'We', 'the', 'match!'], answer: ['We', 'won', 'the', 'match!'], hint: 'win + the match', explain: 'We **won** the match!', objectiveId: 'h2-match' },
          meaning: { id: 'hw-6-meaning', type: 'choice', prompt: 'Sasha says: “The match is a draw.” What does she mean?', options: ['Maç berabere.', 'Maç kazanıldı.', 'Maç kaybedildi.'], answer: 0, hint: 'draw burada resim çizmek değil.', explain: 'Bu maçta **draw** = berabere.', objectiveId: 'h2-match', vocabId: 'v-draw' },
        },
        {
          id: 'hw-7',
          objectiveId: 'h2-match',
          complete: { id: 'hw-7-complete', type: 'text', prompt: 'The match is over. Our team has 20 points. The opponent has 24. We ___ . Type the word (past of lose).', accept: ['lost'], hint: 'lose fiilinin geçmişi.', explain: 'lose → **lost**.', objectiveId: 'h2-match', vocabId: 'v-lose' },
          order: { id: 'hw-7-order', type: 'order', prompt: 'Dora reads the board. Put her words in order.', tokens: ['is', 'The', 'score', '24-22.'], answer: ['The', 'score', 'is', '24-22.'], hint: 'The score is …', explain: 'The **score** is 24-22.', objectiveId: 'h2-match' },
          meaning: { id: 'hw-7-meaning', type: 'choice', prompt: 'Mr Aydın says: “A spectator watches the match.” What does he mean?', options: ['Oyuncu maçı oynar.', 'Seyirci maçı izler.', 'Antrenör maçı yönetir.'], answer: 1, hint: 'spectator = seyirci', explain: '**spectator** = seyirci.', objectiveId: 'h2-match', vocabId: 'v-spectator' },
        },
        {
          id: 'hw-8',
          objectiveId: 'h2-words',
          complete: { id: 'hw-8-complete', type: 'choice', prompt: 'Mr Aydın says: “The winning team gets a gold ___.”', options: ['injury', 'medal', 'equipment'], answer: 1, hint: 'Birinci takıma verilen ödül.', explain: 'Birinciye **medal** (madalya) verilir.', objectiveId: 'h2-words', vocabId: 'v-medal' },
          order: { id: 'hw-8-order', type: 'order', prompt: 'Dora talks about the future. Put the words in order.', tokens: ['achieve', 'We', 'to', 'want', 'our', 'goal.'], answer: ['We', 'want', 'to', 'achieve', 'our', 'goal.'], hint: 'want to + fiil', explain: 'We want to **achieve** our goal.', objectiveId: 'h2-words' },
          meaning: { id: 'hw-8-meaning', type: 'choice', prompt: 'Mr Aydın says: “Athletes go on a healthy diet.” What does he mean?', options: ['Sporcular sağlıklı bir beslenme planı yapar.', 'Sporcular hiç yemek yemez.', 'Sporcular sadece tatlı yer.'], answer: 0, hint: 'Burada diet = enerji için dengeli beslenme planı.', explain: 'Sporcu için diet: **sağlıklı beslenme planı**.', objectiveId: 'h2-words', vocabId: 'v-diet' },
        },
      ],
    },
    assessment: {
      quiz: [
        { id: 'as-always', type: 'choice', prompt: 'Dora trains every day. She ___ trains.', options: ['sometimes', 'never', 'always', 'is always'], answer: 2, objectiveId: 'h2-freq', vocabId: 'v-train' },
        { id: 'as-does', type: 'choice', prompt: 'Ms Pearl asks Leo: “___ your team train on Friday?”', options: ['Do', 'Does', 'Is'], answer: 0, objectiveId: 'h2-freq', vocabId: 'v-team' },
        { id: 'as-play', type: 'choice', prompt: 'Momo says: “I ___ volleyball with my friends.”', options: ['go', 'do', 'play'], answer: 2, objectiveId: 'h2-playgodo' },
        { id: 'as-go', type: 'text', prompt: 'Sasha swims on Sunday. She ___ swimming on Sunday. Type the word.', accept: ['goes'], objectiveId: 'h2-playgodo' },
        { id: 'as-do', type: 'choice', prompt: 'Dora is a gymnast. She ___ gymnastics in the gym.', options: ['plays', 'goes', 'does', 'has'], answer: 2, objectiveId: 'h2-playgodo', vocabId: 'v-gym' },
        { id: 'as-hate', type: 'choice', prompt: 'Piko hates ___ in the rain.', options: ['run', 'runs', 'running', 'to ran'], answer: 2, objectiveId: 'h2-likeing' },
        { id: 'as-order', type: 'order', prompt: 'Leo describes his friend. Make his sentence.', tokens: ['swimming', 'Sasha', 'loves', 'in', 'summer.'], answer: ['Sasha', 'loves', 'swimming', 'in', 'summer.'], objectiveId: 'h2-likeing' },
        { id: 'as-beat', type: 'choice', prompt: 'Our team has 3 goals and the opponent has 0. We ___ the opponent.', options: ['lost', 'beat', 'drew'], answer: 1, objectiveId: 'h2-match', vocabId: 'v-beat' },
        { id: 'as-draw', type: 'choice', prompt: 'It is 1-1. The match is a ___.', options: ['medal', 'draw', 'win'], answer: 1, objectiveId: 'h2-match', vocabId: 'v-draw' },
        { id: 'as-meaning', type: 'choice', prompt: 'Ms Pearl writes “opponent”. What does it mean?', options: ['seyirci', 'antrenör', 'rakip', 'madalya'], answer: 2, objectiveId: 'h2-words', vocabId: 'v-opponent' },
        { id: 'as-score', type: 'text', prompt: 'Look at the board. Dora’s team has 24 points and the other team has 22. The ___ is 24-22. Type the word.', accept: ['score'], objectiveId: 'h2-match', vocabId: 'v-score' },
        { id: 'as-diet', type: 'choice', prompt: 'Mr Aydın says an athlete goes on a healthy diet. What is it?', options: ['A plan for healthy food and energy', 'A punishment', 'A kind of equipment'], answer: 0, objectiveId: 'h2-words', vocabId: 'v-diet' },
      ],
      reading: {
        title: 'Our School Sports Day',
        paragraphs: [
          'Our school has a sports day every spring. Many classes compete in indoor and outdoor games. Dora’s team always trains in the gym before the match, and Mr Aydın, the coach, checks the equipment.',
          'This year the final match is between Dora’s team and a strong opponent. Dora scores two points, and Momo hits the ball very well. The spectators clap and shout. At the end, the score is 24-22. Dora’s team beats the opponent.',
          'After the match, Mrs Demir gives medals to the winning team. Piko has an injury, so he watches the game. He is the loudest spectator! Mr Aydın says: “Success comes from training, rest and healthy food.”',
        ],
        questions: [
          { id: 'rd-tf-spring', type: 'choice', prompt: 'The school has a sports day every autumn.', options: tf, answer: 1, objectiveId: 'h2-words' },
          { id: 'rd-tf-coach', type: 'choice', prompt: 'Mr Aydın is the coach.', options: tf, answer: 0, objectiveId: 'h2-words', vocabId: 'v-coach' },
          { id: 'rd-tf-score', type: 'choice', prompt: 'The final score is 22-24 for Dora’s team.', options: tf, answer: 1, objectiveId: 'h2-match', vocabId: 'v-score' },
          { id: 'rd-tf-injury', type: 'choice', prompt: 'Piko plays in the final.', options: tf, answer: 1, objectiveId: 'h2-words', vocabId: 'v-injury' },
          { id: 'rd-tf-medal', type: 'choice', prompt: 'The winning team gets medals.', options: tf, answer: 0, objectiveId: 'h2-words', vocabId: 'v-medal' },
          { id: 'rd-fill-compete', type: 'choice', prompt: 'Many classes ___ in indoor and outdoor games.', options: ['win', 'compete', 'score', 'draw'], answer: 1, objectiveId: 'h2-match', vocabId: 'v-compete' },
          { id: 'rd-fill-beats', type: 'choice', prompt: 'Dora’s team ___ the opponent.', options: ['loses', 'draws', 'beats', 'trains'], answer: 2, objectiveId: 'h2-match', vocabId: 'v-beat' },
          { id: 'rd-fill-success', type: 'choice', prompt: '___ comes from training, rest and healthy food.', options: ['Equipment', 'Injury', 'Opponent', 'Success'], answer: 3, objectiveId: 'h2-words', vocabId: 'v-success' },
        ],
      },
    },
    play: {
      sections: {
        review: {
          template: 'time-escape',
          slots: {
            pool: [
              'v-team', 'v-coach', 'v-train', 'v-gym', 'v-indoor', 'v-outdoor', 'v-match', 'v-win',
              'v-medal', 'v-score', 'v-hit', 'v-draw',
              'rv-look', 'rv-like', 'rv-got', 'rv-comp',
            ],
            seconds: { bank: 10, perCorrect: 3, cap: 10 },
            chase: { chaser: 'honey-slime', escapee: 'dora' },
            easyDefault: false,
          },
        },
        vocabulary: {
          template: 'scroll-story',
          slots: {
            mode: 'vocab-reveal',
            steps: [
              { id: 'vs-team', line: { speaker: 'dora', en: 'I am in the school team. Our coach is Mr Aydın.', tr: 'Okul takımındayım. Antrenörümüz Mr Aydın.' }, emphasis: ['team', 'coach'] },
              { id: 'vs-train', line: { speaker: 'sasha', en: 'We train in the gym with new equipment.', tr: 'Yeni malzemelerle salonda antrenman yapıyoruz.' }, emphasis: ['train', 'equipment'] },
              { id: 'vs-indoor', line: { speaker: 'leo', en: 'Basketball is indoor. Football is outdoor.', tr: 'Basketbol kapalı alan sporu. Futbol açık hava sporu.' }, emphasis: ['indoor', 'outdoor'] },
              {
                id: 'vs-compete',
                line: { speaker: 'momo', en: 'We compete against a tough opponent.', tr: 'Zorlu bir rakibe karşı yarışıyoruz.' },
                emphasis: ['compete', 'opponent'],
                joke: { tr: 'Maçtan önce en iyi antrenman: ilk önce bağırmadan seyirciye gülümsemek. Pek işe yaramaz ama güzel görünür!' },
              },
              { id: 'vs-score', line: { speaker: 'dora', en: 'I hit the ball and score a point!', tr: 'Topa vuruyorum ve bir sayı atıyorum!' }, emphasis: ['hit', 'score'] },
              { id: 'vs-win', line: { speaker: 'sasha', en: 'We beat them and win the match.', tr: 'Onları yeniyoruz ve maçı kazanıyoruz.' }, emphasis: ['beat', 'win'] },
              { id: 'vs-lose', line: { speaker: 'leo', en: 'Sometimes we lose. Sometimes it is a draw.', tr: 'Bazen kaybederiz. Bazen berabere biter.' }, emphasis: ['lose', 'draw'] },
              { id: 'vs-medal', line: { speaker: 'momo', en: 'Success is a medal, and the spectators clap.', tr: 'Başarı bir madalya ve seyirciler alkışlıyor.' }, emphasis: ['medal', 'spectators'] },
            ],
            vocabRefs: [
              'v-team', 'v-coach', 'v-train', 'v-gym', 'v-equipment', 'v-indoor', 'v-outdoor', 'v-compete', 'v-match',
              'v-opponent', 'v-spectator', 'v-score', 'v-hit', 'v-win', 'v-beat', 'v-lose', 'v-draw', 'v-medal',
              'v-achieve', 'v-success', 'v-injury', 'v-diet',
            ],
          },
        },
        vocab_quiz: {
          template: 'stamp-quiz',
          slots: { questions: ['v-team', 'v-train', 'v-indoor', 'v-opponent', 'v-beat', 'v-draw', 'v-medal'], showStreak: true, shield: true, hintBudget: 2 },
        },
        story: {
          template: 'scroll-story',
          slots: {
            mode: 'story',
            steps: [
              { id: 'ps-train', line: { speaker: 'dora', en: 'We always train in the gym on Monday and Wednesday.', tr: 'Pazartesi ve çarşamba hep salonda antrenman yaparız.' }, emphasis: ['always'], gate: 'st-q-train' },
              { id: 'ps-momo', line: { speaker: 'momo', en: 'I love playing basketball, but I hate running in the rain!', tr: 'Basketbol oynamayı severim ama yağmurda koşmaktan nefret ederim!' }, emphasis: ['love playing'], gate: 'st-q-order' },
              { id: 'ps-injury', line: { speaker: 'piko', en: 'I have a small injury, so I am a spectator.', tr: 'Küçük bir sakatlığım var, o yüzden seyirciyim.' }, gate: 'st-q-injury' },
              { id: 'ps-score', line: { speaker: 'narrator', en: 'Dora scores a point. The score is 24-22.', tr: 'Dora bir sayı atıyor. Skor 24-22.' }, emphasis: ['score'] },
              { id: 'ps-win', line: { speaker: 'leo', en: 'We beat them! We won the match!', tr: 'Onları yendik! Maçı kazandık!' }, gate: 'st-q-score' },
              { id: 'ps-medal', line: { speaker: 'narrator', en: 'Mr Aydın smiles: “A good team never gives up.”', tr: 'Mr Aydın gülümsüyor: “İyi bir takım asla pes etmez.”' }, gate: 'st-q-medal' },
            ],
            choice: {
              prompt: 'What does Piko do on Friday?',
              options: [
                { text: 'He cheers loudly with the other spectators.', feedback: 'Güzel seçim! Seyirci desteği takıma güç verir.' },
                { text: 'He gives water to the team and keeps the score.', feedback: 'Güzel seçim! Skoru tutmak da takım işidir.' },
              ],
            },
          },
        },
        explanation: {
          template: 'tap-guide',
          slots: {
            guides: [
              {
                id: 'g-freq',
                target: 'card-adverbs',
                hint: { fine: 'always, usually, often, sometimes, never: sıklık zarfları fiilden önce gelir.', big: 'Dora always trains. Be fiilinden sonra: She is always early.' },
                stepRef: 'ex-freq',
              },
              {
                id: 'g-playgodo',
                target: 'card-play-go-do',
                hint: { fine: 'Top oyunu play, -ing sporu go, bireysel spor do.', big: 'play basketball, go swimming, do gymnastics.' },
                joke: { tr: 'Sporlar üç kapıdan girer: play, go ve do. Yanlış kapıdan girersen kapıcı “goes basketball?” diye şaşırır!' },
                stepRef: 'ex-playgodo',
              },
              {
                id: 'g-match',
                target: 'card-match',
                hint: { fine: 'win + maç, beat + rakip, lose kaybetmek, draw berabere.', big: 'We won the match. We beat the opponent. It is a draw.' },
                stepRef: 'ex-match',
              },
            ],
            goNoGo: {
              rule: { tr: 'Spor adı “play” ile kullanılıyorsa (top oyunu) dokun. “go” ya da “do” ile kullanılıyorsa dokunma!', tapIf: 'play' },
              warmup: [
                { id: 'w-basketball', text: 'basketball', tap: true, why: 'play basketball: top oyunu' },
                { id: 'w-swimming', text: 'swimming', tap: false, why: 'go swimming: -ing sporu' },
                { id: 'w-volleyball', text: 'volleyball', tap: true, why: 'play volleyball: top oyunu' },
                { id: 'w-gymnastics', text: 'gymnastics', tap: false, why: 'do gymnastics: bireysel spor' },
              ],
              round: [
                { id: 'r-football', text: 'football', tap: true, why: 'play football' },
                { id: 'r-cycling', text: 'cycling', tap: false, why: 'go cycling' },
                { id: 'r-handball', text: 'handball', tap: true, why: 'play handball' },
                { id: 'r-judo', text: 'judo', tap: false, why: 'do judo' },
                { id: 'r-badminton', text: 'badminton', tap: true, why: 'play badminton' },
                { id: 'r-running', text: 'running', tap: false, why: 'go running' },
                { id: 'r-yoga', text: 'yoga', tap: false, why: 'do yoga' },
                { id: 'r-hockey', text: 'hockey', tap: true, why: 'play hockey' },
                { id: 'r-skating', text: 'skating', tap: false, why: 'go skating' },
                { id: 'r-table-tennis', text: 'table tennis', tap: true, why: 'play table tennis: top oyunu' },
              ],
              onWrongTap: { anim: 'candy-pop', line: 'Pop! Bu sefer play ile kullanılan bir sporu bekliyordum.' },
            },
          },
        },
        homework: {
          template: 'fill-workshop',
          slots: {
            items: [
              { ref: 'hw-1-complete', sceneObject: 'gym-door', onComplete: { anim: 'sentence-glow', sfx: 'kutlama-kucuk' } },
              { ref: 'hw-3-complete', sceneObject: 'school-bell', onComplete: { anim: 'object-wiggle' } },
              { ref: 'hw-4-complete', sceneObject: 'trophy', onComplete: { anim: 'sentence-glow' } },
              { ref: 'hw-5-complete', sceneObject: 'ranking-table' },
              { ref: 'hw-6-complete', sceneObject: 'whiteboard', onComplete: { anim: 'sentence-glow', sfx: 'kutlama-kucuk' } },
              { ref: 'hw-6-order' },
            ],
            hint: { fine: 'Önce sporun adına bak: play, go ya da do? Sonra sıklık zarfı ve maç fiilini (win, beat, lose, draw) seç.' },
          },
        },
        assessment: {
          template: 'stamp-quiz',
          slots: {
            questions: [
              'as-always', 'as-does', 'as-play', 'as-go', 'as-do', 'as-hate',
              'as-order', 'as-beat', 'as-draw', 'as-meaning', 'as-score', 'as-diet',
            ],
            hintBudget: 0,
            explain: false,
          },
        },
      },
      extras: [
        {
          template: 'imagine',
          slots: {
            activity: 'story',
            frame: 'I ___ every week. I love ___ in the ___.',
            chips: [
              { id: 'c-train', en: 'train', tr: 'antrenman yapmak', kind: 'verb' },
              { id: 'c-play', en: 'play', tr: 'oynamak', kind: 'verb' },
              { id: 'c-compete', en: 'compete', tr: 'yarışmak', kind: 'verb' },
              { id: 'c-win', en: 'win', tr: 'kazanmak', kind: 'verb' },
              { id: 'c-gym', en: 'gym', tr: 'spor salonu', kind: 'place' },
              { id: 'c-team', en: 'team', tr: 'takım', kind: 'noun' },
              { id: 'c-medal', en: 'medal', tr: 'madalya', kind: 'noun' },
              { id: 'c-outdoor', en: 'outdoor', tr: 'açık hava', kind: 'adj' },
            ],
            collection: { title: 'Spor Günlüğüm' },
          },
        },
      ],
    },
  },
  teacherGuide: {
    objective:
      'Spor rutinini present simple ve sıklık zarflarıyla (always, usually, often, sometimes, never) anlatma; play / go / do + spor ayrımı; like / love / hate + -ing; win / lose / beat / draw ile bir maçı özetleme. Kitabın 19 Ünite 2 kelimesi ve ek kelimeler (coach, match, win).',
    vocabulary: [
      'team', 'coach', 'train', 'gym', 'equipment', 'indoor', 'outdoor', 'compete', 'match', 'opponent', 'spectator',
      'score', 'hit', 'win', 'beat', 'lose', 'draw (berabere kalmak)', 'medal', 'achieve', 'success', 'injury', 'go on a diet (sporcu için sağlıklı beslenme planı)',
    ],
    grammar: [
      'Present simple: I / you / we / they + fiil; he / she / it + fiil-s; Does she …? She doesn’t …',
      'Sıklık zarfları ana fiilden önce, be fiilinden sonra: She always trains. She is always early.',
      'play + top oyunu; go + -ing; do + bireysel spor / salon sporu',
      'like / love / hate + fiil-ing: I love swimming.',
      'win the match / beat the opponent / lose / draw; geçmiş: won, beat, lost, drew',
    ],
    expectedDifficulties: [
      'Türkçede “oynamak, gitmek, yapmak” ayrımı yok; play / go / do seçimi karışır (“I play swimming”, “I go basketball”).',
      'He / she ile -s unutmak ve does’tan sonra da -s koymak: “Does she plays?”',
      'Sıklık zarfını yanlış yere koymak: “She trains always.”',
      'win ile beat farkı: “We won the opponent.” ya da “We beat the match.”',
      'draw kelimesinin “resim çizmek” anlamıyla karışması.',
      'like / love + to + fiil ya da yalın fiil kullanmak: “I like swim.”; swimming gibi çift harf kuralı.',
    ],
    commonErrors: [
      { error: 'I play swimming on Sunday.', correction: 'I go swimming on Sunday. -ing sporlarında go kullanılır.' },
      { error: 'She trains always on Monday.', correction: 'She always trains on Monday. Zarf ana fiilden önce gelir.' },
      { error: 'Does she plays basketball?', correction: 'Does she play basketball? Does’tan sonra fiil yalın.' },
      { error: 'We won the opponent.', correction: 'We beat the opponent. (veya: We won the match.)' },
      { error: 'I like swim.', correction: 'I like swimming. like / love / hate + fiil-ing.' },
      { error: 'We have a lot of equipments.', correction: 'We have a lot of equipment. Equipment sayılamaz.' },
    ],
    questionsToAsk: [
      'What sports do you like? Do you like playing or watching? (gerçek ya da hayali cevap verebilirsin)',
      'How often do you do sport at school?',
      'Do you go swimming or do you play volleyball?',
      'What is a good team like?',
    ],
    speakingPrompts: [
      'Routine: “I always train on Monday. I sometimes go swimming.”',
      'Likes: “I love playing volleyball, but I hate running in the rain.”',
      'Match report: “We beat the other team 3-1. We won!”',
      'A Lugu character: “Dora plays basketball twice a week.”',
      'Healthy athlete: “Athletes sleep well and go on a healthy diet.”',
    ],
    rolePlay: {
      situation: 'Okul gazetesi maç röportajı: öğrenci muhabir, Dora’ya ve Mr Aydın’a takımın antrenman rutinini ve maç sonucunu soruyor.',
      roles: ['Öğrenci muhabir (sen ya da hayali bir öğrenci)', 'Dora (kaptan, maçı anlatır)', 'Mr Aydın (antrenör, sağlıklı beslenmeyi anlatır)', 'Momo (seyirci)'],
      steps: [
        'Muhabir sorar: “How often do you train?” Dora cevaplar: “We train twice a week. We always train in the gym.”',
        'Muhabir sorar: “What was the score?” Dora: “24-22. We beat the opponent!”',
        'Muhabir Mr Aydın’a “How can an athlete achieve success?” diye sorar; o “Train, rest, and go on a healthy diet.” der.',
        'Roller değişir; öğrenci Dora’yı oynar ve bir maçı kısa özetler (win, lose ya da draw ile).',
      ],
    },
    listening: {
      script:
        'Dora is in the school basketball team. They train in the gym on Monday and Wednesday, and they always check the equipment first. On Friday they have a match against a strong opponent. Momo hits the ball well, and Dora scores two points. The spectators clap and shout. Piko has a small injury, so he is a spectator, and he is the loudest! At the end, the score is 24-22. Dora’s team beats the opponent and wins a medal. Mr Aydın says: success comes from training, rest and a healthy diet.',
      questions: [
        'When does the team train? (On Monday and Wednesday.)',
        'Who is the opponent? (A strong team.)',
        'Why is Piko a spectator? (He has a small injury.)',
        'What is the final score? (24-22.)',
        'What does the team win? (A medal.)',
      ],
    },
    reinforcement: [
      'Üç kapı oyunu: öğretmen bir spor söyler (basketball, swimming, gymnastics); öğrenci play / go / do der ve cümle kurar.',
      'Sıklık merdiveni: always, usually, often, sometimes, never; öğrenci kendi (gerçek ya da hayali) haftasını cümlelerle sıralar.',
      'Maç skoru kartları: öğretmen skor gösterir (3-1, 2-2, 0-1); öğrenci win, beat, lose ya da draw ile cümle kurar.',
    ],
    suggestedActivities: [
      'Spor anketi: öğrenci üç “Do you like …ing?” sorusu hazırlar ve öğretmene sorar.',
      'Mini maç raporu: öğrenci hayali bir maçı skor, rakip ve sonucuyla yazar ya da kaydeder.',
      'Sporcu posteri: antrenman, dinlenme ve sağlıklı beslenme için kısa üç öneri.',
    ],
  },
  speakingPlan: {
    warmUp: {
      minutes: 5,
      activities: [
        'Isınma sorusu: “What sports do you like?” (gerçek ya da hayali cevap)',
        'Isınma sorusu: “Do you go swimming or play volleyball?”',
        'Karakter seç: “Who is the best athlete: Piko, Sasha, Momo, Dora or Leo?” (“She is fast.”)',
      ],
    },
    vocabulary: {
      minutes: 10,
      activities: [
        'Spor kelimeleri kartları (team, coach, gym, equipment, medal, opponent): öğretmen resim gösterir, öğrenci kelimeyi söyler.',
        'Indoor / outdoor sıralaması: öğretmen bir spor söyler, öğrenci “indoor” ya da “outdoor” der.',
        'Maç kelimeleri: win, lose, beat, draw; öğretmen skor gösterir, öğrenci sonucu söyler.',
      ],
    },
    grammar: {
      minutes: 10,
      activities: [
        'Tur 1: öğretmen sporu söyler (swimming), öğrenci play / go / do ile cümle kurar (“I go swimming.”).',
        'Tur 2: sıklık zarfları: öğretmen “always”, öğrenci rutin cümlesi kurar (“Dora always trains on Monday.”).',
        'Tur 3: like / love / hate + -ing ile iki sevdiği iki sevmediği etkinliği söyle.',
        'Hatırlatma (1 dk): beat + rakip, win + maç; does’tan sonra fiil yalın.',
      ],
    },
    rolePlay: {
      minutes: 10,
      activities: [
        'Maç röportajı rol oyunu: öğrenci muhabir, öğretmen Dora ve Mr Aydın; sonra roller değişir.',
        'Beklenen cümleler: “How often do you train? — Twice a week.” “What was the score? — 24-22.” “We beat them.”',
        'Öğretmen notu: Hata olursa sonunda topluca düzelt; rol oyununu bölme.',
      ],
    },
    listening: {
      minutes: 8,
      script:
        'Dora is in the school basketball team. They train in the gym on Monday and Wednesday, and they always check the equipment first. On Friday they have a match against a strong opponent. Momo hits the ball well, and Dora scores two points. The spectators clap and shout. Piko has a small injury, so he is a spectator, and he is the loudest! At the end, the score is 24-22. Dora’s team beats the opponent and wins a medal. Mr Aydın says: success comes from training, rest and a healthy diet.',
      activities: [
        'Metni iki kez oku; ilkinde sadece dinlesin.',
        'Sorular: When does the team train? Why is Piko a spectator? What is the final score? What does the team win?',
        'Öğrenci Dora ya da Piko’yu seçip bir sıklık zarfı ve bir maç fiiliyle tek cümleyle anlatır.',
      ],
    },
    weaknessReinforcement: {
      minutes: 8,
      activities: [
        'Öğrencinin en sık yaptığı hatayı (play / go / do, zarf yeri, win / beat) üç kısa cümleyle tekrar ettir.',
        'Kanıt yoksa dersin beklenen zorlukları: play / go / do, -s ve does, like + -ing, win ile beat.',
        '“Sakın tıklama” sözlü turu: öğretmen spor söyler, öğrenci “play, go ya da do?” der. Yanlışta nazikçe “Yaklaştın!” de, sonra doğrusunu birlikte kur.',
      ],
    },
    freeSpeaking: {
      minutes: 8,
      activities: [
        'Konu 1: Spor rutinin. “I always … I sometimes …” (gerçek ya da hayali cevap verebilirsin)',
        'Konu 2: Sevdiğin ve sevmediğin sporlar: “I love …ing, but I hate …ing.”',
        'Konu 3: Bir Lugu karakteri için antrenman önerisi (Piko’ya sakatlık sonrası üç tavsiye).',
        'Konu 4: Hayali bir maçı anlat: rakip, skor, sonuç (win / lose / draw).',
        'Öğretmen kuralı: isim, soyisim, adres, okul adı, telefon sorma; cevap gerçek hayattan olmak zorunda değil, hayal edilebilir.',
      ],
    },
    closingTask: {
      task:
        'Hafta ödevi: Kitaptaki spor ünitesine bağlı olarak, bir hafta spor rutinini (gerçek ya da hayali) yaz ya da sesli kaydet: en az üç sıklık zarfı, bir play / go / do cümlesi, bir like / love / hate + -ing cümlesi ve kısa bir maç özeti (win, lose, beat ya da draw).',
    },
  },
}
export default lesson
