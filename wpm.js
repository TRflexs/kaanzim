// script.js — VISIBLE_WORDS ile kaç kelime gösterileceğini kesin olarak ayarlıyoruz
const VISIBLE_WORDS = 20;
const wordContainer = document.getElementById("word-container");
const input = document.getElementById("input");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");

let time = 60;
let score = 0;
let currentWords = [];

// Kelime havuzunu buraya koy (senin 600+ kelime listeni kullan)
const words = [
  "çok","diğer","ad","girmek","çalışmak","ne","bilgi","ile","değil","bunu","önce","sen","taraf",
  "yapmak","söz","kalmak","iyi","gece","dış","ise","kullanılmak","yani","açmak","olmak","yazı",
  "başlamak","yavaş","ileri","geri","bilgisayar","internet","yazılım","donanım","ekran","klavye",
  "fare","masaüstü","dizüstü","telefon","tablet","uygulama","site","program","kod","html","css",
  "javascript","java","python","veri","bellek","işlemci","grafik","oyun","hız","test","doğru",
  "yanlış","renk","çizgi","beyaz","siyah","kırmızı","mavi","yeşil","sarı","turuncu","mor",
  "pembe","kahverengi","gri","açık","koyu","güzel","farklı","özgün","modern","tasarım",
  "çalışma","örnek","ders","öğrenmek","yeni","eski","küçük","büyük","orta","yüksek","alçak",
  "kısa","uzun","hemen","sonra","önemli","önemsiz","güçlü","zayıf","kolay","zor","hızlı","yavaş",
  "güvenli","tehlikeli","ışık","karanlık","temiz","kirli","doğa","şehir","ev","okul","iş","yol",
  "araç","araba","otobüs","uçak","tren","gemi","deniz","göl","nehir","orman","dağ","çöl",
  "hava","yağmur","kar","güneş","rüzgar","fırtına","bulut","ay","yıldız","gezegen","dünya",
  "uzay","galaksi","zaman","tarih","gelecek","geçmiş","şimdi","dakika","saniye","hafta","ay",
  "yıl","mevsim","ilkbahar","yaz","sonbahar","kış","insan","hayvan","bitki","ağaç","çiçek",
  "meyve","sebze","yiyecek","içecek","ekmek","su","çay","kahve","süt","peynir","yumurta","et",
  "balık","tavuk","pilav","makarna","tatlı","şeker","tuz","biber","yağ","zeytin","bal","limon",
  "elma","armut","muz","çilek","kiraz","üzüm","kavun","karpuz","portakal","mandalina","kayısı",
  "şeftali","erik","nar","incir","avokado","mango","ananas","hindistan","ceviz","fındık","fıstık",
  "badem","kabak","patlıcan","domates","salatalık","soğan","sarımsak","marul","lahana","pırasa",
  "kereviz","maydanoz","dereotu","nane","fesleğen","ıspanak","pazı","brokoli","karnabahar",
  "bezelye","fasulye","mercimek","nohut","barbunya","mısır","patates","park","bahçe","spor",
  "oyun","müzik","resim","sinema","kitap","dergi","gazete","televizyon","radyo","kamera","fotoğraf"
  // ... (600+ kelimeyi buraya ekle)
];

function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function initWords() {
  currentWords = [];
  for (let i = 0; i < VISIBLE_WORDS; i++) currentWords.push(getRandomWord());
  renderWords();
  console.log('Başlangıçta gösterilen kelime sayısı:', currentWords.length);
}

function renderWords() {
  wordContainer.innerHTML = currentWords
    .map((w, idx) => `<span class="${idx === 0 ? 'active' : ''}">${w}</span>`)
    .join(' ');
}

function startTimer() {
  timerDisplay.textContent = `Süre: ${time}`;
  const timer = setInterval(() => {
    time--;
    timerDisplay.textContent = `Süre: ${time}`;
    if (time <= 0) {
      clearInterval(timer);
      input.disabled = true;
      wordContainer.innerHTML = `<h2>Oyun Bitti! Puanın: ${score}</h2>`;
    }
  }, 1000);
}

input.addEventListener('input', () => {
  const typed = input.value.trim();
  const current = currentWords[0];

  if (typed === current) {
    // doğru -> soldaki kelimeyi çıkar, sona yeni kelime ekle
    currentWords.shift();
    currentWords.push(getRandomWord());
    score++;
    scoreDisplay.textContent = `Puan: ${score}`;
    input.value = '';
    renderWords();
  } else {
    // kısmi kontrol
    const span = wordContainer.querySelector('span');
    if (!current.startsWith(typed) && typed.length > 0) {
      span.classList.add('incorrect');
    } else {
      span.classList.remove('incorrect');
    }
  }
});

// başlat
initWords();
startTimer();
