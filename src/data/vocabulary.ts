export interface Word {
  word: string;
  ipa: string;
  meaning_vi: string;
  audio_url: string;
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  color: string;
  words: Word[];
}

const getAudioUrl = (word: string) => `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(word)}&tl=en-GB&client=tw-ob`;

export const topics: Topic[] = [
  {
    id: "animals",
    name: "Animals",
    icon: "🐶",
    color: "bg-orange-400",
    words: [
      { word: "elephant", ipa: "/ˈel.ɪ.fənt/", meaning_vi: "con voi", audio_url: getAudioUrl("elephant") },
      { word: "giraffe", ipa: "/dʒɪˈrɑːf/", meaning_vi: "con hươu cao cổ", audio_url: getAudioUrl("giraffe") },
      { word: "kangaroo", ipa: "/ˌkæŋ.ɡərˈuː/", meaning_vi: "con chuột túi", audio_url: getAudioUrl("kangaroo") },
      { word: "penguin", ipa: "/ˈpeŋ.ɡwɪn/", meaning_vi: "chim cánh cụt", audio_url: getAudioUrl("penguin") },
      { word: "dolphin", ipa: "/ˈdɒl.fɪn/", meaning_vi: "cá heo", audio_url: getAudioUrl("dolphin") },
      { word: "whale", ipa: "/weɪl/", meaning_vi: "cá voi", audio_url: getAudioUrl("whale") },
      { word: "monkey", ipa: "/ˈmʌŋ.ki/", meaning_vi: "con khỉ", audio_url: getAudioUrl("monkey") },
      { word: "rabbit", ipa: "/ˈræb.ɪt/", meaning_vi: "con thỏ", audio_url: getAudioUrl("rabbit") },
      { word: "tiger", ipa: "/ˈtaɪ.ɡər/", meaning_vi: "con hổ", audio_url: getAudioUrl("tiger") },
      { word: "lion", ipa: "/ˈlaɪ.ən/", meaning_vi: "sư tử", audio_url: getAudioUrl("lion") },
    ],
  },
  {
    id: "food",
    name: "Food",
    icon: "🍕",
    color: "bg-yellow-400",
    words: [
      { word: "sandwich", ipa: "/ˈsæn.wɪdʒ/", meaning_vi: "bánh mì kẹp", audio_url: getAudioUrl("sandwich") },
      { word: "burger", ipa: "/ˈbɜː.ɡər/", meaning_vi: "bánh mì kẹp thịt", audio_url: getAudioUrl("burger") },
      { word: "cheese", ipa: "/tʃiːz/", meaning_vi: "phô mai", audio_url: getAudioUrl("cheese") },
      { word: "chicken", ipa: "/ˈtʃɪk.ɪn/", meaning_vi: "thịt gà", audio_url: getAudioUrl("chicken") },
      { word: "vegetable", ipa: "/ˈvedʒ.tə.bəl/", meaning_vi: "rau củ", audio_url: getAudioUrl("vegetable") },
      { word: "fruit", ipa: "/fruːt/", meaning_vi: "trái cây", audio_url: getAudioUrl("fruit") },
      { word: "bread", ipa: "/bred/", meaning_vi: "bánh mì", audio_url: getAudioUrl("bread") },
      { word: "juice", ipa: "/dʒuːs/", meaning_vi: "nước ép", audio_url: getAudioUrl("juice") },
      { word: "milk", ipa: "/mɪlk/", meaning_vi: "sữa", audio_url: getAudioUrl("milk") },
      { word: "water", ipa: "/ˈwɔː.tər/", meaning_vi: "nước", audio_url: getAudioUrl("water") },
    ],
  },
  {
    id: "clothes",
    name: "Clothes",
    icon: "👕",
    color: "bg-blue-400",
    words: [
      { word: "jacket", ipa: "/ˈdʒæk.ɪt/", meaning_vi: "áo khoác", audio_url: getAudioUrl("jacket") },
      { word: "sweater", ipa: "/ˈswet.ər/", meaning_vi: "áo len", audio_url: getAudioUrl("sweater") },
      { word: "trousers", ipa: "/ˈtraʊ.zəz/", meaning_vi: "quần dài", audio_url: getAudioUrl("trousers") },
      { word: "skirt", ipa: "/skɜːt/", meaning_vi: "chân váy", audio_url: getAudioUrl("skirt") },
      { word: "dress", ipa: "/dres/", meaning_vi: "váy liền", audio_url: getAudioUrl("dress") },
      { word: "shoes", ipa: "/ʃuːz/", meaning_vi: "giày", audio_url: getAudioUrl("shoes") },
      { word: "socks", ipa: "/sɒks/", meaning_vi: "tất", audio_url: getAudioUrl("socks") },
      { word: "shirt", ipa: "/ʃɜːt/", meaning_vi: "áo sơ mi", audio_url: getAudioUrl("shirt") },
      { word: "hat", ipa: "/hæt/", meaning_vi: "mũ", audio_url: getAudioUrl("hat") },
      { word: "glasses", ipa: "/ˈɡlɑː.sɪz/", meaning_vi: "kính", audio_url: getAudioUrl("glasses") },
    ],
  },
  {
    id: "school",
    name: "School",
    icon: "🎒",
    color: "bg-green-400",
    words: [
      { word: "teacher", ipa: "/ˈtiː.tʃər/", meaning_vi: "giáo viên", audio_url: getAudioUrl("teacher") },
      { word: "student", ipa: "/ˈstjuː.dənt/", meaning_vi: "học sinh", audio_url: getAudioUrl("student") },
      { word: "classroom", ipa: "/ˈklɑːs.ruːm/", meaning_vi: "lớp học", audio_url: getAudioUrl("classroom") },
      { word: "notebook", ipa: "/ˈnəʊt.bʊk/", meaning_vi: "vở", audio_url: getAudioUrl("notebook") },
      { word: "pencil", ipa: "/ˈpen.səl/", meaning_vi: "bút chì", audio_url: getAudioUrl("pencil") },
      { word: "eraser", ipa: "/ɪˈreɪ.zər/", meaning_vi: "cục tẩy", audio_url: getAudioUrl("eraser") },
      { word: "ruler", ipa: "/ˈruː.lər/", meaning_vi: "thước kẻ", audio_url: getAudioUrl("ruler") },
      { word: "board", ipa: "/bɔːd/", meaning_vi: "bảng", audio_url: getAudioUrl("board") },
      { word: "computer", ipa: "/kəmˈpjuː.tər/", meaning_vi: "máy tính", audio_url: getAudioUrl("computer") },
      { word: "library", ipa: "/ˈlaɪ.brər.i/", meaning_vi: "thư viện", audio_url: getAudioUrl("library") },
    ],
  },
  {
    id: "family",
    name: "Family",
    icon: "👨‍👩‍👧‍👦",
    color: "bg-purple-400",
    words: [
      { word: "father", ipa: "/ˈfɑː.ðər/", meaning_vi: "bố", audio_url: getAudioUrl("father") },
      { word: "mother", ipa: "/ˈmʌð.ər/", meaning_vi: "mẹ", audio_url: getAudioUrl("mother") },
      { word: "brother", ipa: "/ˈbrʌð.ər/", meaning_vi: "anh/em trai", audio_url: getAudioUrl("brother") },
      { word: "sister", ipa: "/ˈsɪs.tər/", meaning_vi: "chị/em gái", audio_url: getAudioUrl("sister") },
      { word: "grandfather", ipa: "/ˈɡræn.fɑː.ðər/", meaning_vi: "ông", audio_url: getAudioUrl("grandfather") },
      { word: "grandmother", ipa: "/ˈɡræn.mʌð.ər/", meaning_vi: "bà", audio_url: getAudioUrl("grandmother") },
      { word: "uncle", ipa: "/ˈʌŋ.kəl/", meaning_vi: "chú/bác trai", audio_url: getAudioUrl("uncle") },
      { word: "aunt", ipa: "/ɑːnt/", meaning_vi: "cô/bác gái", audio_url: getAudioUrl("aunt") },
      { word: "cousin", ipa: "/ˈkʌz.ən/", meaning_vi: "anh chị em họ", audio_url: getAudioUrl("cousin") },
      { word: "parents", ipa: "/ˈpeə.rənts/", meaning_vi: "bố mẹ", audio_url: getAudioUrl("parents") },
    ],
  },
  {
    id: "body",
    name: "Body",
    icon: "💪",
    color: "bg-red-400",
    words: [
      { word: "shoulder", ipa: "/ˈʃəʊl.dər/", meaning_vi: "vai", audio_url: getAudioUrl("shoulder") },
      { word: "stomach", ipa: "/ˈstʌm.ək/", meaning_vi: "bụng", audio_url: getAudioUrl("stomach") },
      { word: "elbow", ipa: "/ˈel.bəʊ/", meaning_vi: "khuỷu tay", audio_url: getAudioUrl("elbow") },
      { word: "knee", ipa: "/niː/", meaning_vi: "đầu gối", audio_url: getAudioUrl("knee") },
      { word: "finger", ipa: "/ˈfɪŋ.ɡər/", meaning_vi: "ngón tay", audio_url: getAudioUrl("finger") },
      { word: "toe", ipa: "/təʊ/", meaning_vi: "ngón chân", audio_url: getAudioUrl("toe") },
      { word: "neck", ipa: "/nek/", meaning_vi: "cổ", audio_url: getAudioUrl("neck") },
      { word: "back", ipa: "/bæk/", meaning_vi: "lưng", audio_url: getAudioUrl("back") },
      { word: "teeth", ipa: "/tiːθ/", meaning_vi: "răng", audio_url: getAudioUrl("teeth") },
      { word: "tongue", ipa: "/tʌŋ/", meaning_vi: "lưỡi", audio_url: getAudioUrl("tongue") },
    ],
  },
  {
    id: "jobs",
    name: "Jobs",
    icon: "👨‍⚕️",
    color: "bg-indigo-400",
    words: [
      { word: "doctor", ipa: "/ˈdɒk.tər/", meaning_vi: "bác sĩ", audio_url: getAudioUrl("doctor") },
      { word: "nurse", ipa: "/nɜːs/", meaning_vi: "y tá", audio_url: getAudioUrl("nurse") },
      { word: "pilot", ipa: "/ˈpaɪ.lət/", meaning_vi: "phi công", audio_url: getAudioUrl("pilot") },
      { word: "farmer", ipa: "/ˈfɑː.mər/", meaning_vi: "nông dân", audio_url: getAudioUrl("farmer") },
      { word: "cook", ipa: "/kʊk/", meaning_vi: "đầu bếp", audio_url: getAudioUrl("cook") },
      { word: "driver", ipa: "/ˈdraɪ.vər/", meaning_vi: "tài xế", audio_url: getAudioUrl("driver") },
      { word: "dentist", ipa: "/ˈden.tɪst/", meaning_vi: "nha sĩ", audio_url: getAudioUrl("dentist") },
      { word: "artist", ipa: "/ˈɑː.tɪst/", meaning_vi: "họa sĩ", audio_url: getAudioUrl("artist") },
      { word: "singer", ipa: "/ˈsɪŋ.ər/", meaning_vi: "ca sĩ", audio_url: getAudioUrl("singer") },
      { word: "writer", ipa: "/ˈraɪ.tər/", meaning_vi: "nhà văn", audio_url: getAudioUrl("writer") },
    ],
  },
  {
    id: "places",
    name: "Places",
    icon: "🏙️",
    color: "bg-cyan-400",
    words: [
      { word: "hospital", ipa: "/ˈhɒs.pɪ.təl/", meaning_vi: "bệnh viện", audio_url: getAudioUrl("hospital") },
      { word: "market", ipa: "/ˈmɑː.kɪt/", meaning_vi: "chợ", audio_url: getAudioUrl("market") },
      { word: "cinema", ipa: "/ˈsɪn.ə.mə/", meaning_vi: "rạp chiếu phim", audio_url: getAudioUrl("cinema") },
      { word: "supermarket", ipa: "/ˈsuː.pəˌmɑː.kɪt/", meaning_vi: "siêu thị", audio_url: getAudioUrl("supermarket") },
      { word: "bank", ipa: "/bæŋ/", meaning_vi: "ngân hàng", audio_url: getAudioUrl("bank") },
      { word: "park", ipa: "/pɑːk/", meaning_vi: "công viên", audio_url: getAudioUrl("park") },
      { word: "beach", ipa: "/biːtʃ/", meaning_vi: "bãi biển", audio_url: getAudioUrl("beach") },
      { word: "mountain", ipa: "/ˈmaʊn.tɪn/", meaning_vi: "núi", audio_url: getAudioUrl("mountain") },
      { word: "river", ipa: "/ˈrɪv.ər/", meaning_vi: "sông", audio_url: getAudioUrl("river") },
      { word: "forest", ipa: "/ˈfɒr.ɪst/", meaning_vi: "rừng", audio_url: getAudioUrl("forest") },
    ],
  },
  {
    id: "sports",
    name: "Sports",
    icon: "⚽",
    color: "bg-pink-400",
    words: [
      { word: "football", ipa: "/ˈfʊt.bɔːl/", meaning_vi: "bóng đá", audio_url: getAudioUrl("football") },
      { word: "basketball", ipa: "/ˈbɑː.skɪt.bɔːl/", meaning_vi: "bóng rổ", audio_url: getAudioUrl("basketball") },
      { word: "tennis", ipa: "/ˈten.ɪs/", meaning_vi: "quần vợt", audio_url: getAudioUrl("tennis") },
      { word: "swimming", ipa: "/ˈswɪm.ɪŋ/", meaning_vi: "bơi lội", audio_url: getAudioUrl("swimming") },
      { word: "badminton", ipa: "/ˈbæd.mɪn.tən/", meaning_vi: "cầu lông", audio_url: getAudioUrl("badminton") },
      { word: "skating", ipa: "/ˈskeɪ.tɪŋ/", meaning_vi: "trượt băng/ván", audio_url: getAudioUrl("skating") },
      { word: "running", ipa: "/ˈrʌn.ɪŋ/", meaning_vi: "chạy bộ", audio_url: getAudioUrl("running") },
      { word: "jumping", ipa: "/ˈdʒʌm.pɪŋ/", meaning_vi: "nhảy", audio_url: getAudioUrl("jumping") },
      { word: "climbing", ipa: "/ˈklaɪ.mɪŋ/", meaning_vi: "leo núi", audio_url: getAudioUrl("climbing") },
      { word: "dancing", ipa: "/ˈdɑːn.sɪŋ/", meaning_vi: "khiêu vũ", audio_url: getAudioUrl("dancing") },
    ],
  },
  {
    id: "activities",
    name: "Daily Activities",
    icon: "⏰",
    color: "bg-teal-400",
    words: [
      { word: "wakeup", ipa: "/weɪk ʌp/", meaning_vi: "thức dậy", audio_url: getAudioUrl("wake up") },
      { word: "breakfast", ipa: "/ˈbrek.fəst/", meaning_vi: "bữa sáng", audio_url: getAudioUrl("breakfast") },
      { word: "shower", ipa: "/ˈʃaʊ.ər/", meaning_vi: "tắm", audio_url: getAudioUrl("shower") },
      { word: "homework", ipa: "/ˈhəʊm.wɜːk/", meaning_vi: "bài tập về nhà", audio_url: getAudioUrl("homework") },
      { word: "dinner", ipa: "/ˈdɪn.ər/", meaning_vi: "bữa tối", audio_url: getAudioUrl("dinner") },
      { word: "sleeping", ipa: "/ˈsliː.pɪŋ/", meaning_vi: "đang ngủ", audio_url: getAudioUrl("sleeping") },
      { word: "reading", ipa: "/ˈriː.dɪŋ/", meaning_vi: "đang đọc", audio_url: getAudioUrl("reading") },
      { word: "writing", ipa: "/ˈraɪ.tɪŋ/", meaning_vi: "đang viết", audio_url: getAudioUrl("writing") },
      { word: "playing", ipa: "/ˈpleɪ.ɪŋ/", meaning_vi: "đang chơi", audio_url: getAudioUrl("playing") },
      { word: "watching", ipa: "/ˈwɒtʃ.ɪŋ/", meaning_vi: "đang xem", audio_url: getAudioUrl("watching") },
    ],
  },
];
