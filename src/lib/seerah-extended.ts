// Rich extended Seerah content — narratives, full Farewell Sermon,
// battle histories, and historical image URLs.
//
// All prose paragraphs are provided in English and Bangla so the
// existing `useLang()` context can switch the full experience.

export type LangKey = "en" | "bn";

/* ───────────── Historical images (Wikimedia Commons, hotlink-safe) ───────────── */
export const IMG = {
  kaaba:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Kaaba_Mirror_Edit_Jj.jpg/1280px-Kaaba_Mirror_Edit_Jj.jpg",
  makkahNight:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Kaaba-2011-2.jpg/1280px-Kaaba-2011-2.jpg",
  masjidHaram:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Masjid_Haram_Panorama.jpg/1280px-Masjid_Haram_Panorama.jpg",
  masjidNabawi:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Al-Masjid_AL-Nabawi.jpg/1280px-Al-Masjid_AL-Nabawi.jpg",
  masjidNabawiGreen:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/The_Prophet%27s_Mosque_%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D9%86%D8%A8%D9%88%D9%8A.jpg/1280px-The_Prophet%27s_Mosque_%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D9%86%D8%A8%D9%88%D9%8A.jpg",
  jabalNour:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Jabal_Al_Nour.jpg/1280px-Jabal_Al_Nour.jpg",
  caveHira:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Hira_cave_entrance.jpg/1280px-Hira_cave_entrance.jpg",
  caveThawr:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Ghar_Thawr.jpg/1280px-Ghar_Thawr.jpg",
  quba:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Masjid_Quba_2013.jpg/1280px-Masjid_Quba_2013.jpg",
  uhud:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Mount_Uhud_2013.jpg/1280px-Mount_Uhud_2013.jpg",
  arafat:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Jabal_Rahma.jpg/1280px-Jabal_Rahma.jpg",
  madinah:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Medina_at_night.jpg/1280px-Medina_at_night.jpg",
  quran:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Quran_manuscript_11th_century.jpg/1280px-Quran_manuscript_11th_century.jpg",
  desert:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Arabian_Desert.jpg/1280px-Arabian_Desert.jpg",
  calligraphy:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Muhammad_%28Arabic_calligraphy%29.svg/800px-Muhammad_%28Arabic_calligraphy%29.svg.png",
  aqsa:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Al-Aqsa_Mosque_by_David_Shankbone.jpg/1280px-Al-Aqsa_Mosque_by_David_Shankbone.jpg",
} as const;

/* ───────────── Section narratives (multi-paragraph) ───────────── */
type Narr = Record<LangKey, string[]>;

