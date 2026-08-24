export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  category: string;
  explanation: string;
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Tuanna'nın güne başlarken asla hayır diyemeyeceği favori içeceği hangisidir?",
    options: [
      "Buzlu Americano / Filtre Kahve ☕",
      "Taze Sıkılmış Portakal Suyu 🍊",
      "Demleme İnce Belli Çay 🍵",
      "Meyveli Smoothie / Enerji İçeceği 🥤"
    ],
    correctAnswer: 0,
    category: "Kahve & İçecek",
    explanation: "Tuanna tam bir kahve tutkunudur, güne lezzetli bir kahve olmadan başlayamaz!"
  },
  {
    id: 2,
    question: "Tuanna boş bir hafta sonunu en çok nasıl geçirmeyi sever?",
    options: [
      "Evde film/dizi maratonu & battaniye keyfi 🍿",
      "Doğada yürüyüş ve sahilde kahve turu 🌊",
      "Kalabalık arkadaş grubuyla eğlenceli mekanlar 🎉",
      "Mutfakta yeni tatlı tarifleri denemek 🍳"
    ],
    correctAnswer: 0,
    category: "Hobi & Yaşam",
    explanation: "Sıcak bir içecek, güzel bir dizi ve ev konforu Tuanna'nın ideal hafta sonudur."
  },
  {
    id: 3,
    question: "Tuanna'nın çalma listelerinde en çok karşına çıkacak müzik tarzı nedir?",
    options: [
      "Indie & Alternatif Pop / Rock 🎧",
      "Hareketli Türkçe Pop Hits 🕺",
      "Klasik Müzik & Caz 🎷",
      "Heavy Metal & Hard Rock 🎸"
    ],
    correctAnswer: 0,
    category: "Müzik Zevki",
    explanation: "Tuanna'nın müzik zevki oldukça nostaljik ve indie/alternatif tınılarla doludur."
  },
  {
    id: 4,
    question: "Tuanna için 'hayalimdeki tatil' tanımına en çok uyan rota hangisidir?",
    options: [
      "Ege'de sakin, şirin bir sahil kasabası 🏖️",
      "Avrupa'da buram buram tarih kokan kültür turu 🏛️",
      "Karlar altında romantik dağ evi ❄️",
      "Metropollerde alışveriş ve gece hayatı 🏙️"
    ],
    correctAnswer: 0,
    category: "Seyahat",
    explanation: "Ege'nin huzurlu dalgaları ve mavi ttonları Tuanna için her zaman bir numaradır."
  },
  {
    id: 5,
    question: "Tuanna'nın insanda en tahammül edemediği ve gıcık olduğu huy hangisidir?",
    options: [
      "Samimiyetsizlik ve yalan söylenmesi ❌",
      "Buluşmalara 5 dakika geç kalınması ⏰",
      "Mesajlara geç cevap verilmesi 📱",
      "Yüksek sesle konuşulması 🔊"
    ],
    correctAnswer: 0,
    category: "Karakter",
    explanation: "Tuanna samimiyete ve dürüstlüğe her şeyden daha çok değer verir."
  },
  {
    id: 6,
    question: "Tuanna'ya 'Akşam ne yiyelim?' diye sorsan ilk vereceği cevap ne olur?",
    options: [
      "Nefis bir İtalyan Makarnası veya Pizza 🍝",
      "Sıcak bir Ev Mantısı / Sarma 🥟",
      "Taze Suşi / Asya Mutfağı 🥢",
      "Double Cheeseburger & Patates 🍔"
    ],
    correctAnswer: 0,
    category: "Yemek Zevki",
    explanation: "Tuanna tam bir İtalyan mutfağı sevdalısıdır!"
  },
  {
    id: 7,
    question: "Tuanna'nın biyoritmi daha çok hangisine uygundur?",
    options: [
      "Gece kuşu! (Geceleri daha üretken ve enerjiktir) 🌙",
      "Erkenci kuş! (Sabah 6'da cıvıl cıvıl uyanır) ☀️",
      "Günün her saati uykulu 😴",
      "Tamamen kahve miktarına bağlı! ☕"
    ],
    correctAnswer: 0,
    category: "Günlük Rutin",
    explanation: "Tuanna gecenin sessizliğinde ilham bulan gerçek bir gece kuşudur!"
  },
  {
    id: 8,
    question: "Tuanna'yı bir hediye verecek olsan yüzünü en çok hangisi güldürür?",
    options: [
      "Anlamlı ve el yazısıyla yazılmış içten bir not 💌",
      "Pahalı bir marka çanta / takı 💎",
      "Rastgele bir hediye çeki 💳",
      "Teknoloji aleti / Gadget 📱"
    ],
    correctAnswer: 0,
    category: "Sevgi Dili",
    explanation: "İçtenlikle düşünülmüş manevi detaylar Tuanna'yı her zaman daha çok duygulandırır."
  },
  {
    id: 9,
    question: "Tuanna bir süper güce sahip olsa kesinlikle hangisini seçerdi?",
    options: [
      "Işınlanma (İstediği an istediği yerde olmak) 🛸",
      "Zamanı durdurma ⏳",
      "Zihin okuma 🧠",
      "Görünmezlik 👻"
    ],
    correctAnswer: 0,
    category: "Hayal Gücü",
    explanation: "Yol çekmeden veya anında sevdiklerinin yanına ya da deniz kenarına ışınlanmak!"
  },
  {
    id: 10,
    question: "Tuanna'yı tek bir kelimeyle tanımlayacak olsan hangisi en doğru olur?",
    options: [
      "Neşeli & Güvenilir ✨",
      "Hırslı & Kuralcı 🎯",
      "Sakin & Gizemli 🧘",
      "Maceracı & Çılgın 🚀"
    ],
    correctAnswer: 0,
    category: "Genel",
    explanation: "Tuanna enerjisiyle ortama neşe katan ve her an sırtını yaslayabileceğin mükemmel bir dosttur!"
  }
];
