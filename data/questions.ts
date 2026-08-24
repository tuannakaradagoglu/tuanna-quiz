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
    question: "Hangisi Tuanna'nın bebeklikten beri arkadaşıdır?",
    options: ["Şule", "Miray", "Şevval", "Elif"],
    correctAnswer: 2, // c -> Şevval
    category: "Çocukluk & Dostluk",
    explanation: "Şevval, Tuanna'nın çocukluğundan ve bebeklik yıllarından beri en yakın dostudur!"
  },
  {
    id: 2,
    question: "Hangisi Tuanna'nın tercih listesinde yer almadı?",
    options: ["Hukuk Fakültesi", "Diş Hekimliği Fakültesi", "Tıp Fakültesi", "Eczacılık Fakültesi"],
    correctAnswer: 3, // d -> Eczacılık Fakültesi
    category: "Eğitim & Kariyer",
    explanation: "Tuanna'nın tercih listesinde Eczacılık Fakültesi kesinlikle yer almamıştır."
  },
  {
    id: 3,
    question: "Hangisi Tuanna'nın en sevdiği sanatçıdır?",
    options: ["Engin Nurşani", "Sertab Erener", "Sezen Aksu", "Azer Bülbül"],
    correctAnswer: 2, // c -> Sezen Aksu
    category: "Müzik Zevki",
    explanation: "Sezen Aksu, Tuanna'nın müzik dünyasındaki bir numaralı sanatçısıdır!"
  },
  {
    id: 4,
    question: "Hangisi Tuanna'nın en sevdiği şarkıdır?",
    options: [
      "Keskin Bıçak - İbrahim Tatlıses",
      "İki Gözüm - Sezen Aksu",
      "Beni Hatırla - Nazan Öncel",
      "Yalnızca Sitem - Sezen Aksu"
    ],
    correctAnswer: 0, // a -> Keskin Bıçak - İbrahim Tatlıses
    category: "Favori Şarkı",
    explanation: "İbrahim Tatlıses yorumuyla 'Keskin Bıçak', Tuanna'nın kalbinde yeri ayrı olan en sevdiği şarkıdır."
  },
  {
    id: 5,
    question: "Hangisi Tuanna'nın 'en nefret ettiği şeyler' listesinde yer almaz?",
    options: [
      "Önemli şeyleri Snap'ten öğrenmek",
      "Yenilen bokun yendikten sonra anlatılması",
      "Cennet Melike",
      "Sarışınlar"
    ],
    correctAnswer: 3, // d -> Sarışınlar
    category: "Kişisel Kırmızı Çizgiler",
    explanation: "Sarışınlar Tuanna'nın nefret listesinde yer almaz!"
  },
  {
    id: 6,
    question: "Hangisi Tuanna'nın nişanlanan kuzeninin adıdır?",
    options: ["Erkam", "Miraç", "Furkan", "Hamza"],
    correctAnswer: 0, // a -> Erkam
    category: "Aile & Akraba",
    explanation: "Erkam, Tuanna'nın yakın zamanda nişanlanan kuzenidir."
  },
  {
    id: 7,
    question: "Hangisi Tuanna'nın üni grubunda küstüğü kişinin adıdır?",
    options: ["Zeynep", "Dilara", "Ecem", "Melike"],
    correctAnswer: 1, // b -> Dilara
    category: "Üniversite Yılları",
    explanation: "Dilara, Tuanna'nın üniversite grubunda küstüğü kişidir."
  },
  {
    id: 8,
    question: "Hangisi Tuanna'nın teyzelerinden biri değildir?",
    options: ["Suna", "Tuba", "Sevda", "Saliha"],
    correctAnswer: 3, // d -> Saliha
    category: "Aile Ağacı",
    explanation: "Saliha adında bir teyzesi yoktur! Suna, Tuba ve Sevda teyzeleridir."
  },
  {
    id: 9,
    question: "Hangisi Tuanna'nın dedesinin adıdır?",
    options: ["Cemil", "İsmail", "Ahmet", "Yusuf"],
    correctAnswer: 1, // b -> İsmail
    category: "Aile",
    explanation: "Tuanna'nın dedesinin adı İsmail'dir."
  },
  {
    id: 10,
    question: "Hangisi Tuanna'nın en sevdiği yemeğin adıdır?",
    options: ["Yaprak Sarma", "Et İskender", "Pizza", "Noodle"],
    correctAnswer: 2, // c -> Pizza
    category: "Yemek Zevki",
    explanation: "Pizza, Tuanna'nın lezzet dünyasında bir numaradır!"
  },
  {
    id: 11,
    question: "Hangisi Tuanna'nın kuzenlerinden birinin adı değildir?",
    options: ["Duru Erva", "Sarp Arın", "İsmail Aras", "Elif Su"],
    correctAnswer: 3, // d -> Elif Su
    category: "Kuzenler",
    explanation: "Elif Su, Tuanna'nın kuzenleri arasında yer almaz."
  },
  {
    id: 12,
    question: "Hangisi Tuanna'nın en sevdiği kitabın adıdır?",
    options: ["Çalıkuşu", "Kürk Mantolu Madonna", "Maça Kızı", "Üzüm Buğusu"],
    correctAnswer: 3, // d -> Üzüm Buğusu
    category: "Kitap Kurdu",
    explanation: "'Üzüm Buğusu', Tuanna'nın tekrar tekrar okuyabileceği en favori kitabıdır."
  },
  {
    id: 13,
    question: "Hangisi Tuanna'nın barolar birliği başkanı arkadaşıdır?",
    options: ["Şule", "Elif Beyza", "Şeyma", "Zeynep Betül"],
    correctAnswer: 2, // c -> Şeyma
    category: "Dost Grubu",
    explanation: "Şeyma, barolar birliği başkanı arkadaşıdır!"
  },
  {
    id: 14,
    question: "Hangisi Tuanna'nın 'mehruk' lakaplı liseden tanıştığı arkadaşıdır?",
    options: ["Elif Beyza", "Aslı", "Şeyma", "Şevval"],
    correctAnswer: 0, // a -> Elif Beyza
    category: "Lise Yılları",
    explanation: "Elif Beyza, Tuanna'nın liseden tanıdığı 'mehruk' lakaplı dostudur."
  },
  {
    id: 15,
    question: "Kaktüslü defterdeki rappo kimdir?",
    options: ["Afife", "Aslı", "Elif Beyza", "Hatice Kübra"],
    correctAnswer: 1, // b -> Aslı
    category: "Eski Anılar",
    explanation: "Kaktüslü defterin meşhur 'rappo'su Aslı'dır!"
  },
  {
    id: 16,
    question: "Hangisi Tuanna'nın bilgisayarının markasıdır?",
    options: ["MSI", "Monster", "Casper", "HP"],
    correctAnswer: 1, // b -> Monster
    category: "Teknoloji",
    explanation: "Tuanna'nın kullandığı bilgisayarın markası Monster'dır."
  },
  {
    id: 17,
    question: "Hangisi Tuanna'nın en sevdiği futbol oyuncusudur?",
    options: ["Osimhen", "Uğurcan Çakır", "Barış Alper Yılmaz", "Mauro Icardi"],
    correctAnswer: 2, // c -> Barış Alper Yılmaz
    category: "Spor & Futbol",
    explanation: "Barış Alper Yılmaz, Tuanna'nın en sevdiği futbolcudur!"
  },
  {
    id: 18,
    question: "Hangisi Tuanna'nın en sevdiği araç markasıdır?",
    options: ["Porsche", "Audi", "BMW", "Maserati"],
    correctAnswer: 3, // d -> Maserati
    category: "Otomobil Hayali",
    explanation: "Maserati, Tuanna'nın hayallerini süsleyen araç markasıdır."
  },
  {
    id: 19,
    question: "Hangisi Tuanna'nın seyahat hayali kurduğu bir yer değildir?",
    options: ["Edinburgh", "Tokyo", "Zürih", "Strasbourg"],
    correctAnswer: 3, // d -> Strasbourg
    category: "Gezgin Rotalar",
    explanation: "Strasbourg Tuanna'nın seyahat hayalleri listesinde yer almaz! (Edinburgh, Tokyo ve Zürih listededir)."
  },
  {
    id: 20,
    question: "Hangisi Tuanna'nın her yaz bıkmadan izlediği favori dizisidir?",
    options: ["Taşacak Bu Deniz", "Hercai", "Sen Anlat Karadeniz", "Kurtlar Vadisi"],
    correctAnswer: 3, // d -> Kurtlar Vadisi
    category: "Favori Dizi",
    explanation: "Kurtlar Vadisi, Tuanna'nın her yaz bıkmadan izlediği efsane dizisidir!"
  }
];