export const narratives: Record<string, Narr> = {
  earlyLife: {
    en: [
      "In the fiftieth year before the Hijrah — the storied Year of the Elephant, 570 CE — a child was born in the sacred valley of Makkah into the noble house of Banu Hashim of the tribe of Quraysh. His father, ‘Abdullah ibn ‘Abd al-Muttalib, had passed away before his birth in Yathrib while returning from a trading journey to Syria. His mother, Aminah bint Wahb, cradled him and named him Muhammad — a name almost unknown in Arabia — inspired, it is said, by a dream in which she was told that the child in her womb would be the master of this nation.",
      "As was the custom of the noble Arabs, the infant was entrusted to the desert. Halimah al-Sa‘diyah of Banu Sa‘d received him, and her household — long touched by drought — was suddenly blessed with abundance in milk, grazing land, and light. He grew among Bedouin flocks, learning the purest Arabic tongue and the manly virtues of the open sands. Two years turned into five, and when he was returned to his mother, she took him to Yathrib to visit his father’s grave; on the way back, at Abwa’, she died. He was six.",
      "His grandfather ‘Abd al-Muttalib, chieftain of Makkah, folded the orphan into his own cloak and seated him upon his own rug beside the Ka‘bah — a place no other child dared approach. Two years later, the grandfather too passed away, and his uncle Abu Talib became his guardian, protector, and unwavering shield through the storms to come. As a youth he tended sheep on the hills of Makkah — the training, he later remarked, of every Prophet before him.",
      "In his twelfth year he travelled with Abu Talib on a caravan to Syria; at Busra the Christian monk Bahira recognized in his features the marks of the promised Prophet spoken of in the ancient scriptures, and urged his uncle to guard him. He grew into a young man of striking beauty, gravity, and truthfulness. Long before revelation, the Makkans themselves — a people not known for concord — unanimously called him al-Sadiq al-Amin: the Truthful, the Trustworthy. When the Ka‘bah was rebuilt after a flood and the chiefs of Quraysh came to blows over who would restore the Black Stone, it was Muhammad ﷺ — then only thirty-five — whose wisdom was accepted by every clan: he placed the stone on a cloak, called each chieftain to lift a corner, and set it in place with his own blessed hand.",
      "At twenty-five, a noble and wealthy widow of Makkah — Khadijah bint Khuwaylid — hearing of his integrity, entrusted him with her trade caravan to Syria. He returned with double the expected profit and a reputation so radiant that she herself proposed marriage. She was forty; he was twenty-five. For twenty-five years she was his only wife, his shelter, his first believer, and the mother of most of his children — a partnership Islam has never ceased to honour.",
    ],
    bn: [
      "হিজরতের পঞ্চাশ বছর পূর্বে — ঐতিহাসিক ‘হস্তির বছর’ ৫৭০ খ্রিস্টাব্দে — পবিত্র মক্কার নির্জন উপত্যকায় কুরাইশ গোত্রের বনু হাশিমের সম্মানিত পরিবারে এক শিশু জন্মগ্রহণ করেন। তাঁর পিতা আব্দুল্লাহ ইবনে আব্দুল মুত্তালিব সিরিয়া থেকে বাণিজ্য যাত্রা শেষে ইয়াসরিব ফেরার পথে জন্মের পূর্বেই ইন্তেকাল করেন। মাতা আমিনা বিনতে ওয়াহাব শিশুটিকে কোলে তুলে নাম রাখলেন ‘মুহাম্মদ’ — আরবে যা প্রায় অপরিচিত এক নাম; বলা হয় স্বপ্নে তাঁকে জানানো হয়েছিল, তাঁর গর্ভের সন্তান এ উম্মতের নেতা হবেন।",
      "আরবের প্রথা অনুযায়ী শিশুটিকে মরুভূমিতে দুধ-মায়ের কাছে সোপর্দ করা হয়। বনু সা’দের হালিমা সা’দিয়া তাঁকে গ্রহণ করেন; খরাপীড়িত সেই পরিবার হঠাৎ দুধে, চারণভূমিতে, বরকতে ভরে উঠল। বেদুইনদের মাঝে থেকে তিনি শিখলেন বিশুদ্ধ আরবি ও মরুর সাহসিকতা। পাঁচ বছর পর মায়ের কাছে ফিরে এলেন; মা তাঁকে নিয়ে ইয়াসরিব গেলেন পিতার কবর জিয়ারতে — ফেরার পথে আবওয়ায় মা-ও ইন্তেকাল করলেন। বয়স তখন মাত্র ছয়।",
      "মক্কার সরদার দাদা আব্দুল মুত্তালিব এতিম নাতিকে নিজের চাদরে জড়িয়ে কা‘বার পাশে নিজের আসনে বসাতেন — যেখানে অন্য কোনো শিশুর অনুমতি ছিল না। দু’বছর পর দাদাও চলে গেলেন; দায়িত্ব নিলেন চাচা আবু তালিব, যিনি জীবনের শেষ পর্যন্ত ছিলেন তাঁর ঢাল। কিশোর বয়সে তিনি মক্কার পাহাড়ে ভেড়া চরাতেন — পরবর্তীতে তিনি বলেন, সব নবীই ভেড়া চরিয়েছেন।",
      "বারো বছর বয়সে আবু তালিবের সাথে সিরিয়ার বাণিজ্য কাফেলায় বসরায় খ্রিস্টান পাদ্রি বাহিরার নজরে পড়েন — যিনি প্রাচীন কিতাবের বর্ণনার সাথে মিলিয়ে চিনতে পারেন প্রতীক্ষিত নবীকে, এবং চাচাকে তাঁর রক্ষার পরামর্শ দেন। যৌবনে তিনি হয়ে উঠলেন সত্যবাদিতা ও গাম্ভীর্যের প্রতীক। বহু আগেই মক্কাবাসী তাঁকে ডাকতে শুরু করে ‘আস-সাদিক আল-আমিন’ — সত্যবাদী, বিশ্বস্ত। কা‘বা পুনর্নির্মাণকালে হাজরে আসওয়াদ স্থাপনের বিতর্কে ৩৫ বছর বয়সী মুহাম্মদ ﷺ প্রজ্ঞাপূর্ণ সমাধান দিলেন — চাদরের উপর পাথর রেখে প্রতিটি গোত্রের সরদারকে এক কোণা ধরিয়ে বহন করালেন এবং নিজ হাতে স্থাপন করলেন।",
      "২৫ বছর বয়সে মক্কার এক সম্ভ্রান্ত বিধবা খাদিজা বিনতে খুওয়াইলিদ, তাঁর সততার খবর পেয়ে, নিজের কাফেলার দায়িত্ব দিলেন। তিনি দ্বিগুণ মুনাফা ও অতুলনীয় সুনামের সাথে ফিরলেন। খাদিজা রাঃ নিজেই বিবাহের প্রস্তাব পাঠালেন — তাঁর বয়স ৪০, তাঁর ২৫। এরপর ২৫ বছর তিনিই ছিলেন একমাত্র স্ত্রী, প্রথম মুমিনা, সন্তানের মা — এক অনন্য দাম্পত্য যা ইসলাম চিরকাল স্মরণে রাখবে।",
    ],
  },
  nabuwat: {
    en: [
      "As his fortieth year approached, the veil between the seen and the unseen grew thin. He would take a small provision of food and water and withdraw to the Cave of Hira, high on the flanks of Jabal al-Nour, the Mountain of Light. There he sat for days in silent contemplation of the God his fathers had forgotten — an entire people drowning in idols and injustice while he alone, without a teacher, sought the One.",
      "In the last third of Ramadan, in the year 610 CE, on the night the Muslims now call Laylat al-Qadr — the Night of Power — an overwhelming presence filled the cave. The Angel Jibril appeared and pressed him to his breast three times, each time commanding, ‘Iqra!’ — ‘Read!’ Trembling, he answered, ‘I do not know how to read.’ Then Jibril released him, and the first five verses of Surah al-‘Alaq were revealed: ‘Read, in the name of your Lord who created — created man from a clinging clot. Read, and your Lord is the Most Generous, who taught by the pen, taught man what he did not know.’",
      "He descended the mountain trembling and returned to Khadijah, saying, ‘Cover me, cover me.’ She wrapped him in a cloak until his terror eased, then spoke words that have echoed through fourteen centuries: ‘By Allah, He will never disgrace you. You keep ties of kinship, you speak truthfully, you bear the burden of the weak, you honour the guest, and you help the afflicted in truth.’ She took him to her Christian cousin Waraqa ibn Nawfal, an old scholar of the previous scriptures, who confirmed: ‘This is the Namus that came to Musa. Would that I were young when your people drive you out.’ The Prophet ﷺ replied in astonishment: ‘Will they drive me out?’",
    ],
    bn: [
      "চল্লিশ বছর ঘনিয়ে এলে দৃশ্য ও অদৃশ্যের পর্দা যেন পাতলা হয়ে এল। সামান্য খাদ্য-পানি নিয়ে তিনি হেরা গুহায় চলে যেতেন — জাবাল আন-নূরের চূড়ায় সেই ‘আলোর পর্বতে’। দিনের পর দিন মূর্তিপূজায় নিমজ্জিত জাতির মাঝে একা তিনি নীরব ধ্যানে সেই এক আল্লাহকে খুঁজতেন যাঁকে তাঁর পূর্বপুরুষেরা ভুলে গিয়েছিল।",
      "৬১০ খ্রিস্টাব্দে রমজানের শেষ দশকে — যাকে মুসলিমরা লাইলাতুল কদর বলে — এক বিশাল উপস্থিতি গুহাকে পূর্ণ করে ফেলল। ফেরেশতা জিবরীল আঃ এসে তাঁকে তিনবার আলিঙ্গন করে বললেন, ‘ইকরা!’ — ‘পাঠ করো!’ তিনি কম্পিত হয়ে বললেন, ‘আমি পাঠক নই।’ তখন সূরা আলাকের প্রথম পাঁচ আয়াত অবতীর্ণ হলো: ‘পাঠ করো তোমার প্রভুর নামে যিনি সৃষ্টি করেছেন — সৃষ্টি করেছেন মানুষকে আলাক থেকে। পাঠ করো, তোমার প্রভু মহামহিমান্বিত, যিনি কলমের মাধ্যমে শিখিয়েছেন — শিখিয়েছেন মানুষকে যা সে জানত না।’",
      "তিনি কম্পিত অবস্থায় নেমে এসে খাদিজা রাঃ কে বললেন, ‘আমাকে ঢেকে দাও, ঢেকে দাও।’ চাদরে জড়িয়ে সান্ত্বনা দিয়ে খাদিজা রাঃ বললেন সেই ঐতিহাসিক বাক্য: ‘আল্লাহর কসম, তিনি কখনোই আপনাকে অপমানিত করবেন না। আপনি আত্মীয়তা রক্ষা করেন, সত্য বলেন, দুর্বলের ভার বহন করেন, অতিথিকে সম্মান করেন, বিপন্নকে সহায়তা করেন।’ তিনি খ্রিস্টান ভাই ওয়ারাকা ইবনে নওফলের কাছে নিয়ে গেলেন — যিনি নিশ্চিত করলেন, ‘ইনিই সেই নামুস যিনি মূসা আঃ এর কাছে এসেছিলেন। হায়, আমি যদি যুবক থাকতাম যখন তোমার জাতি তোমাকে বের করে দেবে!’ নবীজী ﷺ বিস্ময়ে বললেন, ‘তারা কি আমাকে বের করে দেবে?’",
    ],
  },
  makkah: {
    en: [
      "For thirteen years in Makkah the Prophet ﷺ invited humanity to Tawhid — the pure worship of one God — in the face of a society whose economy, prestige, and religion were built on idols. The first three years were the years of the whisper: Khadijah, ‘Ali, Abu Bakr, Zayd, and the earliest handful. Then came the divine command to arise and warn; he ascended Mount Safa and called the clans of Quraysh by name. When they came, he said, ‘If I told you an army was behind this mountain, would you believe me?’ They said, ‘We have never known you to lie.’ He said, ‘Then I warn you of a severe punishment before you.’",
      "The response was fury. The weak among the believers bore the worst of it: Bilal was pressed under a boulder in the burning sand; Sumayyah was murdered — the first martyr of Islam; Yasir and ‘Ammar were tortured. The Prophet ﷺ, protected by his uncle Abu Talib and his own clan, could offer his companions only patience and prayer. In 615 CE he sent the first migration — a small group of persecuted Muslims — across the Red Sea to the Christian kingdom of Abyssinia, where the just king Najashi refused to hand them over even at the price of Quraysh’s gifts.",
      "In 617 CE the Quraysh signed a document nailed to the wall of the Ka‘bah: no one may marry, trade with, or speak to Banu Hashim. For nearly three years the Prophet ﷺ and his kin were shut into the narrow valley of Shi‘b Abi Talib — mothers boiling leaves, children crying from hunger — until Allah caused worms to devour the document and it fell to pieces. Freedom came, but so did the Year of Sorrow (‘Am al-Huzn), 619 CE, in which he lost both Khadijah — his beloved of twenty-five years — and Abu Talib, his uncle and shield, within weeks of each other.",
      "Alone and unprotected, he walked seventy miles to Ta’if to seek allies. Its chiefs mocked him and set the town’s children to pelt him with stones until blood ran into his sandals. Sitting bleeding under a vineyard, he raised the du‘a still recited by every broken believer: ‘O Allah, to You I complain of my weakness, my few resources, and my lowliness before men… If You are not angry with me, I do not care.’ On his return, that same year, came the mercy of Al-Isra’ wal-Mi‘raj — the Night Journey — and the gift of the five daily prayers.",
    ],
    bn: [
      "মক্কায় তেরো বছর ধরে রাসূল ﷺ এক আল্লাহর দিকে আহ্বান করেছেন এমন এক সমাজে, যার অর্থনীতি, প্রতিপত্তি ও ধর্ম মূর্তিকেন্দ্রিক। প্রথম তিন বছর ছিল ‘গোপন দাওয়াতে’র — খাদিজা, আলী, আবু বকর, যায়েদ এবং প্রাথমিক কিছু সাহাবী। তারপর প্রকাশ্যে সতর্ক করার আদেশ এলে তিনি সাফা পাহাড়ে উঠে কুরাইশের গোত্রগুলোকে নাম ধরে ডাকলেন। বললেন, ‘যদি বলি এই পাহাড়ের ওপাশে সৈন্য আছে, বিশ্বাস করবে?’ তারা বলল, ‘আমরা তোমাকে কখনও মিথ্যা বলতে দেখিনি।’ তিনি বললেন, ‘তবে আমি তোমাদের এক কঠিন শাস্তি থেকে সতর্ক করছি।’",
      "প্রতিক্রিয়া ছিল উন্মত্ত। দুর্বল সাহাবীরাই সবচেয়ে বেশি নির্যাতিত হন — বিলাল রাঃ কে জ্বলন্ত বালুতে পাথর চাপা দেওয়া হয়, সুমাইয়া রাঃ শহীদ হন — ইসলামের প্রথম শহীদ; ইয়াসির ও আম্মার রাঃ কে নির্যাতন করা হয়। চাচা আবু তালিব ও নিজ গোত্রের সুরক্ষায় থেকেও রাসূল ﷺ সাহাবীদের কেবল ধৈর্য ও দোয়াই দিতে পারতেন। ৬১৫ খ্রি. প্রথম হিজরত পাঠানো হলো আবিসিনিয়ায়, যেখানে ন্যায়পরায়ণ রাজা নাজ্জাশী কুরাইশের উপঢৌকন প্রত্যাখ্যান করে সাহাবীদের আশ্রয় দেন।",
      "৬১৭ খ্রি. কুরাইশ কা‘বার দেয়ালে একটি ফরমান টাঙিয়ে দিল: বনু হাশিমের সাথে কেউ বিবাহ, বাণিজ্য বা কথাবার্তা করবে না। প্রায় তিন বছর রাসূল ﷺ ও তাঁর পরিবার শিয়াবে আবু তালিবের সংকীর্ণ উপত্যকায় বন্দী থাকলেন — মায়েরা পাতা সিদ্ধ করেন, শিশুরা ক্ষুধায় কাঁদে — শেষে আল্লাহ পোকা পাঠালেন যা ফরমানটিকে খেয়ে ফেলল। কিন্তু মুক্তির সাথেই এল ‘আমুল হুজন’ — শোকের বছর ৬১৯ খ্রি. — মাত্র কয়েক সপ্তাহের ব্যবধানে তিনি হারালেন ২৫ বছরের প্রিয়তমা খাদিজা রাঃ এবং সুরক্ষাদাতা চাচা আবু তালিবকে।",
      "একাকী ও অরক্ষিত অবস্থায় তিনি সত্তর মাইল হেঁটে তায়েফে গেলেন সাহায্যের আশায়। শহরের সরদাররা উপহাস করল, শিশুদের লেলিয়ে দিল — পাথরে তাঁর জুতোয় রক্ত জমল। রক্তাক্ত অবস্থায় এক আঙুরবাগানের ছায়ায় বসে তিনি সেই দোয়া পড়লেন যা আজও প্রতিটি ভাঙা মুমিন পড়ে: ‘হে আল্লাহ, আমি তোমার কাছে অভিযোগ করি আমার দুর্বলতার, আমার সীমিত সামর্থ্যের… তুমি যদি রাগান্বিত না হও, আমি পরোয়া করি না।’ সেই বছরই এল রহমতস্বরূপ আল-ইসরা ও মিরাজ, এবং পাঁচ ওয়াক্ত সালাতের উপহার।",
    ],
  },
  hijrah: {
    en: [
      "In the twin pledges of ‘Aqabah, the men of Yathrib swore they would protect the Prophet ﷺ as they protected their own wives and children. Quraysh sensed the sanctuary forming and, in a war council in Dar al-Nadwah, resolved on the murder of the Prophet: one youth from every clan would strike at once so that his blood would be spread among all tribes and Banu Hashim could not avenge him. On that same night, Jibril brought the command to migrate.",
      "‘Ali ibn Abi Talib slept in the Prophet’s bed wrapped in his green cloak, while the Prophet ﷺ walked out through the ring of assassins reciting the opening of Surah Ya-Sin — ‘We have set a barrier before them and a barrier behind them, and covered them, so they cannot see.’ He joined Abu Bakr al-Siddiq, and the two southward-facing figures slipped into the Cave of Thawr, three days’ hiding while search parties passed above their heads. When Abu Bakr wept, ‘If they look down at their feet they will see us,’ the Prophet ﷺ answered with the ayah that comforts every believer’s fear: ‘Do not grieve — Allah is with us.’",
      "Guided by ‘Abdullah ibn Urayqit along an untravelled coastal route, they journeyed by night. Suraqah ibn Malik pursued them for a bounty but his horse sank three times in solid ground; he begged safety and left with a written promise of the bracelets of Chosroes — a promise fulfilled in the caliphate of ‘Umar. Arriving at Quba on the outskirts of Yathrib, the Prophet ﷺ laid the first stone of the first mosque of Islam. When at last he entered the city itself, the girls of the Ansar sang Tala‘ al-Badru ‘Alayna — ‘The full moon has risen upon us’ — and Yathrib became al-Madinah al-Munawwarah, the illuminated city.",
    ],
    bn: [
      "আকাবার দ্বৈত বাইয়াতে ইয়াসরিবের পুরুষরা শপথ নিলেন — তাঁরা রাসূল ﷺ কে নিজেদের স্ত্রী-সন্তানের মতো রক্ষা করবেন। কুরাইশ ভয় পেয়ে দারুন-নদওয়ায় গোপন বৈঠকে সিদ্ধান্ত নিল রাসূল ﷺ কে হত্যা করবে — প্রতিটি গোত্র থেকে একজন যুবক একসাথে আঘাত করবে যেন রক্ত সব গোত্রে ভাগ হয়ে যায় এবং বনু হাশিম প্রতিশোধ নিতে না পারে। সেই রাতেই জিবরীল আঃ হিজরতের আদেশ নিয়ে এলেন।",
      "আলী রাঃ রাসূলের ﷺ সবুজ চাদর গায়ে তাঁর বিছানায় শুয়ে থাকলেন; রাসূল ﷺ ঘাতকদের বৃত্ত পেরিয়ে সূরা ইয়াসিনের আয়াত পড়তে পড়তে বের হয়ে এলেন — ‘আমি তাদের সামনে ও পিছনে প্রাচীর দাঁড় করিয়ে ঢেকে দিয়েছি — তারা দেখতে পাবে না।’ আবু বকর সিদ্দীক রাঃ এর সাথে মিলিত হয়ে দক্ষিণে ‘সাওর গুহায়’ তিন দিন লুকিয়ে থাকলেন। মাথার উপরেই খুঁজতে খুঁজতে গেল কুরাইশের দল। আবু বকর রাঃ কেঁদে বললেন, ‘যদি তারা পায়ের দিকে তাকায়, আমাদের দেখে ফেলবে।’ রাসূল ﷺ বললেন সেই আয়াত: ‘বিষণ্ণ হয়ো না, আল্লাহ আমাদের সাথে আছেন।’",
      "পথপ্রদর্শক আব্দুল্লাহ ইবনে উরায়কিতের সাথে অজানা উপকূলীয় পথে রাতে যাত্রা করলেন। সুরাকা ইবনে মালিক পুরস্কারের লোভে পিছু নিলেন — তাঁর ঘোড়া তিনবার মাটিতে ডেবে গেল, শেষে ক্ষমা চেয়ে রাসূল ﷺ থেকে সিজরের সম্রাটের কঙ্কনের প্রতিশ্রুতি লিখে নিলেন — যা উমর রাঃ এর যুগে পূর্ণ হয়েছিল। কুবায় পৌঁছে রাসূল ﷺ প্রথম মসজিদের ভিত্তিপ্রস্তর স্থাপন করলেন। যেদিন তিনি শহরে প্রবেশ করলেন, আনসারদের কন্যারা গাইল ‘তালা‘আল-বাদরু আলাইনা’ — ‘আমাদের উপর পূর্ণিমার চাঁদ উঠেছে’ — এবং ইয়াসরিব হয়ে গেল আল-মদীনা আল-মুনাওয়ারা, আলোকিত নগরী।",
    ],
  },
  madinah: {
    en: [
      "In Madinah the Prophet ﷺ did not merely settle — he founded a civilization. Within months of arrival he built Masjid al-Nabawi with his own hands, carrying bricks and singing with his companions. Around it rose the first Islamic society: the Muhajirun of Makkah, the Ansar of Madinah, and — bound by a document that stands as the first written constitution of any pluralistic state in history — the Jewish tribes of Banu Qaynuqa‘, Banu Nadir, and Banu Qurayzah as equal citizens.",
      "The Constitution of Madinah declared the Muslims and the Jews a single ummah with distinct religions, guaranteed freedom of belief, mutual defence, judicial recourse to the Prophet ﷺ, and the sanctity of the city as haram. He paired every Muhajir with an Ansari in the bond of Mu’akhat — brotherhood — a pairing so real that Ansar offered to divide their homes, lands, and wives in two. He legislated markets free of monopoly and interest, hospitals for the poor, welfare for widows, education for slaves, and rights for women, orphans, and prisoners that the world would not match for a thousand years.",
      "From this small oasis of some ten thousand souls, letters were carried by the Prophet’s envoys — sealed with the ring ‘Muhammad Rasul-Allah’ — to Heraclius of Byzantium, Chosroes of Persia, Muqawqis of Egypt, Najashi of Abyssinia, and the chiefs of Arabia. Within ten years, the entire peninsula bowed to Tawhid.",
    ],
    bn: [
      "মদীনায় রাসূল ﷺ শুধু বসতি স্থাপন করলেন না — তিনি এক সভ্যতার ভিত্তি রাখলেন। কয়েক মাসের মধ্যেই সাহাবীদের সাথে নিজ হাতে ইট বহন করে নির্মাণ করলেন মসজিদে নববী। এর চারপাশে গড়ে উঠল প্রথম ইসলামী সমাজ — মক্কার মুহাজির, মদীনার আনসার এবং সংবিধানের অধীনে সমান নাগরিক হিসেবে বনু কাইনুকা, বনু নাদির ও বনু কুরাইজার ইহুদি গোত্রসমূহ।",
      "মদীনার সনদ ঘোষণা করল: মুসলিম ও ইহুদিরা এক উম্মাহ কিন্তু ভিন্ন ধর্মের; ধর্মীয় স্বাধীনতা, পারস্পরিক প্রতিরক্ষা, রাসূল ﷺ কে সালিস, এবং শহরের পবিত্রতা নিশ্চিত। প্রতিটি মুহাজিরকে এক আনসারের সাথে জুড়ে দিলেন — ‘মুয়াখাত’ ভ্রাতৃত্ব; আনসারগণ ঘর-জমি-স্ত্রী পর্যন্ত ভাগাভাগি করতে প্রস্তুত ছিলেন। তিনি প্রতিষ্ঠা করলেন সুদমুক্ত বাজার, দরিদ্রের জন্য চিকিৎসা, বিধবার ভাতা, দাসের শিক্ষা এবং নারী, এতিম ও বন্দীর জন্য এমন অধিকার — যা পৃথিবী পরের এক হাজার বছরেও দিতে পারেনি।",
      "এই ছোট্ট মরুদ্যান থেকে ‘মুহাম্মদ রাসূলুল্লাহ’ আংটির সিলমোহরযুক্ত পত্র রওনা হলো — বাইজেন্টাইনের হেরাক্লিয়াস, পারস্যের সিজর, মিসরের মুকাউকিস, আবিসিনিয়ার নাজ্জাশী ও আরবের সরদারদের কাছে। মাত্র দশ বছরে সমগ্র আরব উপদ্বীপ তাওহীদের নিকট নত হলো।",
    ],
  },
  farewellContext: {
    en: [
      "In the tenth year of Hijrah — 632 CE — the Prophet ﷺ announced that he would perform Hajj. The news travelled from Yemen to the borders of Syria and by the time he reached Makkah, more than 100,000 believers stood behind him. Those who witnessed it sensed that he was, in a manner beyond words, saying farewell. He entered the state of ihram at Dhul-Hulayfah, chanting the talbiyah — ‘Labbayk Allahumma labbayk’ — the words that echo on every hajji’s tongue until the Last Day.",
      "He led the rites of Hajj personally — the tawaf, the sa‘i between Safa and Marwah, the standing at ‘Arafah, the night at Muzdalifah, the stoning at Mina, the sacrifice, and the shaving. On the ninth of Dhul-Hijjah, atop the plain of ‘Arafah, seated on his camel al-Qaswa, with Rabi‘ah ibn Umayyah repeating his words for the vast crowd, he delivered a sermon that in a single sitting laid down a universal charter of human rights: the sanctity of blood, wealth, and honour; the abolition of racial supremacy; the end of tribal blood-feud and usury; the rights of women; the equality of all humanity before Allah.",
      "During the sermon, the final verse of legislative revelation descended upon him — Al-Ma’idah 5:3: ‘This day I have perfected for you your religion and completed My favour upon you and chosen for you Islam as your religion.’ ‘Umar wept, understanding what others did not: after perfection comes departure. Within three months, the Prophet ﷺ had returned to al-Rafiq al-A‘la — the Highest Companion.",
    ],
    bn: [
      "হিজরতের দশম বছর — ৬৩২ খ্রি. — রাসূল ﷺ ঘোষণা দিলেন তিনি হজ্জ পালন করবেন। ইয়েমেন থেকে সিরিয়া সীমান্ত পর্যন্ত সংবাদ ছড়িয়ে পড়ল; মক্কা পৌঁছানোর সময় তাঁর পেছনে দাঁড়াল এক লক্ষেরও বেশি মুমিন। উপস্থিতরা অনুভব করলেন — এটি ছিল বিদায়ী হজ্জ। জুল-হুলায়ফায় ইহরাম বেঁধে তিনি তালবিয়া পড়লেন — ‘লাব্বায়িক আল্লাহুম্মা লাব্বায়িক’ — যে ধ্বনি কিয়ামত পর্যন্ত প্রতিটি হাজীর কণ্ঠে বাজবে।",
      "তিনি নিজেই হজ্জের সমস্ত রুকন পালন করালেন — তাওয়াফ, সাফা-মারওয়ার সা‘ঈ, আরাফায় অবস্থান, মুজদালিফায় রাত, মিনায় জামারা, কুরবানি, মাথা মুণ্ডন। ৯ যিলহজ আরাফার ময়দানে উঁচু উটনী কাসওয়ার উপর বসে, রবী‘আহ ইবনে উমাইয়া তাঁর প্রতিটি বাক্য বিশাল জনতার কাছে পুনরাবৃত্তি করছিলেন — এমন এক খুতবা তিনি দিলেন যা এক বৈঠকেই মানবাধিকারের চিরন্তন সনদ প্রতিষ্ঠা করল: রক্ত-সম্পদ-সম্মানের পবিত্রতা, বর্ণবাদের অবসান, গোত্রীয় প্রতিশোধ ও সুদের বিলুপ্তি, নারীর অধিকার, এবং সমগ্র মানবতার সাম্য।",
      "সেই খুতবার মধ্যেই বিধানের শেষ আয়াত নাযিল হলো — সূরা মায়িদাহ ৫:৩: ‘আজ আমি তোমাদের জন্য তোমাদের দ্বীন পূর্ণ করলাম, তোমাদের উপর আমার নিয়ামত সম্পন্ন করলাম এবং তোমাদের জন্য ইসলামকে দ্বীন হিসেবে পছন্দ করলাম।’ উমর রাঃ কাঁদলেন — তিনি বুঝতে পারলেন যা অন্যরা বোঝেননি: পূর্ণতার পরই আসে বিদায়। তিন মাসের মধ্যেই রাসূল ﷺ চলে গেলেন রফীকুল আ‘লার সঙ্গে।",
    ],
  },
};

