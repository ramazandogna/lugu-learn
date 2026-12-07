/** Huma Ünite 1 — Appearance and Personality: What does she look like? / What is he like?; be + adjective, has got; comparatives. Theme u3-neon-street, host sasha. Plan: docs/curriculum/huma-mufredati.md */
import type { ContentLesson } from '../publish.ts'

const tf = ['True', 'False']

const lesson: ContentLesson = {
  title: 'Ünite 1 — Appearance and Personality',
  sourceNotes:
    'Huma’nın kitabı Ünite 1 (Appearance and Personality). Kitap kelimeleri (20): appearance, attractive, beautiful, blonde, cute, easy-going, generous, handsome, headscarf, honest, outgoing, personality, plump, punctual, selfish, slim, smart, straight, stubborn, support. Ek kelimeler (3): curly, tall, kind. Dil bilgisi kitap sayfalarında yok; MEB programından: What does she look like? / What is he like?, be + sıfat, has got (hair, eyes), comparatives (-er / more … than). Dış görünüş kelimeleri yalnız tarafsız betimleme; ders mesajı: kişilik görünüşten önemlidir.',
  package: {
    schemaVersion: 1,
    meta: {
      title: 'Sasha’s Friend Poster',
      tagline: 'Sasha arkadaşlarını anlatan bir poster hazırlıyor. Nasıl görünüyorlar, nasıl biri? Sen de bir arkadaşını anlat!',
      theme: 'Appearance and personality',
      character: 'sasha',
      level: 'A2',
      estimatedMinutes: 55,
      objectives: [
        { id: 'h1-looklike', text: '“What does she / he look like?” sorusunu sorar ve dış görünüşü anlatarak cevaplar.' },
        { id: 'h1-hasgot', text: 'has got / have got ile saç ve göz rengini anlatır (has got curly hair, has got brown eyes).' },
        { id: 'h1-personality', text: '“What is he / she like?” sorusuyla kişiliği sorar; be + sıfat ile kişilik anlatır.' },
        { id: 'h1-compare', text: 'İki kişiyi karşılaştırır (taller than, more outgoing than).' },
        { id: 'h1-words', text: 'Ünitenin dış görünüş ve kişilik kelimelerini söyler ve kullanır.' },
      ],
      grammar: [
        'What does she look like? — She is tall. She has got curly hair and brown eyes.',
        'What is he like? — He is generous and easy-going.',
        'Comparatives: tall → taller than, funny → funnier than, outgoing → more outgoing than',
      ],
      themeId: 'u3-neon-street',
    },
    review: {
      questions: [
        { id: 'rv-be', type: 'choice', prompt: 'Ms Pearl asks: “Sasha and Dora ___ in the same class.”', options: ['is', 'are', 'am'], answer: 1, hint: 'İki kişiden söz ediyoruz.', explain: '**Sasha and Dora** = çoğul, **are** gelir.', objectiveId: 'h1-looklike' },
        { id: 'rv-havegot', type: 'choice', prompt: 'Momo says: “I ___ a blue bag and a red pencil case.”', options: ['has got', 'have got', 'is got'], answer: 1, hint: 'I ile hangi hali kullanırız?', explain: '**I** ile **have got**: I have got a bag.', objectiveId: 'h1-hasgot' },
        { id: 'rv-hasgot', type: 'choice', prompt: 'Leo says about Piko: “He ___ got a new bike.”', options: ['have', 'has', 'is'], answer: 1, hint: 'Piko için he diyoruz.', explain: '**He / she / it** ile **has got**.', objectiveId: 'h1-hasgot' },
        { id: 'rv-simple', type: 'choice', prompt: 'Dora says: “My best friend ___ English every day.”', options: ['study', 'studies', 'studying'], answer: 1, hint: 'Alışkanlık anlatıyoruz; she ile fiil -s alır.', explain: 'Present simple: she **studies** (y → ies).', objectiveId: 'h1-personality' },
      ],
    },
    vocabulary: [
      { id: 'v-appearance', en: 'appearance', tr: 'dış görünüş', example: { en: 'Ms Pearl asks about your friend’s appearance.', tr: 'Ms Pearl arkadaşının dış görünüşünü soruyor.' }, context: 'Boy, saç, göz rengi gibi gözle görülenler.', difficulty: 2, objectiveId: 'h1-words' },
      { id: 'v-personality', en: 'personality', tr: 'kişilik', example: { en: 'Leo has a kind personality.', tr: 'Leo’nun kibar bir kişiliği var.' }, context: 'İçimizdeki özellikler: dürüst, cömert, neşeli…', difficulty: 2, objectiveId: 'h1-words' },
      { id: 'v-tall', en: 'tall', tr: 'uzun boylu', example: { en: 'Dora is tall.', tr: 'Dora uzun boylu.' }, difficulty: 1, objectiveId: 'h1-looklike' },
      { id: 'v-slim', en: 'slim', tr: 'ince yapılı', example: { en: 'Leo is slim and has short hair.', tr: 'Leo ince yapılı ve saçı kısa.' }, context: 'Tarafsız bir betimleme; kimse görünüşüyle yargılanmaz.', difficulty: 2, objectiveId: 'h1-looklike' },
      { id: 'v-plump', en: 'plump', tr: 'tombul', example: { en: 'The baby bird is small and plump.', tr: 'Yavru kuş küçük ve tombul.' }, context: 'Tarafsız bir kelime; burada yavru kuş gibi sevimli şeyler için örneklendi.', difficulty: 3, objectiveId: 'h1-looklike' },
      { id: 'v-blonde', en: 'blonde', tr: 'sarışın, sarı saçlı', example: { en: 'Momo has long blonde hair.', tr: 'Momo’nun uzun sarı saçları var.' }, difficulty: 2, objectiveId: 'h1-hasgot' },
      { id: 'v-straight', en: 'straight', tr: 'düz (saç)', example: { en: 'She has straight brown hair.', tr: 'Onun düz kahverengi saçı var.' }, difficulty: 2, objectiveId: 'h1-hasgot' },
      { id: 'v-curly', en: 'curly', tr: 'kıvırcık', example: { en: 'Dora has curly dark hair.', tr: 'Dora’nın kıvırcık koyu renk saçı var.' }, difficulty: 1, objectiveId: 'h1-hasgot' },
      { id: 'v-headscarf', en: 'headscarf', tr: 'başörtüsü', example: { en: 'Sasha’s grandmother gives her a blue headscarf.', tr: 'Sasha’nın ninesi ona mavi bir başörtüsü veriyor.' }, difficulty: 2, objectiveId: 'h1-looklike' },
      { id: 'v-attractive', en: 'attractive', tr: 'çekici', example: { en: 'The new poster is colourful and attractive.', tr: 'Yeni poster renkli ve çekici.' }, difficulty: 3, objectiveId: 'h1-words' },
      { id: 'v-beautiful', en: 'beautiful', tr: 'güzel', example: { en: 'The scarf is beautiful.', tr: 'Eşarp çok güzel.' }, difficulty: 1, objectiveId: 'h1-words' },
      { id: 'v-handsome', en: 'handsome', tr: 'yakışıklı', example: { en: 'The prince in the story is handsome.', tr: 'Hikâyedeki prens yakışıklı.' }, context: 'Genelde erkekler için kullanılır.', difficulty: 3, objectiveId: 'h1-words' },
      { id: 'v-cute', en: 'cute', tr: 'sevimli, tatlı', example: { en: 'Momo’s little cat is cute.', tr: 'Momo’nun küçük kedisi çok sevimli.' }, difficulty: 1, objectiveId: 'h1-words' },
      { id: 'v-smart', en: 'smart', tr: 'zeki', example: { en: 'Sasha is smart and asks good questions.', tr: 'Sasha zeki ve iyi sorular soruyor.' }, difficulty: 1, objectiveId: 'h1-personality' },
      { id: 'v-kind', en: 'kind', tr: 'kibar, iyi kalpli', example: { en: 'Leo is kind to everyone.', tr: 'Leo herkese karşı kibar.' }, difficulty: 1, objectiveId: 'h1-personality' },
      { id: 'v-easygoing', en: 'easy-going', tr: 'rahat, uyumlu', example: { en: 'Momo is easy-going. She never gets angry quickly.', tr: 'Momo rahat biri. Çabuk kızmaz.' }, difficulty: 2, objectiveId: 'h1-personality' },
      { id: 'v-generous', en: 'generous', tr: 'cömert', example: { en: 'Leo is generous. He shares his pencils.', tr: 'Leo cömert. Kalemlerini paylaşır.' }, difficulty: 2, objectiveId: 'h1-personality' },
      { id: 'v-honest', en: 'honest', tr: 'dürüst', example: { en: 'Dora is honest. She says the truth.', tr: 'Dora dürüst. Doğruyu söyler.' }, difficulty: 2, objectiveId: 'h1-personality' },
      { id: 'v-outgoing', en: 'outgoing', tr: 'girişken', example: { en: 'Dora is outgoing. She talks to everybody.', tr: 'Dora girişken. Herkesle konuşur.' }, difficulty: 2, objectiveId: 'h1-personality' },
      { id: 'v-punctual', en: 'punctual', tr: 'dakik, zamanında gelen', example: { en: 'Momo is punctual. She is never late for school.', tr: 'Momo dakik. Okula asla geç kalmaz.' }, difficulty: 3, objectiveId: 'h1-personality' },
      { id: 'v-selfish', en: 'selfish', tr: 'bencil', example: { en: 'A selfish person never shares.', tr: 'Bencil biri asla paylaşmaz.' }, context: 'Bir davranışı anlatır; kimseye etiket yapıştırmak için değil.', difficulty: 2, objectiveId: 'h1-personality' },
      { id: 'v-stubborn', en: 'stubborn', tr: 'inatçı', example: { en: 'Piko is stubborn. He says “no” again and again.', tr: 'Piko inatçı. Tekrar tekrar “hayır” diyor.' }, difficulty: 3, objectiveId: 'h1-personality' },
      { id: 'v-support', en: 'support', tr: 'desteklemek, destek', example: { en: 'Good friends support each other.', tr: 'İyi arkadaşlar birbirini destekler.' }, difficulty: 2, objectiveId: 'h1-personality' },
    ],
    story: {
      title: 'Sasha’s Friend Poster',
      character: 'sasha',
      setting: 'The English classroom and the school corridor, with a poster project',
      scenes: [
        {
          id: 'sc-poster',
          illustration: 'Ms Pearl at the board that says MY FRIEND; Sasha with a big paper and coloured pens, Dora and Momo beside her.',
          lines: [
            { speaker: 'narrator', en: 'Ms Pearl says: “Make a poster about a friend. What does she look like? What is she like?”', tr: 'Ms Pearl diyor ki: “Bir arkadaşın hakkında poster yapın. Nasıl görünüyor? Nasıl biri?”' },
            { speaker: 'sasha', en: 'I choose Dora. She is tall and she has curly dark hair.', tr: 'Ben Dora’yı seçiyorum. Uzun boylu ve kıvırcık koyu renk saçı var.' },
            { speaker: 'dora', en: 'And I choose Sasha. She is smart and easy-going!', tr: 'Ben de Sasha’yı seçiyorum. Zeki ve rahat biri!' },
            { speaker: 'momo', en: 'What do you write about me?', tr: 'Benim hakkımda ne yazıyorsun?' },
            { speaker: 'sasha', en: 'You have long blonde hair. You are punctual and kind.', tr: 'Uzun sarı saçların var. Dakiksin ve kibarsın.' },
          ],
        },
        {
          id: 'sc-compare',
          illustration: 'Dora and Momo back to back, measuring their height with a ruler; Leo holds the ruler, Piko watches.',
          lines: [
            { speaker: 'narrator', en: 'It is break time. Leo has a ruler.', tr: 'Teneffüs zamanı. Leo’nun elinde bir cetvel var.' },
            { speaker: 'leo', en: 'Dora is taller than Momo.', tr: 'Dora, Momo’dan daha uzun.' },
            { speaker: 'momo', en: 'But I am more punctual than Dora!', tr: 'Ama ben Dora’dan daha dakiğim!' },
            { speaker: 'dora', en: 'True! And Leo is more generous than all of us.', tr: 'Doğru! Leo da hepimizden daha cömert.' },
            { speaker: 'piko', en: 'And I am funnier than everybody!', tr: 'Ben de herkesten daha komiğim!' },
          ],
        },
        {
          id: 'sc-headscarf',
          illustration: 'Sasha opens a small box: a blue headscarf with white stars. Piko holds a red pen and a blue pen.',
          lines: [
            { speaker: 'narrator', en: 'Sasha opens a gift box from her grandmother.', tr: 'Sasha ninesinden gelen bir hediye kutusunu açıyor.' },
            { speaker: 'sasha', en: 'Look! A new headscarf. It is beautiful!', tr: 'Bak! Yeni bir başörtüsü. Çok güzel!' },
            { speaker: 'piko', en: 'Use the red pen for the poster title. No, blue! Blue!', tr: 'Poster başlığı için kırmızı kalemi kullan. Yok, mavi! Mavi!' },
            { speaker: 'momo', en: 'Piko, you are stubborn today.', tr: 'Piko, bugün inatçısın.' },
            { speaker: 'piko', en: 'A little. But I support your poster!', tr: 'Biraz. Ama posterini destekliyorum!' },
          ],
          choice: {
            prompt: 'Who is the best partner for the group project?',
            options: [
              { text: 'Dora: she is honest and outgoing.', feedback: 'Güzel seçim! Dürüst ve girişken biri ekibi güçlendirir.' },
              { text: 'Momo: she is punctual and easy-going.', feedback: 'Güzel seçim! Dakik ve rahat biri grupta huzur getirir.' },
            ],
          },
        },
        {
          id: 'sc-message',
          illustration: 'The finished poster on the wall with four friends drawn and a big heart; Ms Pearl smiles.',
          lines: [
            { speaker: 'narrator', en: 'The poster is ready. Ms Pearl reads it carefully.', tr: 'Poster hazır. Ms Pearl onu dikkatle okuyor.' },
            { speaker: 'narrator', en: 'She says: “Hair and eyes are only the cover. Personality is the story.”', tr: 'Diyor ki: “Saç ve göz sadece kapak. Kişilik hikâyenin kendisi.”' },
            { speaker: 'leo', en: 'A generous friend is better than a perfect poster.', tr: 'Cömert bir arkadaş, mükemmel bir posterden iyidir.' },
            { speaker: 'dora', en: 'Good friends support each other.', tr: 'İyi arkadaşlar birbirini destekler.' },
            { speaker: 'sasha', en: 'And we are a great team!', tr: 'Ve biz harika bir takımız!' },
          ],
        },
      ],
      questions: [
        { id: 'st-q-look', type: 'choice', prompt: 'Sasha writes about Dora. What does Dora look like?', options: ['She is tall and has curly hair.', 'She is punctual and kind.', 'She is easy-going and smart.'], answer: 0, hint: 'İlk sahnede Sasha’nın cümlesine bak.', explain: 'Dora **tall** ve **curly dark hair** sahibi: dış görünüş.', objectiveId: 'h1-looklike', vocabId: 'v-curly' },
        { id: 'st-q-order', type: 'order', prompt: 'Sasha describes Momo for the poster. Put her words in order.', tokens: ['long', 'You', 'hair.', 'blonde', 'have'], answer: ['You', 'have', 'long', 'blonde', 'hair.'], hint: 'You → have → sıfatlar → hair.', explain: 'You have **long blonde hair**.', objectiveId: 'h1-hasgot', vocabId: 'v-blonde' },
        { id: 'st-q-taller', type: 'text', prompt: 'Leo measures the girls. Dora is ___ than Momo. Type the word.', accept: ['taller'], hint: 'Kısa sıfat + -er.', explain: 'tall + er = **taller**.', objectiveId: 'h1-compare', vocabId: 'v-tall' },
        { id: 'st-q-punctual', type: 'choice', prompt: 'Momo says she is more punctual than Dora.', options: tf, answer: 0, hint: 'İkinci sahnede Momo’nun cümlesine bak.', explain: 'Momo: “I am **more punctual** than Dora.” Doğru.', objectiveId: 'h1-compare', vocabId: 'v-punctual' },
        { id: 'st-q-gift', type: 'choice', prompt: 'What does Sasha get from her grandmother?', options: ['A red pen', 'A blue headscarf', 'A new poster', 'A small ruler'], answer: 1, hint: 'Üçüncü sahnenin ilk satırlarına bak.', explain: 'Sasha’ya ninesi mavi bir **headscarf** veriyor.', objectiveId: 'h1-words', vocabId: 'v-headscarf' },
        { id: 'st-q-message', type: 'choice', prompt: 'Ms Pearl says: “Hair and eyes are only the cover.” What matters more?', options: ['Hair', 'Eyes', 'Personality', 'Height'], answer: 2, hint: 'Hikâyenin kendisi nedir?', explain: 'Kapak görünüş, hikâye **personality** (kişilik).', objectiveId: 'h1-personality', vocabId: 'v-personality' },
      ],
    },
    explanation: {
      steps: [
        {
          id: 'ex-look',
          title: 'Nasıl görünüyor? What does she look like?',
          body: 'Birinin **dış görünüşünü** sormak için **What does she / he look like?** dersin. Cevapta boy, saç ve göz gibi gözle görülenleri anlatırsın.',
          examples: [
            { en: 'What does Dora look like?', tr: 'Dora nasıl görünüyor?' },
            { en: 'She is tall.', tr: 'Uzun boylu.' },
            { en: 'He is slim and has short hair.', tr: 'İnce yapılı ve saçı kısa.' },
          ],
          check: { id: 'ex-check-look', type: 'choice', prompt: 'Momo asks Sasha: “What does Leo ___ like?” Sasha says: “He is tall.”', options: ['look', 'looks', 'is'], answer: 0, hint: 'Soruda does varken fiil çekimsiz kalır.', explain: 'Does ile **look**: What does he **look** like?', objectiveId: 'h1-looklike', vocabId: 'v-tall' },
        },
        {
          id: 'ex-hasgot',
          title: 'Saç ve göz: has got',
          body: 'Saç ve göz anlatırken **have got / has got** kullan. I / you / we / they ile **have got**, he / she / it ile **has got**. Sıfat, ismin önüne gelir: curly hair.',
          examples: [
            { en: 'Dora has got curly dark hair.', tr: 'Dora’nın kıvırcık koyu saçı var.' },
            { en: 'Momo has got long blonde hair and blue eyes.', tr: 'Momo’nun uzun sarı saçı ve mavi gözleri var.' },
            { en: 'I have got straight brown hair.', tr: 'Benim düz kahverengi saçım var.' },
          ],
          check: { id: 'ex-check-hasgot', type: 'choice', prompt: 'Sasha says: “Leo ___ got short brown hair.”', options: ['have', 'is', 'has', 'are'], answer: 2, hint: 'Leo için he kullanıyoruz.', explain: '**Leo = he**, o yüzden **has got**.', objectiveId: 'h1-hasgot', vocabId: 'v-straight' },
        },
        {
          id: 'ex-be',
          title: 'be + sıfat: tall, slim, cute',
          body: 'Boy ve genel görünüş için **be + sıfat** kullan: She **is** tall. They **are** cute. Sıfattan önce **has got** gelmez: “She has tall” denmez.',
          examples: [
            { en: 'Dora is tall.', tr: 'Dora uzun boylu.' },
            { en: 'Momo’s cat is cute.', tr: 'Momo’nun kedisi sevimli.' },
            { en: 'The scarf is beautiful.', tr: 'Eşarp çok güzel.' },
          ],
          check: { id: 'ex-check-be', type: 'choice', prompt: 'Piko says about Leo: “He ___ slim.”', options: ['has got', 'is', 'have'], answer: 1, hint: 'Slim bir sıfat; sıfattan önce be gelir.', explain: 'Sıfattan önce **be**: He **is** slim.', objectiveId: 'h1-looklike', vocabId: 'v-slim' },
        },
        {
          id: 'ex-like',
          title: 'Nasıl biri? What is he like?',
          body: '**What does he look like?** görünüşü sorar. **What is he like?** ise **kişiliği** sorar (look yok!). Cevap: He **is** generous / honest / easy-going.',
          examples: [
            { en: 'What is Leo like?', tr: 'Leo nasıl biri?' },
            { en: 'He is generous and kind.', tr: 'Cömert ve kibar biri.' },
            { en: 'What is Dora like? She is outgoing.', tr: 'Dora nasıl biri? Girişken.' },
          ],
          check: { id: 'ex-check-like', type: 'choice', prompt: 'Ms Pearl asks about Momo’s character: “What ___ she like?”', options: ['does', 'is', 'has'], answer: 1, hint: 'Kişilik sorusunda look kelimesi yok; be var.', explain: 'Kişilik: What **is** she like?', objectiveId: 'h1-personality', vocabId: 'v-personality' },
        },
        {
          id: 'ex-personality',
          title: 'Kişilik sıfatları',
          body: 'Kişilik kelimelerini be ile kur: **honest** (dürüst), **generous** (cömert), **punctual** (dakik), **outgoing** (girişken), **easy-going** (rahat), **stubborn** (inatçı), **selfish** (bencil). Bunlar davranışı anlatır; kimseye etiket değil.',
          examples: [
            { en: 'Momo is punctual.', tr: 'Momo dakik.' },
            { en: 'Dora is honest and outgoing.', tr: 'Dora dürüst ve girişken.' },
            { en: 'Piko is stubborn, but he is funny.', tr: 'Piko inatçı ama komik.' },
          ],
          check: { id: 'ex-check-personality', type: 'choice', prompt: 'Leo shares his pencils with everybody. Leo is ___.', options: ['stubborn', 'selfish', 'punctual', 'generous'], answer: 3, hint: 'Paylaşan kişi nasıl biridir?', explain: 'Paylaşan kişi **generous** (cömert).', objectiveId: 'h1-personality', vocabId: 'v-generous' },
        },
        {
          id: 'ex-er',
          title: 'Karşılaştırma: -er than',
          body: 'Kısa sıfatlara **-er** ekle, sonra **than** kullan: tall → **taller than**. -y ile biten sıfatlarda y → i: funny → **funnier than**.',
          examples: [
            { en: 'Dora is taller than Momo.', tr: 'Dora, Momo’dan daha uzun.' },
            { en: 'Piko is funnier than Leo.', tr: 'Piko, Leo’dan daha komik.' },
            { en: 'Momo’s hair is longer than my hair.', tr: 'Momo’nun saçı benimkinden daha uzun.' },
          ],
          check: { id: 'ex-check-er', type: 'choice', prompt: 'Momo is 140 cm. Dora is 150 cm. Momo is ___ than Dora.', options: ['taller', 'shorter', 'more short'], answer: 1, hint: 'Momo daha kısa.', explain: 'short + er = **shorter than**.', objectiveId: 'h1-compare', vocabId: 'v-tall' },
        },
        {
          id: 'ex-more',
          title: 'Uzun sıfatlar: more … than',
          body: 'Uzun sıfatlara (outgoing, generous, punctual, attractive) **-er** eklemeyiz; önlerine **more** koyarız: **more outgoing than**.',
          examples: [
            { en: 'Dora is more outgoing than Sasha.', tr: 'Dora, Sasha’dan daha girişken.' },
            { en: 'Leo is more generous than Piko.', tr: 'Leo, Piko’dan daha cömert.' },
            { en: 'Momo is more punctual than me.', tr: 'Momo benden daha dakik.' },
          ],
          check: { id: 'ex-check-more', type: 'choice', prompt: 'Sasha says: “Dora is ___ than me.” (outgoing)', options: ['outgoinger', 'more outgoing', 'most outgoing'], answer: 1, hint: 'Uzun sıfat: more.', explain: 'Uzun sıfat: **more outgoing than**.', objectiveId: 'h1-compare', vocabId: 'v-outgoing' },
        },
        {
          id: 'ex-message',
          title: 'Asıl önemli olan: kişilik',
          body: 'Saç, göz ve boy yalnızca **appearance**. Arkadaşlığı güçlü yapan **personality**: honest, kind, generous. İyi arkadaşlar birbirini **support** eder.',
          examples: [
            { en: 'Looks are only the cover.', tr: 'Görünüş yalnızca kapak.' },
            { en: 'Good friends support each other.', tr: 'İyi arkadaşlar birbirini destekler.' },
            { en: 'A kind friend is a great friend.', tr: 'Kibar bir arkadaş harika bir arkadaştır.' },
          ],
          check: { id: 'ex-check-message', type: 'choice', prompt: 'Ms Pearl asks: “Which one is a part of personality?”', options: ['Honest', 'Curly hair', 'Blue eyes'], answer: 0, hint: 'Gözle görmediğin, davranışta anladığın özellik.', explain: '**Honest** kişiliktir; saç ve göz görünüştür.', objectiveId: 'h1-personality', vocabId: 'v-honest' },
        },
      ],
    },
    homework: {
      groups: [
        {
          id: 'hw-1',
          objectiveId: 'h1-looklike',
          complete: { id: 'hw-1-complete', type: 'choice', prompt: 'Leo asks Piko: “What does Dora ___ like?”', options: ['look', 'looks', 'is'], answer: 0, hint: 'Does varken fiil çekimsiz.', explain: 'What does she **look** like?', objectiveId: 'h1-looklike', vocabId: 'v-appearance' },
          order: { id: 'hw-1-order', type: 'order', prompt: 'Momo asks about Leo. Put her words in order.', tokens: ['look', 'does', 'What', 'like?', 'Leo'], answer: ['What', 'does', 'Leo', 'look', 'like?'], hint: 'What → does → kim → look → like.', explain: 'What does Leo **look like**?', objectiveId: 'h1-looklike' },
          meaning: { id: 'hw-1-meaning', type: 'choice', prompt: 'Ms Pearl says: “Write about her appearance.” What does she mean?', options: ['Kişiliğini yaz.', 'Dış görünüşünü yaz.', 'Yaşını yaz.'], answer: 1, hint: 'appearance = gözle görünen', explain: '**appearance** = dış görünüş.', objectiveId: 'h1-words', vocabId: 'v-appearance' },
        },
        {
          id: 'hw-2',
          objectiveId: 'h1-hasgot',
          complete: { id: 'hw-2-complete', type: 'choice', prompt: 'Sasha says: “Dora ___ got brown eyes.”', options: ['have', 'is', 'has'], answer: 2, hint: 'Dora = she', explain: 'She ile **has got**.', objectiveId: 'h1-hasgot', vocabId: 'v-curly' },
          order: { id: 'hw-2-order', type: 'order', prompt: 'Sasha describes Momo. Build her sentence.', tokens: ['got', 'has', 'blonde', 'Momo', 'hair.', 'long'], answer: ['Momo', 'has', 'got', 'long', 'blonde', 'hair.'], hint: 'Kim → has got → sıfatlar → hair.', explain: 'Momo has got **long blonde hair**.', objectiveId: 'h1-hasgot' },
          meaning: { id: 'hw-2-meaning', type: 'choice', prompt: 'Momo says: “I have got straight hair.” What does she mean?', options: ['Saçım kıvırcık.', 'Saçım düz.', 'Saçım kısa.'], answer: 1, hint: 'straight = düz', explain: '**straight** = düz.', objectiveId: 'h1-hasgot', vocabId: 'v-straight' },
        },
        {
          id: 'hw-3',
          objectiveId: 'h1-hasgot',
          complete: { id: 'hw-3-complete', type: 'text', prompt: 'Dora has curly hair. Sasha has straight hair. Type the word: “Dora’s hair is ___.”', accept: ['curly'], hint: 'Kıvırcık için kelime.', explain: 'Kıvırcık = **curly**.', objectiveId: 'h1-hasgot', vocabId: 'v-curly' },
          order: { id: 'hw-3-order', type: 'order', prompt: 'Dora talks about herself. Put the words in order.', tokens: ['brown', 'I', 'got', 'eyes.', 'have'], answer: ['I', 'have', 'got', 'brown', 'eyes.'], hint: 'I → have got → sıfat → eyes.', explain: 'I **have got** brown eyes.', objectiveId: 'h1-hasgot' },
          meaning: { id: 'hw-3-meaning', type: 'choice', prompt: 'Leo says: “Momo is blonde.” What does he mean?', options: ['Momo’nun saçı sarı.', 'Momo’nun saçı kısa.', 'Momo’nun saçı siyah.'], answer: 0, hint: 'blonde = sarı saç', explain: '**blonde** = sarı saçlı.', objectiveId: 'h1-hasgot', vocabId: 'v-blonde' },
        },
        {
          id: 'hw-4',
          objectiveId: 'h1-looklike',
          complete: { id: 'hw-4-complete', type: 'choice', prompt: 'Piko says about Leo: “He ___ slim and tall.”', options: ['has', 'is', 'have', 'does'], answer: 1, hint: 'Sıfatlardan önce be.', explain: 'He **is** slim and tall.', objectiveId: 'h1-looklike', vocabId: 'v-slim' },
          order: { id: 'hw-4-order', type: 'order', prompt: 'Sasha shows the new gift. Build her sentence.', tokens: ['beautiful.', 'headscarf', 'is', 'The'], answer: ['The', 'headscarf', 'is', 'beautiful.'], hint: 'The → isim → is → sıfat.', explain: 'The headscarf **is beautiful**.', objectiveId: 'h1-looklike' },
          meaning: { id: 'hw-4-meaning', type: 'choice', prompt: 'Momo says: “My cat is cute.” What does she mean?', options: ['Kedim büyük.', 'Kedim sevimli.', 'Kedim hızlı.'], answer: 1, hint: 'cute = tatlı, sevimli', explain: '**cute** = sevimli.', objectiveId: 'h1-words', vocabId: 'v-cute' },
        },
        {
          id: 'hw-5',
          objectiveId: 'h1-personality',
          complete: { id: 'hw-5-complete', type: 'choice', prompt: 'Ms Pearl asks about Dora’s character: “What ___ Dora like?”', options: ['does', 'is', 'has'], answer: 1, hint: 'Kişilik sorusunda look yok.', explain: 'What **is** Dora like?', objectiveId: 'h1-personality', vocabId: 'v-personality' },
          order: { id: 'hw-5-order', type: 'order', prompt: 'Momo asks about Piko’s character. Put her words in order.', tokens: ['is', 'What', 'like?', 'Piko'], answer: ['What', 'is', 'Piko', 'like?'], hint: 'What → is → kim → like.', explain: 'What **is** Piko like?', objectiveId: 'h1-personality' },
          meaning: { id: 'hw-5-meaning', type: 'choice', prompt: 'Leo says: “Dora is honest.” What does he mean?', options: ['Dora çok çalışkan.', 'Dora dürüst.', 'Dora cömert.'], answer: 1, hint: 'honest = doğru söyler', explain: '**honest** = dürüst.', objectiveId: 'h1-personality', vocabId: 'v-honest' },
        },
        {
          id: 'hw-6',
          objectiveId: 'h1-personality',
          complete: { id: 'hw-6-complete', type: 'text', prompt: 'Momo is never late for school. Type the word: “Momo is ___.”', accept: ['punctual'], hint: 'Zamanında gelen kişi.', explain: 'Zamanında gelen kişi **punctual**.', objectiveId: 'h1-personality', vocabId: 'v-punctual' },
          order: { id: 'hw-6-order', type: 'order', prompt: 'Sasha describes Leo for the poster. Build her sentence.', tokens: ['and', 'is', 'Leo', 'kind.', 'generous'], answer: ['Leo', 'is', 'generous', 'and', 'kind.'], hint: 'Kim → is → sıfat and sıfat.', explain: 'Leo is **generous and kind**.', objectiveId: 'h1-personality' },
          meaning: { id: 'hw-6-meaning', type: 'choice', prompt: 'Piko says: “I am stubborn today.” What does he mean?', options: ['Bugün çok inatçıyım.', 'Bugün çok yorgunum.', 'Bugün çok cömertim.'], answer: 0, hint: 'stubborn = fikrinden dönmeyen', explain: '**stubborn** = inatçı.', objectiveId: 'h1-personality', vocabId: 'v-stubborn' },
        },
        {
          id: 'hw-7',
          objectiveId: 'h1-compare',
          complete: { id: 'hw-7-complete', type: 'choice', prompt: 'Dora is 150 cm. Momo is 140 cm. Dora is ___ than Momo.', options: ['more tall', 'taller', 'tallest'], answer: 1, hint: 'Kısa sıfat + -er.', explain: 'tall + er = **taller than**.', objectiveId: 'h1-compare', vocabId: 'v-tall' },
          order: { id: 'hw-7-order', type: 'order', prompt: 'Leo compares two friends. Put his words in order.', tokens: ['than', 'funnier', 'Piko', 'is', 'me.'], answer: ['Piko', 'is', 'funnier', 'than', 'me.'], hint: 'Kim → is → -er → than → kim.', explain: 'Piko is **funnier than** me.', objectiveId: 'h1-compare' },
          meaning: { id: 'hw-7-meaning', type: 'choice', prompt: 'Sasha says: “Momo is more punctual than me.” What does she mean?', options: ['Ben Momo’dan daha dakiğim.', 'Momo benden daha dakik.', 'İkimiz de dakiğiz.'], answer: 1, hint: 'than’dan sonra gelen kişiyle karşılaştırılıyor.', explain: 'Momo, **benden** daha dakik.', objectiveId: 'h1-compare', vocabId: 'v-punctual' },
        },
        {
          id: 'hw-8',
          objectiveId: 'h1-compare',
          complete: { id: 'hw-8-complete', type: 'choice', prompt: 'Piko says: “Dora is ___ than me. She talks to everybody.”', options: ['outgoinger', 'more outgoing', 'most outgoing'], answer: 1, hint: 'Uzun sıfat: more.', explain: '**more outgoing than**.', objectiveId: 'h1-compare', vocabId: 'v-outgoing' },
          order: { id: 'hw-8-order', type: 'order', prompt: 'Sasha writes on the poster. Build her sentence.', tokens: ['generous', 'is', 'more', 'than', 'Leo', 'Piko.'], answer: ['Leo', 'is', 'more', 'generous', 'than', 'Piko.'], hint: 'Kim → is → more sıfat → than → kim.', explain: 'Leo is **more generous than** Piko.', objectiveId: 'h1-compare' },
          meaning: { id: 'hw-8-meaning', type: 'choice', prompt: 'Ms Pearl says: “Good friends support each other.” What does she mean?', options: ['İyi arkadaşlar birbirini destekler.', 'İyi arkadaşlar hep aynı görünür.', 'İyi arkadaşlar yarışır.'], answer: 0, hint: 'support = destek olmak', explain: '**support** = desteklemek.', objectiveId: 'h1-words', vocabId: 'v-support' },
        },
        {
          id: 'hw-9',
          objectiveId: 'h1-words',
          complete: { id: 'hw-9-complete', type: 'choice', prompt: 'Leo never shares. A friend says he is ___. Leo smiles and decides to share.', options: ['generous', 'selfish', 'punctual'], answer: 1, hint: 'Paylaşmayan davranışın adı.', explain: 'Paylaşmamak **selfish** (bencil) davranıştır. Ama davranış değişebilir!', objectiveId: 'h1-words', vocabId: 'v-selfish' },
          order: { id: 'hw-9-order', type: 'order', prompt: 'Dora writes about Sasha. Build her sentence.', tokens: ['easy-going', 'and', 'smart', 'is', 'Sasha'], answer: ['Sasha', 'is', 'smart', 'and', 'easy-going'], hint: 'Kim → is → iki sıfat.', explain: 'Sasha is **smart and easy-going**.', objectiveId: 'h1-personality' },
          meaning: { id: 'hw-9-meaning', type: 'choice', prompt: 'Ms Pearl says: “This poster is attractive.” What does she mean?', options: ['Poster çok çekici.', 'Poster çok ağır.', 'Poster çok eski.'], answer: 0, hint: 'attractive = göze hoş gelen', explain: '**attractive** = çekici.', objectiveId: 'h1-words', vocabId: 'v-attractive' },
        },
      ],
    },
    assessment: {
      quiz: [
        { id: 'as-look', type: 'choice', prompt: 'Momo asks Dora about Leo: “What does he ___ like?”', options: ['is', 'look', 'looks', 'has'], answer: 1, objectiveId: 'h1-looklike' },
        { id: 'as-hasgot', type: 'choice', prompt: 'Sasha says: “Momo ___ got blue eyes.”', options: ['has', 'have', 'is'], answer: 0, objectiveId: 'h1-hasgot', vocabId: 'v-blonde' },
        { id: 'as-curly', type: 'text', prompt: 'Dora’s hair is not straight. It is ___. Type the word.', accept: ['curly'], objectiveId: 'h1-hasgot', vocabId: 'v-curly' },
        { id: 'as-like', type: 'choice', prompt: 'Ms Pearl asks about Piko’s character: “What ___ Piko like?”', options: ['does', 'has', 'is'], answer: 2, objectiveId: 'h1-personality' },
        { id: 'as-honest', type: 'choice', prompt: 'Dora always says the truth. She is ___.', options: ['selfish', 'honest', 'stubborn'], answer: 1, objectiveId: 'h1-personality', vocabId: 'v-honest' },
        { id: 'as-punctual', type: 'text', prompt: 'Momo is never late for class. She is ___. Type the word.', accept: ['punctual'], objectiveId: 'h1-personality', vocabId: 'v-punctual' },
        { id: 'as-er', type: 'choice', prompt: 'Leo is 155 cm. Piko is 148 cm. Leo is ___ than Piko.', options: ['more tall', 'tallest', 'tall', 'taller'], answer: 3, objectiveId: 'h1-compare', vocabId: 'v-tall' },
        { id: 'as-more', type: 'choice', prompt: 'Dora talks to everybody. She is ___ than Sasha.', options: ['more outgoing', 'outgoinger', 'outgoing'], answer: 0, objectiveId: 'h1-compare', vocabId: 'v-outgoing' },
        { id: 'as-order', type: 'order', prompt: 'Sasha writes on the poster. Make her sentence.', tokens: ['curly', 'has', 'Dora', 'hair.', 'got'], answer: ['Dora', 'has', 'got', 'curly', 'hair.'], objectiveId: 'h1-hasgot', vocabId: 'v-curly' },
        { id: 'as-personality', type: 'choice', prompt: 'Ms Pearl writes “personality” on the board. What does it mean?', options: ['kişilik', 'dış görünüş', 'başörtüsü', 'destek'], answer: 0, objectiveId: 'h1-words', vocabId: 'v-personality' },
        { id: 'as-support', type: 'choice', prompt: 'Leo says: “I support my friends.” What does he mean?', options: ['Arkadaşlarımı yarıştırırım.', 'Arkadaşlarıma destek olurum.', 'Arkadaşlarıma benzerim.'], answer: 1, objectiveId: 'h1-words', vocabId: 'v-support' },
        { id: 'as-meaning', type: 'choice', prompt: 'Momo says: “Piko is more generous than Leo.” What does she mean?', options: ['Leo, Piko’dan daha cömert.', 'Piko, Leo’dan daha cömert.', 'İkisi de cömert değil.'], answer: 1, objectiveId: 'h1-compare', vocabId: 'v-generous' },
      ],
      reading: {
        title: 'Two Friends, One Poster',
        paragraphs: [
          'Momo and Dora are best friends, but they are very different. Dora is tall, and she has curly dark hair and brown eyes. Momo is shorter than Dora. She has long straight blonde hair and blue eyes.',
          'What is Dora like? She is outgoing, and she talks to everybody. She is more generous than Piko, and she is always honest. Momo is not as outgoing as Dora, but she is more punctual. She is easy-going, and she is never angry for a long time.',
          'Last week they made a poster for English class. Dora had the big ideas, and Momo wrote the words carefully. They support each other, and the teacher loves the poster. The girls say: “Looks are only the cover. Personality is the story.”',
        ],
        questions: [
          { id: 'rd-tf-dora', type: 'choice', prompt: 'Dora has curly dark hair.', options: tf, answer: 0, objectiveId: 'h1-hasgot', vocabId: 'v-curly' },
          { id: 'rd-tf-momo', type: 'choice', prompt: 'Momo is taller than Dora.', options: tf, answer: 1, objectiveId: 'h1-compare', vocabId: 'v-tall' },
          { id: 'rd-tf-outgoing', type: 'choice', prompt: 'Dora is outgoing.', options: tf, answer: 0, objectiveId: 'h1-personality', vocabId: 'v-outgoing' },
          { id: 'rd-tf-punctual', type: 'choice', prompt: 'Dora is more punctual than Momo.', options: tf, answer: 1, objectiveId: 'h1-compare', vocabId: 'v-punctual' },
          { id: 'rd-tf-support', type: 'choice', prompt: 'The two girls support each other.', options: tf, answer: 0, objectiveId: 'h1-words', vocabId: 'v-support' },
          { id: 'rd-fill-blonde', type: 'choice', prompt: 'Momo has long straight ___ hair.', options: ['curly', 'blonde', 'tall', 'honest'], answer: 1, objectiveId: 'h1-hasgot', vocabId: 'v-blonde' },
          { id: 'rd-fill-easy', type: 'choice', prompt: 'Momo is never angry for long. She is ___.', options: ['selfish', 'stubborn', 'easy-going', 'attractive'], answer: 2, objectiveId: 'h1-personality', vocabId: 'v-easygoing' },
          { id: 'rd-fill-story', type: 'choice', prompt: 'Personality is the ___.', options: ['cover', 'story', 'poster', 'scarf'], answer: 1, objectiveId: 'h1-personality', vocabId: 'v-personality' },
        ],
      },
    },
    play: {
      sections: {
        review: {
          template: 'time-escape',
          slots: {
            pool: [
              'v-appearance', 'v-personality', 'v-tall', 'v-slim', 'v-blonde', 'v-straight', 'v-curly', 'v-cute',
              'v-smart', 'v-kind', 'v-honest', 'v-outgoing',
              'rv-be', 'rv-havegot', 'rv-hasgot', 'rv-simple',
            ],
            seconds: { bank: 10, perCorrect: 3, cap: 10 },
            chase: { chaser: 'honey-slime', escapee: 'sasha' },
            easyDefault: false,
          },
        },
        vocabulary: {
          template: 'scroll-story',
          slots: {
            mode: 'vocab-reveal',
            steps: [
              { id: 'vs-appearance', line: { speaker: 'sasha', en: 'Appearance is hair, eyes and height.', tr: 'Appearance saç, göz ve boydur.' }, emphasis: ['Appearance'] },
              { id: 'vs-personality', line: { speaker: 'leo', en: 'Personality is inside: kind, honest, generous.', tr: 'Personality içimizdedir: kibar, dürüst, cömert.' }, emphasis: ['Personality', 'honest'] },
              {
                id: 'vs-hair',
                line: { speaker: 'dora', en: 'I have curly hair. Momo has straight blonde hair.', tr: 'Benim saçım kıvırcık. Momo’nun saçı düz ve sarı.' },
                emphasis: ['curly', 'straight'],
                joke: { tr: 'Kıvırcık saç yağmurda daha da kıvrılır. Düz saç ise “ben yine düzüm” der.' },
              },
              { id: 'vs-headscarf', line: { speaker: 'sasha', en: 'My new headscarf is beautiful.', tr: 'Yeni başörtüm çok güzel.' }, emphasis: ['headscarf', 'beautiful'] },
              { id: 'vs-cute', line: { speaker: 'momo', en: 'My cat is cute. The kitten is plump.', tr: 'Kedim sevimli. Yavru kedi tombul.' }, emphasis: ['cute', 'plump'] },
              { id: 'vs-smart', line: { speaker: 'piko', en: 'Sasha is smart. Dora is outgoing.', tr: 'Sasha zeki. Dora girişken.' }, emphasis: ['smart', 'outgoing'] },
              { id: 'vs-punctual', line: { speaker: 'momo', en: 'I am punctual and easy-going.', tr: 'Ben dakiğim ve rahatım.' }, emphasis: ['punctual', 'easy-going'] },
              { id: 'vs-support', line: { speaker: 'leo', en: 'Friends support each other. They are not selfish.', tr: 'Arkadaşlar birbirini destekler. Bencil değildir.' }, emphasis: ['support', 'selfish'] },
            ],
            vocabRefs: [
              'v-appearance', 'v-personality', 'v-tall', 'v-slim', 'v-plump', 'v-blonde', 'v-straight', 'v-curly',
              'v-headscarf', 'v-attractive', 'v-beautiful', 'v-handsome', 'v-cute', 'v-smart', 'v-kind', 'v-easygoing',
              'v-generous', 'v-honest', 'v-outgoing', 'v-punctual', 'v-selfish', 'v-stubborn', 'v-support',
            ],
          },
        },
        vocab_quiz: {
          template: 'stamp-quiz',
          slots: { questions: ['v-personality', 'v-curly', 'v-generous', 'v-honest', 'v-punctual', 'v-support'], showStreak: true, shield: true, hintBudget: 2 },
        },
        story: {
          template: 'scroll-story',
          slots: {
            mode: 'story',
            steps: [
              { id: 'ps-task', line: { speaker: 'narrator', en: 'Ms Pearl says: “What does she look like? What is she like?”', tr: 'Ms Pearl: “Nasıl görünüyor? Nasıl biri?”' }, emphasis: ['look like'] },
              { id: 'ps-dora', line: { speaker: 'sasha', en: 'Dora is tall. She has curly dark hair.', tr: 'Dora uzun boylu. Kıvırcık koyu saçı var.' }, gate: 'st-q-look' },
              { id: 'ps-momo', line: { speaker: 'sasha', en: 'You have long blonde hair. You are kind.', tr: 'Uzun sarı saçların var. Kibarsın.' }, gate: 'st-q-order' },
              { id: 'ps-compare', line: { speaker: 'leo', en: 'Dora is taller than Momo.', tr: 'Dora, Momo’dan daha uzun.' }, gate: 'st-q-taller' },
              { id: 'ps-gift', line: { speaker: 'sasha', en: 'Look! A new headscarf. It is beautiful!', tr: 'Bak! Yeni bir başörtüsü. Çok güzel!' }, gate: 'st-q-gift' },
              { id: 'ps-end', line: { speaker: 'narrator', en: 'Ms Pearl says: “Personality is the story.”', tr: 'Ms Pearl: “Kişilik hikâyenin kendisi.”' }, emphasis: ['Personality'] },
            ],
            choice: {
              prompt: 'Who is the best partner for the group project?',
              options: [
                { text: 'Dora: she is honest and outgoing.', feedback: 'Güzel seçim! Dürüst ve girişken biri ekibi güçlendirir.' },
                { text: 'Momo: she is punctual and easy-going.', feedback: 'Güzel seçim! Dakik ve rahat biri grupta huzur getirir.' },
              ],
            },
          },
        },
        explanation: {
          template: 'tap-guide',
          slots: {
            guides: [
              {
                id: 'g-look',
                target: 'card-look-like',
                hint: { fine: 'Görünüşü sormak için What does she look like? Cevapta is tall / has got curly hair.', big: 'What does Dora look like? She is tall. She has got curly hair.' },
                stepRef: 'ex-look',
              },
              {
                id: 'g-personality',
                target: 'card-what-like',
                hint: { fine: 'Kişiliği sormak için What is he like? Burada look yok; be var.', big: 'What is Leo like? He is generous and kind.' },
                joke: { tr: '“What is he like?” kişiliği sorar. “What does he like?” ise “Neyi sever?” demektir: pizza gibi!' },
                stepRef: 'ex-like',
              },
              {
                id: 'g-compare',
                target: 'word-taller',
                hint: { fine: 'Kısa sıfata -er, uzun sıfata more koy; sonra than.', big: 'Dora is taller than Momo. Dora is more outgoing than Sasha.' },
                stepRef: 'ex-more',
              },
            ],
            goNoGo: {
              rule: { tr: 'Kişilik kelimesi (içimizdeki özellik) görürsen dokun. Saç, göz ya da boy görürsen dokunma!', tapIf: 'personality' },
              warmup: [
                { id: 'w-honest', text: 'honest', tap: true, why: 'honest bir kişilik özelliği' },
                { id: 'w-curly', text: 'curly hair', tap: false, why: 'curly hair dış görünüş' },
                { id: 'w-generous', text: 'generous', tap: true, why: 'generous kişilik' },
                { id: 'w-tall', text: 'tall', tap: false, why: 'tall boyu anlatır' },
              ],
              round: [
                { id: 'r-outgoing', text: 'outgoing', tap: true, why: 'outgoing kişilik' },
                { id: 'r-blonde', text: 'blonde', tap: false, why: 'blonde saç rengi' },
                { id: 'r-punctual', text: 'punctual', tap: true, why: 'punctual kişilik' },
                { id: 'r-brown-eyes', text: 'brown eyes', tap: false, why: 'göz rengi görünüştür' },
                { id: 'r-easy', text: 'easy-going', tap: true, why: 'easy-going kişilik' },
                { id: 'r-straight', text: 'straight hair', tap: false, why: 'saç biçimi görünüştür' },
                { id: 'r-kind', text: 'kind', tap: true, why: 'kind kişilik' },
                { id: 'r-slim', text: 'slim', tap: false, why: 'slim boy-yapı betimlemesi' },
                { id: 'r-stubborn', text: 'stubborn', tap: true, why: 'stubborn kişilik (davranış)' },
                { id: 'r-headscarf', text: 'headscarf', tap: false, why: 'headscarf bir giysi, kişilik değil' },
              ],
              onWrongTap: { anim: 'candy-pop', line: 'Pop! Bu sefer kişilik kelimesi bekliyordum.' },
            },
          },
        },
        homework: {
          template: 'fill-workshop',
          slots: {
            items: [
              { ref: 'hw-1-complete', sceneObject: 'name-card', onComplete: { anim: 'sentence-glow', sfx: 'kutlama-kucuk' } },
              { ref: 'hw-2-complete', sceneObject: 'school-desk', onComplete: { anim: 'object-wiggle' } },
              { ref: 'hw-5-complete', sceneObject: 'whiteboard', onComplete: { anim: 'sentence-glow' } },
              { ref: 'hw-6-complete', sceneObject: 'school-bell', onComplete: { anim: 'sentence-glow', sfx: 'kutlama-kucuk' } },
              { ref: 'hw-7-complete', sceneObject: 'wall-calendar' },
              { ref: 'hw-8-order' },
            ],
            hint: { fine: 'Görünüş mü, kişilik mi? Önce soruya bak: look like mı, is like mı. Sonra karşılaştırma için -er ya da more seç.' },
          },
        },
        assessment: {
          template: 'stamp-quiz',
          slots: {
            questions: [
              'as-look', 'as-hasgot', 'as-curly', 'as-like', 'as-honest', 'as-punctual',
              'as-er', 'as-more', 'as-order', 'as-personality', 'as-support', 'as-meaning',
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
            activity: 'character',
            frame: 'My friend is ___ and ___. She has ___ hair.',
            chips: [
              { id: 'c-tall', en: 'tall', tr: 'uzun boylu', kind: 'adj' },
              { id: 'c-curly', en: 'curly', tr: 'kıvırcık', kind: 'adj' },
              { id: 'c-straight', en: 'straight', tr: 'düz', kind: 'adj' },
              { id: 'c-blonde', en: 'blonde', tr: 'sarı', kind: 'adj' },
              { id: 'c-generous', en: 'generous', tr: 'cömert', kind: 'adj' },
              { id: 'c-honest', en: 'honest', tr: 'dürüst', kind: 'adj' },
              { id: 'c-outgoing', en: 'outgoing', tr: 'girişken', kind: 'adj' },
              { id: 'c-easygoing', en: 'easy-going', tr: 'rahat', kind: 'adj' },
            ],
            collection: { title: 'Arkadaş Posterlerim' },
          },
        },
      ],
    },
  },
  teacherGuide: {
    objective:
      'Dış görünüş ve kişiliği sorma / anlatma (What does she look like? / What is he like?); be + sıfat ve has got ile boy, saç, göz anlatımı; iki kişiyi karşılaştırma (-er than, more … than). Ünitenin 20 kitap kelimesi ve 3 ek kelime. Ders mesajı: kişilik görünüşten önemlidir.',
    vocabulary: [
      'appearance', 'personality', 'tall', 'slim', 'plump', 'blonde', 'straight', 'curly', 'headscarf', 'attractive', 'beautiful', 'handsome',
      'cute', 'smart', 'kind', 'easy-going', 'generous', 'honest', 'outgoing', 'punctual', 'selfish', 'stubborn', 'support',
    ],
    grammar: [
      'What does she / he look like? — She is tall. She has got curly hair.',
      'What is she / he like? — She is honest. (look yok!)',
      'have got / has got: I / you / we / they have got; he / she / it has got',
      'Comparatives: tall → taller than, funny → funnier than, outgoing → more outgoing than',
    ],
    expectedDifficulties: [
      '“What does he look like?” ile “What is he like?” sorusunu karıştırmak; Türkçede ikisi de “nasıl biri?” gibi duyulur.',
      'Sıfattan önce has got kullanmak: “She has got tall.” (be gerekli).',
      'He / she ile have got demek; has got’u hatırlamak.',
      'Uzun sıfatlara -er eklemek: “outgoinger”, ya da kısa sıfata more koymak: “more tall”.',
      'Karşılaştırmada than yerine “from” ya da “that” demek (Türkçe “-den daha” kalıbı).',
      'Sıfat sırası: “hair curly” yerine “curly hair” (Türkçedeki sıraya benzer, ama be + sıfat ile karışır).',
    ],
    commonErrors: [
      { error: 'What he looks like?', correction: 'What does he look like? Soruda does gelir, look çekimsiz kalır.' },
      { error: 'What does he like? (kişiliği sormak için)', correction: 'What is he like? Kişilik için be; “What does he like?” ise “Neyi sever?” demektir.' },
      { error: 'She has got tall.', correction: 'She is tall. Boy için be + sıfat.' },
      { error: 'Dora have got curly hair.', correction: 'Dora has got curly hair. She ile has got.' },
      { error: 'Dora is more tall than Momo.', correction: 'Dora is taller than Momo. Kısa sıfata -er.' },
      { error: 'Dora is outgoinger than Sasha.', correction: 'Dora is more outgoing than Sasha. Uzun sıfata more.' },
    ],
    questionsToAsk: [
      'What does your favourite character look like? (Lugu karakterlerinden biri)',
      'What is your best friend like? (gerçek ya da hayali cevap verebilirsin)',
      'Who is taller: Dora or Momo?',
      'Is looks or personality more important? Why?',
    ],
    speakingPrompts: [
      'Görünüş: “She is tall. She has got curly hair and brown eyes.”',
      'Kişilik: “He is generous and kind.”',
      'Karşılaştırma: “Dora is taller than Momo. Momo is more punctual.”',
      'Bir Lugu karakteri: “Piko is stubborn, but he is funny.”',
      'Mesaj: “Good friends support each other.”',
    ],
    rolePlay: {
      situation: 'Sınıf posteri: Ms Pearl öğrencilerden bir arkadaşını (gerçek ya da hayali) anlatan bir poster hazırlamasını istiyor. Öğrenci Sasha’ya ve Dora’ya sorular soruyor.',
      roles: ['Ms Pearl (öğretmen, görevi verir)', 'Öğrenci (sen ya da hayali bir öğrenci)', 'Sasha (poster hazırlar)', 'Dora (arkadaşını anlatır)'],
      steps: [
        'Ms Pearl sorar: “Who is your friend? What does she look like?” Öğrenci gerçek ya da hayali bir arkadaşı anlatır.',
        'Sasha sorar: “What is she like?” Öğrenci iki kişilik sıfatıyla cevap verir: “She is kind and honest.”',
        'Dora iki arkadaşı karşılaştırır: “Momo is taller than me. I am more outgoing.” Öğrenci kendi karşılaştırmasını ekler.',
        'Roller değişir; öğrenci poster başlığını söyler: “Looks are the cover. Personality is the story.”',
      ],
    },
    listening: {
      script:
        'Momo and Dora are friends, but they are different. Dora is tall. She has curly dark hair and brown eyes. Momo is shorter than Dora. She has long straight blonde hair. What is Dora like? She is outgoing and honest. She talks to everybody. What is Momo like? She is more punctual than Dora, and she is easy-going. Last week they made a poster. Dora had the ideas, and Momo wrote the words. They support each other. The teacher says: “Looks are only the cover. Personality is the story.”',
      questions: [
        'What does Dora look like? (She is tall and has curly dark hair and brown eyes.)',
        'Who is shorter, Dora or Momo? (Momo.)',
        'Who is more punctual? (Momo.)',
        'Is Dora honest? (Yes, she is.)',
        'What is the story? (Personality.)',
      ],
    },
    reinforcement: [
      'Look like / is like kartları: öğretmen bir sıfat söyler (curly, honest, tall, generous); öğrenci hangi soruya cevap olduğunu seçer.',
      'Karşılaştırma merdiveni: iki Lugu karakterini karşılaştır; kısa sıfatla -er, uzun sıfatla more kullan.',
      'Has got / is: öğrenci bir arkadaşını önce is, sonra has got ile iki cümleyle anlatır.',
    ],
    suggestedActivities: [
      'Kim bu? oyunu: öğretmen bir Lugu karakterini görünüş ve kişilik ipuçlarıyla anlatır, öğrenci tahmin eder.',
      'Arkadaş posteri: gerçek ya da hayali bir arkadaşı çiz, altına iki görünüş ve iki kişilik cümlesi yaz.',
      'Karşılaştırma ipuçları: öğrenci iki karakteri üç farklı yönden karşılaştırır (boy, kişilik, hobi).',
    ],
  },
  speakingPlan: {
    warmUp: {
      minutes: 5,
      activities: [
        'Isınma sorusu: “Who is your favourite: Piko, Sasha, Momo, Dora or Leo?” (“She is funny.”)',
        'Isınma sorusu: “Do you like drawing? Do you like posters?” (gerçek ya da hayali cevap)',
        'Tek cümleyle: “I have got … hair.” (gerçek ya da hayali cevap verebilirsin)',
      ],
    },
    vocabulary: {
      minutes: 10,
      activities: [
        'Görünüş kartları: tall, slim, curly, straight, blonde, headscarf. Öğretmen bir Lugu karakterini gösterir, öğrenci “She has got …” ya da “She is …” der.',
        'Kişilik kartları: honest, generous, punctual, outgoing, easy-going, stubborn, selfish, kind, smart. Öğrenci her biri için küçük bir örnek davranış söyler.',
        'Not: kelimeler yalnız tarafsız betimleme için; kimsenin görünüşünü yargılamayız.',
      ],
    },
    grammar: {
      minutes: 10,
      activities: [
        'Tur 1: öğretmen cevabı verir (“She is tall.”), öğrenci soruyu kurar (“What does she look like?”).',
        'Tur 2: kişilik: öğretmen “honest” der, öğrenci “What is she like? She is honest.” diye cevaplar.',
        'Tur 3: karşılaştırma: iki Lugu karakteri; “taller than” ve “more outgoing than”.',
        'Hatırlatma (1 dk): has got / have got ve look like / is like farkı.',
      ],
    },
    rolePlay: {
      minutes: 10,
      activities: [
        'Poster rol oyunu: Ms Pearl görevi verir, öğrenci Sasha ve Dora’ya arkadaşını anlatır; sonra roller değişir.',
        'Beklenen cümleler: “What does she look like? — She is tall. She has got curly hair.” “What is she like? — She is honest.”',
        'Öğretmen notu: Hata olursa sonunda topluca düzelt; rol oyununu bölme.',
      ],
    },
    listening: {
      minutes: 8,
      script:
        'Momo and Dora are friends, but they are different. Dora is tall. She has curly dark hair and brown eyes. Momo is shorter than Dora. She has long straight blonde hair. What is Dora like? She is outgoing and honest. She talks to everybody. What is Momo like? She is more punctual than Dora, and she is easy-going. Last week they made a poster. Dora had the ideas, and Momo wrote the words. They support each other. The teacher says: “Looks are only the cover. Personality is the story.”',
      activities: [
        'Metni iki kez oku; ilkinde sadece dinlesin.',
        'Sorular: What does Dora look like? Who is more punctual? What is Dora like?',
        'Öğrenci Dora ya da Momo’yu seçip bir görünüş ve bir kişilik cümlesiyle anlatır.',
      ],
    },
    weaknessReinforcement: {
      minutes: 8,
      activities: [
        'Öğrencinin en sık yaptığı hatayı (look like / is like, has got / have got, taller / more tall) üç kısa cümleyle tekrar ettir.',
        'Kanıt yoksa dersin beklenen zorlukları: look like ve is like ayrımı, has got, -er ve more.',
        '“Görünüş mü, kişilik mi?” sözlü turu: öğretmen kelime söyler, öğrenci “appearance” ya da “personality” der. Yanlışta nazikçe “Yaklaştın!” de, sonra doğrusunu birlikte kur.',
      ],
    },
    freeSpeaking: {
      minutes: 8,
      activities: [
        'Konu 1: Bir arkadaşın (gerçek ya da hayali): görünüşü ve kişiliği.',
        'Konu 2: İki Lugu karakterini karşılaştır: “Dora is taller. Leo is more generous.”',
        'Konu 3: İyi bir arkadaşın üç özelliği: “A good friend is honest, kind and generous.”',
        'Konu 4: Görünüş mü, kişilik mi daha önemli? Neden? (kısa ve nazik cevap)',
        'Öğretmen kuralı: isim, soyisim, adres, okul adı, telefon sorma; cevap gerçek hayattan olmak zorunda değil, hayal edilebilir. Kimsenin görünüşüyle ilgili olumsuz yorum yapılmaz, kilo konuşulmaz.',
      ],
    },
    closingTask: {
      task:
        'Hafta ödevi: Kitaptaki “appearance and personality” konusuna bağlı olarak bir arkadaşını (gerçek ya da hayali) anlatan kısa bir poster yaz ya da sesli kaydet: iki görünüş cümlesi (is / has got), iki kişilik sıfatı ve iki kişiyi karşılaştıran bir cümle (taller than / more … than).',
    },
  },
}
export default lesson