/* ───────────── Full Farewell Sermon ───────────── */
export type SermonSection = { title: Record<LangKey, string>; text: Record<LangKey, string> };

export const farewellSermon: SermonSection[] = [
  {
    title: {
      en: "Opening — Praise and Warning",
      bn: "সূচনা — প্রশংসা ও সতর্কবাণী",
    },
    text: {
      en: "All praise is due to Allah. We praise Him, we seek His help, we ask His forgiveness, and we turn to Him in repentance. We seek refuge in Allah from the evil of our own souls and from the wickedness of our own deeds. Whomever Allah guides, none can lead astray, and whomever He leaves astray, none can guide. I bear witness that there is no god but Allah, alone, without partner, and I bear witness that Muhammad is His servant and Messenger.\n\nO people, listen well to my words, for I do not know whether I shall meet you again on such an occasion after this year. O people, just as you regard this month, this day, this city as sacred, so regard the life and property of every Muslim as a sacred trust. Return the goods entrusted to you to their rightful owners. Hurt no one, so that no one may hurt you.",
      bn: "সমস্ত প্রশংসা আল্লাহর। আমরা তাঁর প্রশংসা করি, তাঁর কাছে সাহায্য চাই, ক্ষমা প্রার্থনা করি এবং তাঁর দিকেই তওবা করি। আমরা আশ্রয় চাই আমাদের নফসের অনিষ্ট থেকে ও আমাদের মন্দ কর্ম থেকে। আল্লাহ যাকে হেদায়েত দেন, কেউ তাকে বিভ্রান্ত করতে পারে না; যাকে পথভ্রষ্ট করেন, কেউ পথ দেখাতে পারে না। আমি সাক্ষ্য দিচ্ছি যে আল্লাহ ছাড়া কোনো ইলাহ নেই, একক, তাঁর কোনো শরিক নেই, এবং সাক্ষ্য দিচ্ছি যে মুহাম্মদ তাঁর বান্দা ও রাসূল।\n\nহে মানুষ, আমার কথা মনোযোগ সহকারে শুনো, কারণ আমি জানি না এই বছরের পর এমন সমাবেশে আর তোমাদের সাথে সাক্ষাৎ হবে কি না। হে মানুষ, যেমন তোমরা এই মাস, এই দিন, এই শহরকে পবিত্র মনে করো, তেমনি প্রত্যেক মুসলিমের জীবন ও সম্পদকে পবিত্র আমানত মনে করো। যার কাছে যা আমানত রাখা হয়েছে, তা মালিকের কাছে ফিরিয়ে দাও। কাউকে কষ্ট দিয়ো না, তবেই কেউ তোমাদের কষ্ট দেবে না।",
    },
  },
  {
    title: {
      en: "Abolition of Interest and Blood-Feud",
      bn: "সুদ ও রক্তের প্রতিশোধ বিলোপ",
    },
    text: {
      en: "Beware of Satan, for the safety of your religion. He has lost all hope that he will ever be able to lead you astray in big things, so beware of following him in small things. O people, it is true that you have certain rights over your women, but they also have rights over you. Remember that you have taken them as your wives only under the trust of Allah and with His permission. Treat your women well and be kind to them, for they are your partners and committed helpers.\n\nAll usury (riba) is abolished. Your capital is yours; you shall neither inflict nor suffer inequity. Allah has decreed that there be no interest, and all the interest due to ‘Abbas ibn ‘Abd al-Muttalib shall henceforth be waived. Every claim of blood from the days of ignorance is under my feet, and the first claim I abolish is that of the blood of Ibn Rabi‘ah ibn al-Harith.",
      bn: "শয়তান থেকে সাবধান — সে বড় বিষয়ে তোমাদের বিভ্রান্ত করতে ব্যর্থ হয়ে ছোট বিষয়ে তোমাদের অনুসরণ করাতে চায়। হে মানুষ, তোমাদের যেমন স্ত্রীদের উপর অধিকার আছে, তাদেরও তোমাদের উপর অধিকার আছে। মনে রেখো, তোমরা তাদের গ্রহণ করেছ আল্লাহর আমানত ও অনুমতির ভিত্তিতে। তাদের সাথে সদয় আচরণ করো — তারা তোমাদের সঙ্গী ও সহায়ক।\n\nসমস্ত সুদ (রিবা) বাতিল করা হলো। তোমাদের মূলধন তোমাদেরই — কেউ কাউকে জুলুম করবে না, কেউ জুলুমের শিকার হবে না। আল্লাহ সুদকে হারাম করেছেন; আজ থেকে সর্বপ্রথম আমার চাচা আব্বাস ইবনে আব্দুল মুত্তালিবের প্রাপ্য সমস্ত সুদ বাতিল ঘোষণা করছি। জাহিলিয়াতের সব রক্তদাবি আজ আমার পায়ের নিচে; আর প্রথম যে রক্তদাবি আমি বাতিল করছি তা হলো ইবনে রবী‘আহ ইবনে হারিসের রক্তদাবি।",
    },
  },
  {
    title: {
      en: "Equality of All Humanity",
      bn: "সমগ্র মানবতার সাম্য",
    },
    text: {
      en: "O people, your Lord is one and your father is one. All of you are from Adam, and Adam is from dust. There is no superiority of an Arab over a non-Arab, nor of a non-Arab over an Arab; nor of a white man over a black man, nor of a black man over a white man — except by taqwa (piety and God-consciousness). The most honoured among you in the sight of Allah is the one who is most righteous.\n\nEvery Muslim is a brother to every other Muslim, and all Muslims are one brotherhood. Nothing shall be lawful to a brother that belongs to his brother unless it is willingly given. Do not, therefore, do injustice to yourselves.",
      bn: "হে মানুষ, তোমাদের প্রভু এক এবং তোমাদের পিতা এক। তোমরা সকলে আদমের সন্তান, আর আদম মাটি থেকে সৃষ্ট। আরবের অনারবের উপর, অনারবের আরবের উপর, শ্বেতাঙ্গের কৃষ্ণাঙ্গের উপর অথবা কৃষ্ণাঙ্গের শ্বেতাঙ্গের উপর কোনো শ্রেষ্ঠত্ব নেই — একমাত্র তাকওয়া ব্যতীত। আল্লাহর কাছে তোমাদের মধ্যে সেই সর্বাধিক সম্মানিত, যে সর্বাধিক মুত্তাকী।\n\nপ্রত্যেক মুসলিম প্রত্যেক মুসলিমের ভাই; সব মুসলিম মিলে এক ভ্রাতৃত্ব। তোমার ভাইয়ের অনুমতি ছাড়া তার সম্পদ থেকে কোনো কিছু তোমার জন্য বৈধ নয়। অতএব নিজেদের প্রতি জুলুম করো না।",
    },
  },
  {
    title: {
      en: "The Two Weights — Qur’an and Sunnah",
      bn: "দুই ভার — কুরআন ও সুন্নাহ",
    },
    text: {
      en: "O people, no prophet or messenger will come after me, and no new faith will be born. Reason well, therefore, and understand my words which I convey to you. I am leaving behind me two things — the Qur’an and my Sunnah — and if you follow them you will never go astray.\n\nAll those who listen to me shall pass on my words to others, and those to others again; and may the last one understand my words better than those who listen to me directly. Be my witness, O Allah, that I have conveyed Your message to Your people.",
      bn: "হে মানুষ, আমার পর আর কোনো নবী বা রাসূল আসবে না, নতুন কোনো দ্বীনও আসবে না। অতএব ভালোভাবে বুঝে নাও যা আমি তোমাদের কাছে পৌঁছে দিচ্ছি। আমি তোমাদের কাছে দুটি জিনিস রেখে যাচ্ছি — কুরআন ও আমার সুন্নাহ — যদি তোমরা এ দুটিকে আঁকড়ে ধরো, কখনো পথভ্রষ্ট হবে না।\n\nযারা আমার কথা শুনছ, তারা যেন অনুপস্থিতদের কাছে পৌঁছে দাও; তারা আবার অন্যদের কাছে — এবং শেষ যিনি শুনবেন, তিনি হয়তো আমার সরাসরি শ্রোতার চেয়েও ভালো বুঝবেন। হে আল্লাহ, তুমি সাক্ষী থাকো — আমি তোমার বান্দাদের কাছে তোমার বার্তা পৌঁছে দিয়েছি।",
    },
  },
  {
    title: {
      en: "Perfection of the Religion",
      bn: "দ্বীনের পরিপূর্ণতা",
    },
    text: {
      en: "Then the Prophet ﷺ looked up to heaven and said three times, ‘O Allah, have I conveyed Your message?’ And the great crowd answered, ‘Indeed you have, O Messenger of Allah!’ At that moment Allah revealed the verse: ‘This day I have perfected for you your religion, and completed My favour upon you, and chosen for you Islam as your religion.’ (Qur’an 5:3)\n\nSo let those who are present convey this message to those who are absent. May the last one understand it better than those who heard me directly. And peace, mercy, and blessings of Allah be upon you all.",
      bn: "এরপর রাসূল ﷺ আকাশের দিকে তাকিয়ে তিনবার বললেন, ‘হে আল্লাহ, আমি কি তোমার বার্তা পৌঁছে দিয়েছি?’ বিশাল জনতা উত্তর দিল, ‘হ্যাঁ, হে আল্লাহর রাসূল!’ সে মুহূর্তেই আল্লাহ নাযিল করলেন: ‘আজ আমি তোমাদের জন্য তোমাদের দ্বীন পূর্ণ করলাম, তোমাদের উপর আমার নিয়ামত সম্পন্ন করলাম এবং তোমাদের জন্য ইসলামকে দ্বীন হিসেবে পছন্দ করলাম।’ (কুরআন ৫:৩)\n\nউপস্থিত ব্যক্তিরা যেন অনুপস্থিতদের কাছে এই বার্তা পৌঁছে দেয়। শেষ শ্রোতা যেন প্রথম শ্রোতার চেয়েও উত্তমরূপে বুঝতে পারে। আল্লাহর শান্তি, রহমত ও বরকত তোমাদের সকলের উপর বর্ষিত হোক।",
    },
  },
];

export const sermonLessons: Record<LangKey, { t: string; d: string }[]> = {
  en: [
    { t: "Sanctity of Life & Property", d: "The blood, wealth, and honour of every human are inviolable — an eternal law, not a tribal custom." },
    { t: "End of Racism", d: "No colour, tongue, or lineage grants superiority. Only God-consciousness raises one human above another." },
    { t: "Economic Justice", d: "Interest and exploitation are abolished; wealth must circulate through fair trade, not injustice." },
    { t: "Rights of Women", d: "Women are partners under divine trust, with rights over their husbands, wealth, and dignity." },
    { t: "Two Weights", d: "The Qur’an and the Sunnah are the two lights by which the ummah shall never stray." },
    { t: "Universal Message", d: "Those present must carry the message to those absent — the sermon still travels through every believer." },
  ],
  bn: [
    { t: "জীবন ও সম্পদের পবিত্রতা", d: "প্রত্যেক মানুষের রক্ত, সম্পদ ও সম্মান অলঙ্ঘনীয় — এটি চিরন্তন আইন, গোত্রীয় প্রথা নয়।" },
    { t: "বর্ণবাদের বিলুপ্তি", d: "রঙ, ভাষা বা বংশ শ্রেষ্ঠত্ব দেয় না; কেবল তাকওয়াই মানুষকে মানুষের উপর উত্তীর্ণ করে।" },
    { t: "অর্থনৈতিক ন্যায়বিচার", d: "সুদ ও শোষণ বাতিল; সম্পদ ন্যায্য বাণিজ্যে প্রবাহিত হবে, জুলুমে নয়।" },
    { t: "নারীর অধিকার", d: "নারী আল্লাহর আমানতে সঙ্গী — স্বামী, সম্পদ ও মর্যাদার উপর তাদের অধিকার আছে।" },
    { t: "দুই ভার", d: "কুরআন ও সুন্নাহ — এই দুটি আলোর ধারক উম্মাহ কখনো পথ হারাবে না।" },
    { t: "সার্বজনীন বার্তা", d: "উপস্থিতরা অনুপস্থিতদের কাছে পৌঁছাবে — এই খুতবা আজও প্রতিটি মুমিনের মধ্য দিয়ে পথ চলছে।" },
  ],
};

/* ───────────── Extended battle histories ───────────── */
export type BattleExtended = {
  key: string;
  image?: string;
  narrative: Record<LangKey, string[]>;
  keyFigures: Record<LangKey, string[]>;
  // Simple SVG map data: army positions on a 400×250 canvas
  map: {
    caption: Record<LangKey, string>;
    terrain: string; // svg path/rect for terrain
    muslim: { x: number; y: number; label: Record<LangKey, string> };
    enemy: { x: number; y: number; label: Record<LangKey, string> };
    features?: { x: number; y: number; r?: number; label: Record<LangKey, string>; color?: string }[];
    arrows?: { x1: number; y1: number; x2: number; y2: number; color?: string }[];
  };
};

export const battlesExtended: Record<string, BattleExtended> = {
  Badr: {
    key: "Badr",
    image: IMG.desert,
    narrative: {
      en: [
        "In the second year after Hijrah — Ramadan 624 CE — the Prophet ﷺ set out with roughly 313 companions, poorly armed and with only two horses and seventy camels, intending to intercept an unusually large Quraysh caravan led by Abu Sufyan. The caravan escaped, but Abu Jahl marched from Makkah with more than a thousand seasoned warriors, determined to crush the Muslims before they could grow.",
        "The armies met at the wells of Badr on the plain south-west of Madinah. On the advice of al-Hubab ibn al-Mundhir, the Muslims seized the wells and destroyed the others so that the enemy had no water. The Prophet ﷺ raised his hands through the night in the small palm-leaf shelter (‘arish) and wept: ‘O Allah, if this small band perishes, You shall not be worshipped on earth.’ Abu Bakr, seated behind him, held him and said, ‘Enough, Messenger of Allah — Allah will fulfil His promise to you.’",
        "The battle began with single combats in which ‘Ali, Hamzah, and ‘Ubaydah went forward and killed the Quraysh champions. Then the ranks clashed. Allah sent down angels — ‘a thousand angels one behind the other,’ says the Qur’an — and by evening 14 Muslims had been martyred while roughly 70 of the Quraysh chiefs lay dead, including Abu Jahl himself, and 70 more were taken as prisoners. It was, as the Qur’an named it, Yawm al-Furqan — the Day of Discrimination between truth and falsehood.",
      ],
      bn: [
        "হিজরতের দ্বিতীয় বছরে — রমজান ৬২৪ খ্রিস্টাব্দে — রাসূল ﷺ প্রায় ৩১৩ সাহাবী, মাত্র দুটি ঘোড়া ও সত্তরটি উট নিয়ে যাত্রা করলেন আবু সুফিয়ানের বিশাল কাফেলা প্রতিহত করতে। কাফেলা পালিয়ে গেল, কিন্তু আবু জাহল মক্কা থেকে এক হাজারেরও বেশি রণকুশল যোদ্ধা নিয়ে যাত্রা করল — ইসলামকে অঙ্কুরেই নিঃশেষ করতে।",
        "মদীনার দক্ষিণ-পশ্চিমে বদরের কূপগুলোর কাছে দুই বাহিনী মুখোমুখি হলো। হুবাব ইবনে মুনযির রাঃ এর পরামর্শে মুসলিমরা কূপগুলো নিজেদের দখলে নিলেন এবং বাকিগুলো বন্ধ করে দিলেন — যাতে শত্রুবাহিনী পানি না পায়। রাসূল ﷺ পাতার তৈরি ‘আরিশে সারারাত হাত তুলে কাঁদলেন: ‘হে আল্লাহ, যদি এই ছোট্ট দল আজ ধ্বংস হয়ে যায়, তবে পৃথিবীতে তোমার ইবাদত করবে না কেউ।’ আবু বকর রাঃ পেছন থেকে জড়িয়ে ধরে বললেন, ‘হে আল্লাহর রাসূল, যথেষ্ট — আল্লাহ তাঁর প্রতিশ্রুতি অবশ্যই পূরণ করবেন।’",
        "একক দ্বৈরথ দিয়ে যুদ্ধ শুরু হলো — আলী, হামযা ও উবায়দা রাঃ কুরাইশের বীরদের পরাস্ত করলেন। এরপর বাহিনী দুটির সংঘর্ষ। আল্লাহ পাঠালেন ফেরেশতা — কুরআনের ভাষায় ‘পরপর সজ্জিত হাজার ফেরেশতা’। সন্ধ্যার আগেই ১৪ জন সাহাবী শহীদ হলেন, আর কুরাইশের প্রায় ৭০ জন সরদার নিহত — যাদের মধ্যে আবু জাহলও ছিলেন — এবং ৭০ জন বন্দী। কুরআন একে বলেছে ‘ইয়াওমুল ফুরকান’ — সত্য-মিথ্যার নিষ্পত্তির দিন।",
      ],
    },
    keyFigures: {
      en: ["Prophet Muhammad ﷺ (commander)", "Abu Bakr al-Siddiq", "‘Umar ibn al-Khattab", "‘Ali ibn Abi Talib", "Hamzah ibn ‘Abd al-Muttalib", "al-Hubab ibn al-Mundhir (strategist)", "Enemy: Abu Jahl, ‘Utbah, Shaybah"],
      bn: ["রাসূল মুহাম্মদ ﷺ (সেনাপতি)", "আবু বকর সিদ্দীক রাঃ", "উমর ইবনে খাত্তাব রাঃ", "আলী ইবনে আবু তালিব রাঃ", "হামযা ইবনে আব্দুল মুত্তালিব রাঃ", "হুবাব ইবনে মুনযির রাঃ (কৌশলবিদ)", "শত্রু: আবু জাহল, উতবা, শায়বা"],
    },
    map: {
      caption: { en: "Muslim army secured the wells; Quraysh forced onto dry ground.", bn: "মুসলিমরা কূপগুলো দখলে নেন; কুরাইশ পানিহীন উঁচু জমিতে আটকে যায়।" },
      terrain: "M0 220 Q100 200 200 210 T400 220 L400 250 L0 250 Z",
      muslim: { x: 90, y: 150, label: { en: "Muslim army (313)", bn: "মুসলিম বাহিনী (৩১৩)" } },
      enemy: { x: 310, y: 90, label: { en: "Quraysh (~1000)", bn: "কুরাইশ (~১০০০)" } },
      features: [
        { x: 130, y: 180, r: 8, label: { en: "Wells of Badr", bn: "বদরের কূপ" }, color: "cyan" },
        { x: 165, y: 180, r: 6, label: { en: "", bn: "" }, color: "cyan" },
        { x: 200, y: 180, r: 6, label: { en: "", bn: "" }, color: "cyan" },
      ],
      arrows: [
        { x1: 120, y1: 155, x2: 260, y2: 110 },
        { x1: 300, y1: 110, x2: 170, y2: 155, color: "red" },
      ],
    },
  },
  Uhud: {
    key: "Uhud",
    image: IMG.uhud,
    narrative: {
      en: [
        "One year after Badr — Shawwal 625 CE — Quraysh returned with 3,000 warriors, 200 cavalry, and their women driving them on with drums and songs of vengeance. The Prophet ﷺ, on the counsel of the enthusiastic youth, marched out of Madinah with 1,000 men. On the road ‘Abdullah ibn Ubayy, the chief of the Munafiqun, defected with 300, leaving 700 believers to face the storm on the slopes of Mount Uhud.",
        "The Prophet ﷺ placed 50 archers under ‘Abdullah ibn Jubayr on the small hill later called Jabal al-Rumat — the Mount of Archers — with a strict order: ‘Do not leave this position even if you see us defeating them, even if you see birds carry away our flesh.’ The battle opened with the standards of Quraysh falling one after another. Muslim swords broke the Quraysh line and the Makkans fled toward their camp — victory seemed complete.",
        "Then the archers, believing the battle over, descended to collect the spoils. Khalid ibn al-Walid — not yet a Muslim, but the greatest cavalry commander of Arabia — saw the exposed rear and swept his horsemen around the hill. The Muslim ranks broke; 70 companions were martyred, among them Hamzah, the Lion of Allah. A rock struck the Prophet ﷺ, breaking his tooth and driving a link of his helmet into his cheek. Rumours of his death spread; Anas ibn al-Nadr charged crying, ‘I smell the fragrance of paradise beyond Uhud!’ The Muslims regrouped on the slopes; Quraysh withdrew without pressing their advantage — a bitter lesson written forever in the Qur’an: ‘Obey and do not dispute; Allah is with the patient.’",
      ],
      bn: [
        "বদরের ঠিক এক বছর পর — শাওয়াল ৬২৫ খ্রি. — কুরাইশ ৩০০০ যোদ্ধা, ২০০ অশ্বারোহী ও নারীদের প্রতিশোধের গানসহ ফিরে এল। যুবকদের আবেগপ্রবণ পরামর্শে রাসূল ﷺ ১০০০ যোদ্ধা নিয়ে মদীনা ছেড়ে বের হলেন। পথিমধ্যে মুনাফিক নেতা আব্দুল্লাহ ইবনে উবাই ৩০০ জনকে নিয়ে ফিরে গেল; মাত্র ৭০০ মুমিন উহুদ পাহাড়ের ঢালে দাঁড়ালেন ঝড়ের সামনে।",
        "রাসূল ﷺ আব্দুল্লাহ ইবনে জুবায়ের রাঃ এর নেতৃত্বে ৫০ জন তীরন্দাজকে ‘জাবাল আর-রুমাত’ — তীরন্দাজদের পাহাড়ে — মোতায়েন করলেন এবং কঠোর নির্দেশ দিলেন: ‘এই স্থান ত্যাগ করবে না, যদি দেখো আমরা জিতে যাচ্ছি — এমনকি পাখি আমাদের গোশত ছিঁড়ে নিয়ে যাচ্ছে — তবুও নয়।’ যুদ্ধ শুরু হলো, কুরাইশের পতাকা একের পর এক পড়ে যেতে থাকল, মুসলিম তলোয়ার তাদের সারি ভেঙে দিল — মক্কাবাসী পালাতে লাগল, বিজয় প্রায় পূর্ণ।",
        "তখন তীরন্দাজরা ভাবলেন যুদ্ধ শেষ, তাঁরা গনিমত সংগ্রহে নেমে এলেন। খালিদ ইবনে ওয়ালিদ — তখনও মুসলিম নন কিন্তু আরবের শ্রেষ্ঠ অশ্বারোহী সেনাপতি — অরক্ষিত পেছন দেখে পাহাড় ঘুরে আক্রমণ চালালেন। মুসলিম সারি ভেঙে গেল; ৭০ সাহাবী শহীদ হলেন — তাঁদের মধ্যে ছিলেন ‘আল্লাহর সিংহ’ হামযা রাঃ। এক পাথরের আঘাতে রাসূল ﷺ এর দাঁত ভেঙে যায়, শিরস্ত্রাণের কড়া গালে ঢুকে যায়। শহীদ হওয়ার গুজব ছড়ায়; আনাস ইবনে নাদর রাঃ চিৎকার করে বললেন, ‘উহুদের ওপাশ থেকে আমি জান্নাতের সুবাস পাচ্ছি!’ মুসলিমরা পুনরায় সংগঠিত হলেন; কুরাইশ ফায়দা তুলতে পারল না। কুরআন চিরদিনের জন্য শিক্ষা লিখে দিল — ‘আনুগত্য করো, বিরোধ করো না; আল্লাহ ধৈর্যশীলদের সাথে আছেন।’",
      ],
    },
    keyFigures: {
      en: ["Prophet Muhammad ﷺ", "Hamzah ibn ‘Abd al-Muttalib (martyred)", "Mus‘ab ibn ‘Umayr (martyred)", "‘Abdullah ibn Jubayr (archers commander, martyred)", "Enemy: Abu Sufyan, Khalid ibn al-Walid, Hind bint ‘Utbah"],
      bn: ["রাসূল মুহাম্মদ ﷺ", "হামযা ইবনে আব্দুল মুত্তালিব রাঃ (শহীদ)", "মুস‘আব ইবনে উমাইর রাঃ (শহীদ)", "আব্দুল্লাহ ইবনে জুবায়ের রাঃ (তীরন্দাজ প্রধান, শহীদ)", "শত্রু: আবু সুফিয়ান, খালিদ ইবনে ওয়ালিদ, হিন্দা"],
    },
    map: {
      caption: { en: "Archers on Jabal al-Rumat left post → Khalid’s cavalry swept the Muslim rear.", bn: "তীরন্দাজরা পদ ত্যাগ করলে খালিদ পিছন দিক দিয়ে আক্রমণ করেন।" },
      terrain: "M0 210 L60 210 L120 90 L180 210 L400 210 L400 250 L0 250 Z",
      muslim: { x: 210, y: 175, label: { en: "Muslim main line (700)", bn: "মুসলিম মূল সারি (৭০০)" } },
      enemy: { x: 320, y: 175, label: { en: "Quraysh (3000)", bn: "কুরাইশ (৩০০০)" } },
      features: [
        { x: 120, y: 100, r: 6, label: { en: "Archers hill", bn: "তীরন্দাজ পাহাড়" }, color: "gold" },
      ],
      arrows: [
        { x1: 320, y1: 160, x2: 220, y2: 160, color: "red" },
        { x1: 360, y1: 200, x2: 180, y2: 200, color: "red" },
        { x1: 120, y1: 120, x2: 200, y2: 170, color: "gold" },
      ],
    },
  },
  Khandaq: {
    key: "Khandaq",
    image: IMG.madinah,
    narrative: {
      en: [
        "In Shawwal of the fifth year of Hijrah — 627 CE — a confederate army the like of which Arabia had never seen marched on Madinah: 10,000 troops of Quraysh, Ghatafan, and their allies, secretly joined by the treaty-breaking Jewish tribe of Banu Qurayzah from inside the city. Against them stood barely 3,000 Muslims.",
        "The Persian companion Salman al-Farsi proposed what the Arabs had never done: dig a trench across the exposed northern approaches. For six days the Prophet ﷺ dug beside every man, sharing their hunger — tying stones to his own stomach against the pangs. When they struck a rock they could not break, he took the pickaxe and split it in three strokes; from each spark he prophesied the future conquests of Persia, Rome, and Yemen.",
        "The Confederates arrived and were stunned: the trench held them off for nearly a month. Cold winds tore at their tents. Nu‘aym ibn Mas‘ud, a new convert unknown to the enemy, sowed discord between Quraysh and Banu Qurayzah until neither trusted the other. Finally, on a bitter night, Allah sent a wind that overturned the enemy camp — pots, tents, and horses scattered. Abu Sufyan gave the order to retreat. The Prophet ﷺ said, ‘Now we shall march upon them and they shall never march upon us again’ — and from that day, the initiative in Arabia belonged to Islam.",
      ],
      bn: [
        "হিজরতের পঞ্চম বছরের শাওয়ালে — ৬২৭ খ্রি. — আরবে অকল্পনীয় এক মিত্রবাহিনী মদীনায় এল: কুরাইশ, গাতাফান ও তাদের মিত্র মিলে ১০,০০০ সৈন্য; শহরের ভেতর থেকে চুক্তিভঙ্গকারী বনু কুরাইজাও গোপনে যোগ দিল। বিপরীতে মাত্র ৩,০০০ মুসলিম।",
        "পারস্যের সাহাবী সালমান ফারসী রাঃ এমন এক প্রস্তাব দিলেন যা আরবরা কখনো করেনি — উত্তরের অরক্ষিত প্রান্তে খন্দক বা পরিখা খনন। ছয়দিন রাসূল ﷺ প্রতিটি সাহাবীর পাশে থেকে খনন করলেন, ক্ষুধায় পাথর বেঁধেছিলেন পেটে। এক শক্ত পাথর ভাঙা যাচ্ছিল না — তিনি নিজে কোদাল হাতে নিলেন; তিন আঘাতে পাথর ফেটে গেল, আর প্রতিটি স্ফুলিঙ্গে তিনি ভবিষ্যদ্বাণী করলেন পারস্য, রোম ও ইয়েমেন বিজয়ের।",
        "মিত্রবাহিনী এসে থমকে গেল — খন্দক প্রায় এক মাস তাদের আটকে রাখল। শীতের বাতাসে তাঁবু কাঁপল। শত্রুর কাছে অপরিচিত নব-মুসলিম নু‘আয়ম ইবনে মাস‘উদ রাঃ কুরাইশ ও বনু কুরাইজার মাঝে অবিশ্বাসের বীজ বপন করলেন। এক তীব্র রাতে আল্লাহ পাঠালেন ঝড় — শত্রুশিবিরের হাঁড়ি, তাঁবু, ঘোড়া উড়িয়ে দিলেন। আবু সুফিয়ান প্রত্যাহারের নির্দেশ দিল। রাসূল ﷺ বললেন, ‘এখন আমরা তাদের উপর অভিযান চালাব, তারা আর কখনো আমাদের উপর চালাতে পারবে না’ — সেদিন থেকে আরবের নেতৃত্ব ইসলামের হাতে।",
      ],
    },
    keyFigures: {
      en: ["Prophet Muhammad ﷺ", "Salman al-Farsi (strategist)", "‘Ali ibn Abi Talib (slew ‘Amr ibn ‘Abd Wudd)", "Nu‘aym ibn Mas‘ud (covert operations)"],
      bn: ["রাসূল মুহাম্মদ ﷺ", "সালমান ফারসী রাঃ (কৌশলবিদ)", "আলী রাঃ (আমর ইবনে আব্দ ওয়াদ্দকে বধ)", "নু‘আয়ম ইবনে মাস‘উদ রাঃ (গুপ্ত অভিযান)"],
    },
    map: {
      caption: { en: "Trench across the northern approaches held 10,000 confederates for ~27 days.", bn: "উত্তরের পরিখা ২৭ দিন ১০,০০০ মিত্রবাহিনীকে আটকে রাখে।" },
      terrain: "M0 130 L400 130 L400 250 L0 250 Z",
      muslim: { x: 200, y: 190, label: { en: "Madinah (3,000)", bn: "মদীনা (৩,০০০)" } },
      enemy: { x: 200, y: 60, label: { en: "Confederates (10,000)", bn: "মিত্রবাহিনী (১০,০০০)" } },
      features: [
        { x: 200, y: 130, r: 0, label: { en: "The Trench (Khandaq)", bn: "খন্দক" }, color: "gold" },
      ],
      arrows: [
        { x1: 200, y1: 80, x2: 200, y2: 120, color: "red" },
        { x1: 180, y1: 80, x2: 180, y2: 120, color: "red" },
        { x1: 220, y1: 80, x2: 220, y2: 120, color: "red" },
      ],
    },
  },
  Khaybar: {
    key: "Khaybar",
    image: IMG.desert,
    narrative: {
      en: [
        "In the seventh year of Hijrah, after the Treaty of Hudaybiyyah secured a truce with Quraysh, the Prophet ﷺ turned to Khaybar — an oasis of eight fortresses 150 km north of Madinah, whose Jewish chieftains had funded and organized the Confederate assault against Madinah. He marched with 1,600 believers under the banner of ‘Ali ibn Abi Talib, whom he described that morning as ‘a man who loves Allah and His Messenger, and whom Allah and His Messenger love.’",
        "The fortresses fell one after another — Na‘im, al-Qamus, al-Watih. When the great fortress of al-Qamus resisted, ‘Ali advanced with an eye disease so severe he could barely see; the Prophet ﷺ applied his own saliva to ‘Ali’s eyes and it healed instantly. ‘Ali tore off the gate of the fortress and used it as a shield — a feat later companions could not lift with eight men.",
        "The Jewish tribes surrendered; the Prophet ﷺ, rather than expelling them, granted them the fields to cultivate under a share-cropping treaty — half the produce for the Muslims. It was the first time in history a conquered people retained their land and religion under a fair, contractual arrangement.",
      ],
      bn: [
        "হিজরতের সপ্তম বছর, হুদায়বিয়ার সন্ধিতে কুরাইশের সাথে অস্ত্রবিরতি নিশ্চিত হওয়ার পর রাসূল ﷺ যাত্রা করলেন খায়বারের দিকে — মদীনার ১৫০ কি.মি. উত্তরে আটটি দুর্গের এক মরুদ্যান, যার ইহুদি সরদাররা মদীনার বিরুদ্ধে মিত্রবাহিনীর জোট গঠনে অর্থ ও নেতৃত্ব দিয়েছিল। ১৬০০ সাহাবী নিয়ে তিনি রওনা হলেন, পতাকা তুলে দিলেন আলী রাঃ এর হাতে — তাঁকে বলেছিলেন, ‘এমন এক ব্যক্তি যে আল্লাহ ও তাঁর রাসূলকে ভালোবাসে, এবং আল্লাহ ও তাঁর রাসূল যাকে ভালোবাসেন।’",
        "একে একে পতন হলো নাঈম, কামুস, ওয়াতিহ দুর্গের। যখন কামুস প্রতিরোধ করছিল, আলী রাঃ চোখের গুরুতর অসুখে প্রায় দেখতেই পাচ্ছিলেন না — রাসূল ﷺ নিজের মুখের লালা তাঁর চোখে লাগিয়ে দিলেন, সাথে সাথেই সুস্থ হয়ে গেলেন। আলী রাঃ দুর্গের দরজা উপড়ে ঢাল বানিয়ে যুদ্ধ করলেন — পরে যা আট সাহাবী মিলেও তুলতে পারেননি।",
        "ইহুদি গোত্রগুলো আত্মসমর্পণ করল; রাসূল ﷺ তাদের বহিষ্কার না করে জমি চাষের অনুমতি দিলেন — উৎপাদনের অর্ধেক মুসলিমদের প্রাপ্য। ইতিহাসে প্রথমবার পরাজিত জাতি ন্যায্য চুক্তির অধীনে নিজেদের ভূমি ও ধর্ম রক্ষা করে বাস করার সুযোগ পেল।",
      ],
    },
    keyFigures: {
      en: ["Prophet Muhammad ﷺ", "‘Ali ibn Abi Talib (standard-bearer)", "Abu Bakr, ‘Umar (earlier attempts)", "Enemy: Marhab, Kinana ibn al-Rabi‘"],
      bn: ["রাসূল মুহাম্মদ ﷺ", "আলী ইবনে আবু তালিব রাঃ (পতাকাবাহী)", "আবু বকর, উমর রাঃ (পূর্ববর্তী প্রচেষ্টা)", "শত্রু: মারহাব, কিনানা"],
    },
    map: {
      caption: { en: "Sequential sieges of eight fortresses; ‘Ali took al-Qamus.", bn: "আটটি দুর্গের ক্রমিক অবরোধ; আলী রাঃ কামুস দুর্গ জয় করেন।" },
      terrain: "M0 220 L400 220 L400 250 L0 250 Z",
      muslim: { x: 60, y: 175, label: { en: "Muslim camp", bn: "মুসলিম শিবির" } },
      enemy: { x: 320, y: 175, label: { en: "Khaybar", bn: "খায়বার" } },
      features: [
        { x: 250, y: 150, r: 8, label: { en: "Na‘im", bn: "নাঈম" }, color: "gold" },
        { x: 290, y: 130, r: 10, label: { en: "al-Qamus", bn: "কামুস" }, color: "gold" },
        { x: 330, y: 155, r: 8, label: { en: "al-Watih", bn: "ওয়াতিহ" }, color: "gold" },
      ],
      arrows: [{ x1: 90, y1: 170, x2: 240, y2: 155 }],
    },
  },
  Mutah: {
    key: "Mutah",
    image: IMG.desert,
    narrative: {
      en: [
        "In Jumada al-Ula of the eighth year of Hijrah, the Prophet ﷺ sent his envoy al-Harith ibn ‘Umayr to the Ghassanid governor of Busra. The governor Shurahbil ibn ‘Amr murdered him — a violation of every sacred custom. The Prophet ﷺ dispatched an army of 3,000 under Zayd ibn Harithah, saying, ‘If Zayd falls, then Ja‘far; if Ja‘far falls, then ‘Abdullah ibn Rawahah.’",
        "At Mu‘tah, in modern Jordan, the small Muslim force met a Byzantine and Ghassanid army estimated at over 100,000. Zayd fell holding the standard; Ja‘far took it, and when both his arms were severed, Allah granted him ‘two wings with which he flies in paradise’ — the Muslims called him thereafter Ja‘far al-Tayyar. ‘Abdullah ibn Rawahah took the standard and was martyred. The banner then passed to Khalid ibn al-Walid — recently converted after Hudaybiyyah — who, in his own words, ‘broke nine swords that day’.",
        "Under Khalid’s masterful rotation of his ranks by night, the enemy woke to what looked like fresh Muslim reinforcements and hesitated. Khalid extracted the entire army back to Madinah with minimal loss — a strategic withdrawal so brilliant that the Prophet ﷺ named him thereafter Sayfullah — the Sword of Allah.",
      ],
      bn: [
        "হিজরতের অষ্টম বছরের জুমাদাল উলায় রাসূল ﷺ তাঁর দূত হারিস ইবনে উমাইর রাঃ কে বুসরার গাসসানি গভর্নরের কাছে পাঠান। গভর্নর শুরাহবিল ইবনে আমর তাঁকে হত্যা করে — সব পবিত্র রীতির লঙ্ঘন। রাসূল ﷺ ৩,০০০ সৈন্যের বাহিনী পাঠালেন যায়েদ ইবনে হারিসা রাঃ এর নেতৃত্বে, বলে দিলেন — ‘যায়েদ শহীদ হলে জা‘ফর, জা‘ফর শহীদ হলে আব্দুল্লাহ ইবনে রাওয়াহা।’",
        "বর্তমান জর্ডানের মূতায় ছোট্ট মুসলিম বাহিনী মুখোমুখি হলো বাইজেন্টাইন ও গাসসানি মিলে অনুমানিক এক লাখেরও বেশি সৈন্যের। যায়েদ রাঃ পতাকা ধরে শহীদ হলেন; জা‘ফর রাঃ পতাকা তুললেন — দুই হাত কেটে যাওয়ার পরও পতাকা বহন করে শহীদ হলেন। আল্লাহ তাঁকে ‘দুটি ডানা’ দিলেন — যা দিয়ে তিনি জান্নাতে ওড়েন; তখন থেকে তিনি ‘জা‘ফর তাইয়ার’। আব্দুল্লাহ রাঃ ও শহীদ হলেন। পতাকা তুলে নিলেন খালিদ ইবনে ওয়ালিদ রাঃ — তাঁর নিজের ভাষায়, ‘সেদিন আমার হাতে নয়টি তলোয়ার ভেঙেছি।’",
        "রাত্রে বাহিনী ঘুরিয়ে-ফিরিয়ে সাজানোর কৌশলে সকালে শত্রু ভাবল নতুন কুমক এসেছে — দ্বিধায় পড়ে গেল। খালিদ রাঃ সমস্ত বাহিনী ন্যূনতম ক্ষতিতে মদীনায় ফিরিয়ে আনলেন। এই কৌশলী প্রত্যাহারই তাঁকে দিল ‘সাইফুল্লাহ’ — আল্লাহর তলোয়ার — উপাধি।",
      ],
    },
    keyFigures: {
      en: ["Zayd ibn Harithah (martyred)", "Ja‘far al-Tayyar (martyred)", "‘Abdullah ibn Rawahah (martyred)", "Khalid ibn al-Walid (final commander)"],
      bn: ["যায়েদ ইবনে হারিসা রাঃ (শহীদ)", "জা‘ফর তাইয়ার রাঃ (শহীদ)", "আব্দুল্লাহ ইবনে রাওয়াহা রাঃ (শহীদ)", "খালিদ ইবনে ওয়ালিদ রাঃ (চূড়ান্ত সেনাপতি)"],
    },
    map: {
      caption: { en: "3,000 Muslims vs ~100,000 Byzantines; Khalid’s night rotation enabled withdrawal.", bn: "৩,০০০ মুসলিম বনাম ~১ লক্ষ বাইজেন্টাইন; খালিদের রাত্রিকালীন কৌশলে প্রত্যাহার।" },
      terrain: "M0 220 L400 220 L400 250 L0 250 Z",
      muslim: { x: 100, y: 175, label: { en: "Muslims (3,000)", bn: "মুসলিম (৩,০০০)" } },
      enemy: { x: 310, y: 130, label: { en: "Byzantine (~100,000)", bn: "বাইজেন্টাইন (~১ লক্ষ)" } },
      arrows: [
        { x1: 280, y1: 150, x2: 140, y2: 170, color: "red" },
        { x1: 140, y1: 190, x2: 90, y2: 200, color: "gold" },
      ],
    },
  },
  Hunayn: {
    key: "Hunayn",
    image: IMG.desert,
    narrative: {
      en: [
        "Two weeks after the peaceful conquest of Makkah, in Shawwal 630 CE, the tribes of Hawazin and Thaqif — 20,000 warriors under Malik ibn ‘Awf — gathered in the valley of Hunayn to strike at the emerging power of Islam before their turn came. The Prophet ﷺ marched out with 12,000 believers — the largest Muslim army yet — of whom 2,000 were new converts fresh from the conquest.",
        "Some of the young men, dazzled by numbers, said aloud, ‘We shall not be defeated today for want of numbers!’ Their words were tested. As the Muslim vanguard entered the narrow ravines of Hunayn at dawn, the archers of Hawazin, hidden on the heights, unleashed a rain of arrows. The Muslim ranks broke and fled — the whole army streamed back except a handful around the Prophet ﷺ, who did not move. He stood on his white mule crying, ‘I am the Prophet, no falsehood! I am the son of ‘Abd al-Muttalib!’",
        "‘Abbas, his uncle, was ordered to call the Ansar and the People of the Tree by name. As his voice — ‘O people of Bay‘at al-Ridwan!’ — rolled through the valley, the Muslims turned back like a flood. By midday the enemy was scattered and the vast spoils of Hunayn were his to distribute. The Qur’an itself commented: ‘When your great numbers pleased you but availed you nothing, and the earth for all its vastness constrained you, and you turned your backs in retreat — then Allah sent down His tranquillity upon His Messenger and upon the believers, and sent down forces you did not see.’ (9:25–26)",
      ],
      bn: [
        "মক্কা বিজয়ের মাত্র দু’সপ্তাহ পর, শাওয়াল ৬৩০ খ্রি. — হাওয়াজিন ও সাকীফ গোত্র মালিক ইবনে আউফের নেতৃত্বে ২০,০০০ যোদ্ধা নিয়ে হুনাইন উপত্যকায় জড়ো হলো — উদীয়মান ইসলামকে থামাতে। রাসূল ﷺ ১২,০০০ সাহাবী নিয়ে বের হলেন — এযাবৎ বৃহত্তম মুসলিম বাহিনী — যাদের ২,০০০ ছিলেন সদ্য মুসলিম।",
        "কিছু যুবক সংখ্যা দেখে বলে ফেলল, ‘আজ আমরা সংখ্যার অভাবে হারব না!’ ভোরে যখন মুসলিম অগ্রবাহিনী হুনাইনের সংকীর্ণ গিরিপথে প্রবেশ করছিল, উপরে লুকিয়ে থাকা হাওয়াজিনের তীরন্দাজরা তীরবৃষ্টি শুরু করল। সারি ভেঙে গেল, পুরো বাহিনী পালাতে লাগল — কেবল হাতেগোনা সাহাবী রাসূল ﷺ এর চারপাশে অটল। তিনি সাদা খচ্চরের উপর দাঁড়িয়ে চিৎকার করলেন, ‘আমিই নবী, মিথ্যা নই! আমি আব্দুল মুত্তালিবের বংশধর!’",
        "চাচা আব্বাস রাঃ কে নির্দেশ দিলেন — আনসার ও ‘বায়াতুর রিদওয়ানের সাহাবীদের’ নাম ধরে ডাকতে। ‘হে বায়াতুর রিদওয়ানের সাথীরা!’ — এই ডাক উপত্যকায় ছড়িয়ে পড়ল, মুসলিমরা বন্যার মতো ফিরে এল। দুপুরের মধ্যে শত্রু ছত্রভঙ্গ, বিশাল গনিমত তাঁর হাতে। কুরআন নিজেই মন্তব্য করল: ‘যখন তোমাদের সংখ্যা তোমাদের গর্বিত করল কিন্তু কাজে এল না, ভূমি সঙ্কীর্ণ হয়ে গেল, তোমরা পিছু হটলে — তখন আল্লাহ তাঁর রাসূল ও মুমিনদের উপর প্রশান্তি নাযিল করলেন এবং এমন বাহিনী পাঠালেন যা তোমরা দেখনি।’ (৯:২৫-২৬)",
      ],
    },
    keyFigures: {
      en: ["Prophet Muhammad ﷺ", "‘Abbas ibn ‘Abd al-Muttalib (call to rally)", "‘Ali, Abu Sufyan ibn al-Harith (stood firm)", "Enemy: Malik ibn ‘Awf"],
      bn: ["রাসূল মুহাম্মদ ﷺ", "আব্বাস ইবনে আব্দুল মুত্তালিব রাঃ (ডাক)", "আলী রাঃ, আবু সুফিয়ান ইবনুল হারিস রাঃ (অটল)", "শত্রু: মালিক ইবনে আউফ"],
    },
    map: {
      caption: { en: "Hawazin archers ambushed from ravine heights; the Prophet ﷺ rallied the army.", bn: "গিরিপথের উপরে হাওয়াজিন তীরন্দাজদের অতর্কিত আক্রমণ; রাসূল ﷺ বাহিনীকে পুনঃসংগঠিত করেন।" },
      terrain: "M0 210 L120 210 L160 90 L200 210 L240 90 L280 210 L400 210 L400 250 L0 250 Z",
      muslim: { x: 200, y: 175, label: { en: "Muslims (12,000)", bn: "মুসলিম (১২,০০০)" } },
      enemy: { x: 200, y: 60, label: { en: "Hawazin (20,000)", bn: "হাওয়াজিন (২০,০০০)" } },
      arrows: [
        { x1: 160, y1: 100, x2: 190, y2: 170, color: "red" },
        { x1: 240, y1: 100, x2: 210, y2: 170, color: "red" },
      ],
    },
  },
  Tabuk: {
    key: "Tabuk",
    image: IMG.desert,
    narrative: {
      en: [
        "In the burning summer of Rajab, 9 AH / 630 CE, word reached Madinah of a vast Byzantine mobilization on the northern frontier. Against all norms of Arab warfare — which paused in the hottest months — the Prophet ﷺ openly declared his objective, called for maximum voluntary sacrifice, and marched with 30,000 believers across 700 km of scorching sand to Tabuk.",
        "‘Uthman ibn ‘Affan equipped a third of the army from his own wealth; ‘Umar brought half his household; Abu Bakr brought everything he had. Some who stayed behind wept — the ‘Weepers’ — because they had no mount to bring. Three sincere companions who lingered — Ka‘b ibn Malik, Hilal, and Murarah — were later placed under a fifty-day social boycott by the Prophet ﷺ, until the Qur’an itself announced their forgiveness (Surah al-Tawbah 118).",
        "At Tabuk no army awaited them; the Byzantine muster had dissolved. The Prophet ﷺ signed treaties with the border princes — the Christian Yuhanna of Ayla, the people of Jarba’ and Adhruh — and returned. It was the last expedition he led; from that point forward, the entire Arabian peninsula — from Yemen to the Syrian marches — bowed to the message of Tawhid. Preparation and sincerity, not battle, had won a continent.",
      ],
      bn: [
        "৯ম হিজরির রজবের প্রচণ্ড গ্রীষ্মে খবর এল উত্তরে বাইজেন্টাইনদের বিশাল সৈন্য সমাবেশের। আরবের যুদ্ধরীতির বিপরীতে — যেখানে গ্রীষ্মে যুদ্ধ স্থগিত থাকে — রাসূল ﷺ প্রকাশ্যে লক্ষ্য ঘোষণা করলেন, স্বেচ্ছায় সর্বোচ্চ ত্যাগের আহ্বান জানালেন, এবং ৩০,০০০ সাহাবী নিয়ে ৭০০ কি.মি. দগ্ধ মরুভূমি পাড়ি দিয়ে তাবুক অভিমুখে যাত্রা করলেন।",
        "উসমান রাঃ নিজের সম্পদ থেকে বাহিনীর এক-তৃতীয়াংশের ব্যবস্থা করলেন; উমর রাঃ ঘরের অর্ধেক এনে দিলেন; আবু বকর রাঃ যা ছিল সব দিয়ে দিলেন। যারা যেতে পারলেন না, তাঁরা কাঁদলেন — ‘বাক্কাউন’। তিন খাঁটি সাহাবী কা‘ব ইবনে মালিক, হিলাল ও মুরারাহ রাঃ যারা দেরি করেছিলেন — তাঁদের ৫০ দিনের সামাজিক বয়কট চলল, শেষে কুরআন তাঁদের ক্ষমার ঘোষণা দিল (সূরা তাওবা ১১৮)।",
        "তাবুকে কোনো বাহিনী অপেক্ষমাণ ছিল না — বাইজেন্টাইনদের সমাবেশ ভেঙে পড়েছিল। রাসূল ﷺ সীমান্তের খ্রিস্টান রাজপুত্র আইলার ইউহান্না, জারবা’ ও আদরুহের জনগণের সাথে চুক্তি করলেন এবং ফিরে এলেন। এটাই তাঁর নেতৃত্বাধীন শেষ অভিযান — এরপর ইয়েমেন থেকে সিরিয়া সীমান্ত পর্যন্ত সমগ্র আরব উপদ্বীপ তাওহীদের সামনে নত হলো। প্রস্তুতি ও ইখলাস — যুদ্ধ ছাড়াই — জিতে নিল একটি মহাদেশ।",
      ],
    },
    keyFigures: {
      en: ["Prophet Muhammad ﷺ", "‘Uthman ibn ‘Affan (funded a third of army)", "Abu Bakr, ‘Umar", "‘Ali (left in charge of Madinah)"],
      bn: ["রাসূল মুহাম্মদ ﷺ", "উসমান রাঃ (এক-তৃতীয়াংশ ব্যয়ভার)", "আবু বকর, উমর রাঃ", "আলী রাঃ (মদীনায় দায়িত্বপ্রাপ্ত)"],
    },
    map: {
      caption: { en: "700 km summer march; no battle — treaties with border princes.", bn: "৭০০ কি.মি. গ্রীষ্মকালীন অভিযান; যুদ্ধ হয়নি — সীমান্তে চুক্তি।" },
      terrain: "M0 220 L400 220 L400 250 L0 250 Z",
      muslim: { x: 80, y: 175, label: { en: "Madinah", bn: "মদীনা" } },
      enemy: { x: 340, y: 130, label: { en: "Tabuk / Byzantines", bn: "তাবুক / বাইজেন্টাইন" } },
      arrows: [{ x1: 110, y1: 170, x2: 310, y2: 145 }],
    },
  },
};

/* map order used in Battles UI to look up extended data by index */
export const battleOrder = ["Badr", "Uhud", "Khandaq", "Khaybar", "Mutah", "Makkah-Conquest", "Hunayn", "Tabuk"] as const;
