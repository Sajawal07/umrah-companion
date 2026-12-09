window.MahiData = window.MahiData || {};

window.MahiData.duaCategories = [
  { id: 'all', en: 'All duas', ur: 'تمام دعائیں' },
  { id: 'favourites', en: 'My favourites', ur: 'پسندیدہ دعائیں' },
  { id: 'travel', en: 'Travel', ur: 'سفر' },
  { id: 'ihram', en: 'Miqat & Ihram', ur: 'میقات اور احرام' },
  { id: 'talbiyah', en: 'Talbiyah', ur: 'تلبیہ' },
  { id: 'masjid', en: 'Entering & leaving Masjid', ur: 'مسجد میں آنے جانے کی دعائیں' },
  { id: 'haram', en: 'Masjid al-Haram & Zamzam', ur: 'مسجد الحرام اور زمزم' },
  { id: 'tawaf', en: 'Tawaf & Maqam Ibrahim', ur: 'طواف اور مقامِ ابراہیم' },
  { id: 'sai', en: 'Sa’i (Safa & Marwah)', ur: 'سعی (صفا و مروہ)' },
  { id: 'quran', en: 'Qur’anic duas', ur: 'قرآنی دعائیں' },
  { id: 'adhkar', en: 'Morning & evening', ur: 'صبح و شام کے اذکار' },
  { id: 'forgiveness', en: 'Forgiveness & repentance', ur: 'مغفرت و توبہ' },
  { id: 'health', en: 'Health & protection', ur: 'صحت و حفاظت' },
  { id: 'parents', en: 'Parents & family', ur: 'والدین و اہل خانہ' },
  { id: 'ziyarat', en: 'Cemetery greeting', ur: 'قبرستان کا سلام' }
];

window.MahiData.duas = [
  {
    id: 'travel-leaving-home', category: 'travel', ruling: 'sunnah',
    title: { en: 'When leaving home', ur: 'گھر سے نکلنے کی دعا' },
    arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    roman: 'Bismillaah, tawakkaltu ‘alallaah, laa hawla wa laa quwwata illaa billaah.',
    urdu: 'اللہ کے نام سے، میں نے اللہ پر بھروسہ کیا، اور (نیکی کی) طاقت اور (گناہ سے بچنے کی) قوت اللہ ہی کی مدد سے ہے۔',
    english: 'In the name of Allah, I place my trust in Allah; there is no might or power except with Allah.',
    ref: 'Sunan Abi Dawud 5095; Jami‘ al-Tirmidhi 3426',
    note: { en: 'Sunnah supplication when stepping out of the home (some narrations add “wa” before “laa hawla”).', ur: 'گھر سے نکلتے وقت کی مسنون دعا (بعض روایات میں لا حول سے پہلے ”و“ بھی منقول ہے)۔' }
  },
  {
    id: 'travel-vehicle', category: 'travel', ruling: 'sunnah', featured: true,
    title: { en: 'When boarding a vehicle', ur: 'سواری پر بیٹھنے کی دعا' },
    arabic: 'بِسْمِ اللَّهِ، الْحَمْدُ لِلَّهِ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    roman: 'Bismillaah, Alhamdu lillaah. Subhaanal-ladhee sakhkhara lanaa haadhaa wa maa kunnaa lahu muqrineen, wa innaa ilaa Rabbinaa lamunqaliboon.',
    urdu: 'اللہ کے نام سے، تمام تعریف اللہ کے لیے ہے۔ پاک ہے وہ ذات جس نے اس (سواری) کو ہمارے قابو میں کر دیا، ورنہ ہم اسے قابو میں نہ کر سکتے، اور بے شک ہم اپنے رب ہی کی طرف لوٹ کر جانے والے ہیں۔',
    english: 'In the name of Allah, all praise is for Allah. Glory to Him who has subjected this to us, and we could never have it by our efforts. Surely, to our Lord we will return.',
    ref: 'Qur’an 43:13–14; Sunan Abi Dawud 2602; Sahih Muslim 1342',
    note: { en: 'In Sahih Muslim 1342, the Prophet ﷺ also said “Allahu Akbar” three times before reciting this verse and the travel dua below.', ur: 'صحیح مسلم 1342 میں سواری پر بیٹھ کر تین مرتبہ ”اللہ اکبر“ کہنے اور پھر یہ آیت و سفر کی دعا پڑھنے کا ذکر ہے۔' }
  },
  {
    id: 'travel-righteousness', category: 'travel', ruling: 'sunnah',
    title: { en: 'Complete Prophetic travel dua', ur: 'سفر کی مکمل مسنون دعا' },
    arabic: 'اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا، وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ',
    roman: 'Allaahumma innaa nas’aluka fee safarinaa haadhal-birra wat-taqwaa, wa minal-‘amali maa tardaa. Allaahumma hawwin ‘alaynaa safaranaa haadhaa watwi ‘annaa bu‘dah. Allaahumma Antas-Saahibu fis-safari wal-Khaleefatu fil-ahl. Allaahumma innee a‘oodhu bika min wa‘thaa’is-safari wa ka’aabatil-manzari wa soo’il-munqalabi fil-maali wal-ahl.',
    urdu: 'اے اللہ! ہم تجھ سے اس سفر میں نیکی، تقویٰ اور ایسے عمل کا سوال کرتے ہیں جس سے تو راضی ہو۔ اے اللہ! ہمارے لیے یہ سفر آسان فرما اور اس کی دوری کو سمیٹ دے۔ اے اللہ! تو ہی سفر میں ساتھی اور گھر والوں کا نگہبان ہے۔ اے اللہ! میں سفر کی مشقت، غمگین منظر اور مال و اہل میں بری واپسی سے تیری پناہ مانگتا ہوں (یا مانگتی ہوں)۔',
    english: 'O Allah, we ask You in this journey of ours for righteousness, piety and deeds that please You. O Allah, make this journey easy for us and shorten its distance. O Allah, You are the Companion in the journey and the Guardian over the family. O Allah, I seek refuge in You from the hardship of travel, a sorrowful sight, and an evil return in wealth and family.',
    ref: 'Sahih Muslim 1342'
  },
  {
    id: 'travel-return', category: 'travel', ruling: 'sunnah',
    title: { en: 'Words for a returning traveller', ur: 'سفر سے واپسی کے کلمات' },
    arabic: 'آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ',
    roman: 'Aayiboona, taa’iboona, ‘aabidoona, li-Rabbinaa haamidoon.',
    urdu: 'ہم لوٹنے والے، توبہ کرنے والے، عبادت کرنے والے اور اپنے رب کی حمد کرنے والے ہیں۔',
    english: 'We are returning, repenting, worshipping and praising our Lord.',
    ref: 'Sahih Muslim 1342, 1344'
  },
  {
    id: 'ihram-niyyah', category: 'ihram', ruling: 'sunnah', featured: true,
    title: { en: 'Ihram intention (Niyyah) for Umrah', ur: 'احرام اور عمرے کی نیت' },
    arabic: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً',
    roman: 'Labbayka Allaahumma ‘Umratan.',
    urdu: 'اے اللہ! میں عمرے کے لیے حاضر ہوں۔',
    english: 'Here I am, O Allah, for Umrah.',
    ref: 'Sunan Abi Dawud 1794; see Sahih al-Bukhari 1556 & Sahih Muslim 1251 on entering Ihram for Umrah',
    note: { en: 'The essential pillar (rukn/shart) is the sincere intention in the heart at the Miqat. Saying these words aloud expresses that intention and begins the state of Ihram.', ur: 'اصل رکن و شرط میقات پر دل میں عمرے کی سچی نیت ہے۔ زبان سے یہ کلمات کہنا اس نیت کا اظہار ہے اور اس سے احرام شروع ہوتا ہے۔' }
  },
  {
    id: 'ihram-ishtirat', category: 'ihram', ruling: 'recommended',
    title: { en: 'Optional conditional Ihram (Ishtirat)', ur: 'اختیاری شرطِ احرام (اشتراط)' },
    arabic: 'اللَّهُمَّ مَحِلِّي حَيْثُ حَبَسْتَنِي',
    roman: 'Allaahumma mahillee haythu habastanee.',
    urdu: 'اے اللہ! جہاں تو مجھے روک دے وہی میرے حلال ہونے (احرام کھولنے) کی جگہ ہے۔',
    english: 'O Allah, my place of exiting Ihram is wherever You prevent me from continuing.',
    ref: 'Sahih al-Bukhari 5089; Sahih Muslim 1207 (wording in Sunan al-Tirmidhi 941 & Sunan al-Nasa’i 2762)',
    note: { en: 'Optional: only used when a pilgrim genuinely fears an illness, injury or legal barrier may prevent completing Umrah. Scholars differ on whether Ishtirat is advised without a specific fear; ask a qualified scholar.', ur: 'اختیاری عمل: جب کسی کو واقعی بیماری، تکلیف یا رکاوٹ کی وجہ سے عمرہ مکمل نہ کر پانے کا اندیشہ ہو تو نیت کے ساتھ یہ شرط لگاتے ہیں۔ عام حالات میں اس کے استحباب میں فقہی اختلاف ہے؛ عالم سے پوچھیں۔' }
  },
  {
    id: 'talbiyah-main', category: 'talbiyah', ruling: 'sunnah', featured: true,
    title: { en: 'The Talbiyah', ur: 'تلبیہ' },
    arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
    roman: 'Labbayka Allaahumma labbayk. Labbayka laa shareeka laka labbayk. Innal-hamda wan-ni‘mata laka wal-mulk, laa shareeka lak.',
    urdu: 'میں حاضر ہوں، اے اللہ میں حاضر ہوں۔ میں حاضر ہوں، تیرا کوئی شریک نہیں، میں حاضر ہوں۔ بے شک تمام تعریف، نعمت اور بادشاہی تیرے ہی لیے ہے۔ تیرا کوئی شریک نہیں۔',
    english: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Surely all praise, grace and sovereignty belong to You. You have no partner.',
    ref: 'Sahih al-Bukhari 1549; Sahih Muslim 1184',
    note: { en: 'Sunnah from Ihram until beginning Tawaf. Men recite moderately aloud without disturbing others; women recite softly so only they hear themselves.', ur: 'احرام سے طواف شروع کرنے تک پڑھنا سنت ہے۔ مرد اعتدال سے بلند آواز میں پڑھیں مگر دوسروں کو تکلیف نہ دیں؛ خواتین اتنی آہستہ آواز میں پڑھیں کہ صرف خود سن سکیں۔' }
  },
  {
    id: 'masjid-enter', category: 'masjid', ruling: 'sunnah',
    title: { en: 'Upon entering a mosque (including Masjid al-Haram)', ur: 'مسجد (بشمول مسجد الحرام) میں داخل ہونے کی دعا' },
    arabic: 'بِسْمِ اللَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    roman: 'Bismillaah, was-salaatu was-salaamu ‘alaa Rasoolillaah. Allaahummaf-tah lee abwaaba rahmatik.',
    urdu: 'اللہ کے نام سے، اور اللہ کے رسول ﷺ پر رحمت و سلامتی ہو۔ اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔',
    english: 'In the name of Allah, and peace and blessings be upon the Messenger of Allah. O Allah, open for me the doors of Your mercy.',
    ref: 'Sahih Muslim 713; Sunan Abi Dawud 465; Sunan Ibn Majah 771',
    note: { en: 'Step in with the right foot first calmly and with reverence.', ur: 'سکون اور ادب کے ساتھ پہلے دایاں قدم رکھ کر داخل ہوں۔' }
  },
  {
    id: 'masjid-leave', category: 'masjid', ruling: 'sunnah',
    title: { en: 'Upon leaving a mosque', ur: 'مسجد سے نکلنے کی دعا' },
    arabic: 'بِسْمِ اللَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    roman: 'Bismillaah, was-salaatu was-salaamu ‘alaa Rasoolillaah. Allaahumma innee as’aluka min fadlik.',
    urdu: 'اللہ کے نام سے، اور اللہ کے رسول ﷺ پر رحمت و سلامتی ہو۔ اے اللہ! میں تجھ سے تیرے فضل کا سوالی ہوں۔',
    english: 'In the name of Allah, and peace and blessings be upon the Messenger of Allah. O Allah, I ask You from Your bounty.',
    ref: 'Sahih Muslim 713; Sunan Ibn Majah 771',
    note: { en: 'Step out with the left foot first.', ur: 'مسجد سے نکلتے وقت پہلے بایاں قدم باہر رکھیں۔' }
  },
  {
    id: 'haram-seeing-kaaba', category: 'haram', ruling: 'general',
    title: { en: 'Upon seeing the Kaaba (personal dua)', ur: 'کعبہ شریف پر پہلی نظر (ذاتی دعا)' },
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    roman: 'Rabbanaa aatinaa fid-dunyaa hasanatan wa fil-aakhirati hasanatan wa qinaa ‘adhaaban-naar.',
    urdu: 'اے ہمارے رب! ہمیں دنیا میں بھلائی دے اور آخرت میں بھی بھلائی دے اور ہمیں آگ کے عذاب سے بچا۔',
    english: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    ref: 'Qur’an 2:201 (general Qur’anic supplication)',
    note: {
      en: 'There is no authentically established fixed dua from the Prophet ﷺ specifically for first seeing the Kaaba (popular narrations like “Allaahumma zid haadhal-bayta tashreefan…” are mursal/attributed to Companions or Tabi‘een, not marfu‘). Raise your hands if desired and ask Allah sincerely in your own language or with Qur’anic duas.',
      ur: 'پہلی نظر کعبہ پر پڑنے کی کوئی ایک مخصوص مرفوع نبوی دعا ثابت نہیں (”اللهم زد هذا البيت تشريفاً…“ جیسی روایات مرسل یا آثار سے منقول ہیں)۔ اپنی زبان میں دل سے دعا کریں یا جامع قرآنی دعائیں پڑھیں۔'
    }
  },
  {
    id: 'haram-zamzam', category: 'haram', ruling: 'recommended',
    title: { en: 'When drinking Zamzam water', ur: 'آبِ زمزم پیتے وقت' },
    arabic: 'بِسْمِ اللَّهِ ... الْحَمْدُ لِلَّهِ',
    roman: 'Bismillaah (before drinking) ... sincere personal dua ... Alhamdu lillaah (after drinking).',
    urdu: 'پینے سے پہلے: بِسْمِ اللَّهِ — پھر دل سے ذاتی دعا — پینے کے بعد: الْحَمْدُ لِلَّهِ۔',
    english: 'Begin with Bismillah, make sincere personal dua, and praise Allah with Alhamdulillah upon finishing.',
    ref: 'Sunan Ibn Majah 3062 (“Zamzam water is for whatever purpose it is drunk for” — scholars differ on its grading, though making dua when drinking Zamzam is widely practised)',
    note: {
      en: 'No single fixed Arabic dua is obligatory when drinking Zamzam. Say Bismillah, drink calmly, ask Allah for beneficial knowledge, lawful provision, health and acceptance, and say Alhamdulillah.',
      ur: 'زمزم پیتے وقت کوئی ایک خاص دعا لازم نہیں۔ بسم اللہ پڑھ کر سکون سے پئیں، علمِ نافع، حلال رزق، شفا اور قبولیت کی ذاتی دعا کریں اور آخر میں الحمد للہ کہیں۔'
    }
  },
  {
    id: 'haram-security', category: 'haram', ruling: 'quran',
    title: { en: 'The prayer of Ibrahim for Makkah', ur: 'حضرت ابراہیمؑ کی مکہ کے امن کی دعا' },
    arabic: 'رَبِّ اجْعَلْ هَذَا الْبَلَدَ آمِنًا وَارْزُقْ أَهْلَهُ مِنَ الثَّمَرَاتِ مَنْ آمَنَ مِنْهُمْ بِاللَّهِ وَالْيَوْمِ الْآخِرِ',
    roman: 'Rabbij-‘al haadhal-balada aaminan war-zuq ahlahuu minath-thamaraati man aamana minhum billaahi wal-yawmil-aakhir.',
    urdu: 'اے میرے رب! اس شہر کو امن والا بنا اور اس کے رہنے والوں میں سے جو اللہ اور روزِ آخرت پر ایمان لائیں انہیں میووں کی روزی عطا فرما۔',
    english: 'My Lord, make this city secure and provide its people with fruits—those among them who believe in Allah and the Last Day.',
    ref: 'Qur’an 2:126',
    note: { en: 'This is Ibrahim’s Qur’anic supplication; it is optional reflection, not a required ritual formula.', ur: 'یہ حضرت ابراہیم علیہ السلام کی قرآنی دعا ہے؛ اختیاری دعا ہے، لازم ورد نہیں۔' }
  },
  {
    id: 'tawaf-istilam', category: 'tawaf', ruling: 'sunnah', featured: true,
    title: { en: 'Starting each Tawaf circuit (Istilam at Hajar al-Aswad)', ur: 'طواف کے ہر چکر کے آغاز پر (استلامِ حجرِ اسود)' },
    arabic: 'بِسْمِ اللَّهِ، وَاللَّهُ أَكْبَرُ',
    roman: 'Bismillaah, wallaahu Akbar (or “Allaahu Akbar”).',
    urdu: 'اللہ کے نام سے، اور اللہ سب سے بڑا ہے (یا صرف ”اللہ اکبر“)۔',
    english: 'In the name of Allah, and Allah is the Greatest (or “Allahu Akbar”).',
    ref: 'Sahih al-Bukhari 1613 (“Allahu Akbar”); al-Bayhaqi al-Kubra 5/79 (from Ibn Umar: “Bismillahi wallahu Akbar”)',
    note: { en: 'Face or align with Hajar al-Aswad (the green light marker on the wall indicates this line). Touch/kiss it ONLY if safe without pushing; otherwise raise your right hand toward it and say Allahu Akbar. Do NOT point at Rukn al-Yamani.', ur: 'حجرِ اسود کے سامنے (دیوار کی سبز بتی کی سیدھ میں) آ کر ہر چکر شروع کریں۔ بغیر دھکا دیے چھونا یا چومنا ممکن ہو تو کریں ورنہ دور سے دایاں ہاتھ اٹھا کر اشارہ کریں اور اللہ اکبر کہیں۔ رکنِ یمانی کی طرف دور سے اشارہ نہیں کرتے۔' }
  },
  {
    id: 'tawaf-between-corners', category: 'tawaf', ruling: 'recommended',
    title: { en: 'Between Rukn al-Yamani and Hajar al-Aswad', ur: 'رکنِ یمانی اور حجرِ اسود کے درمیان' },
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    roman: 'Rabbanaa aatinaa fid-dunyaa hasanatan wa fil-aakhirati hasanatan wa qinaa ‘adhaaban-naar.',
    urdu: 'اے ہمارے رب! ہمیں دنیا میں بھلائی دے اور آخرت میں بھی بھلائی دے اور ہمیں جہنم کے عذاب سے بچا۔',
    english: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    ref: 'Qur’an 2:201; reported between the two corners in Sunan Abi Dawud 1892 (scholars differ on the hadith’s grading)',
    note: { en: 'No different fixed dua exists for each of the 7 Tawaf circuits. Scholars differ over the grading of Abi Dawud 1892 specifying this corner-to-corner segment, but the dua itself is Qur’anic and recommended. Touch Rukn al-Yamani only if easily reachable without crowding; do not kiss it or gesture to it from afar.', ur: 'طواف کے ساتوں چکروں کے لیے الگ الگ مقرر دعائیں ثابت نہیں۔ ابو داؤد 1892 کی روایت کی درجہ بندی میں علما کا اختلاف ہے، لیکن دعا خود قرآنی اور نہایت عمدہ ہے۔ رکنِ یمانی کو بھیڑ کے بغیر آسانی ہو تو ہاتھ سے چھو لیں؛ اسے چومتے نہیں اور نہ دور سے اشارہ کرتے ہیں۔' }
  },
  {
    id: 'tawaf-accept', category: 'tawaf', ruling: 'quran',
    title: { en: 'Asking Allah to accept (general Tawaf / completion)', ur: 'قبولیت کی دعا (طواف یا تکمیلِ عمرہ)' },
    arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
    roman: 'Rabbanaa taqabbal minnaa innaka Antas-Samee‘ul-‘Aleem.',
    urdu: 'اے ہمارے رب! ہم سے قبول فرما، بے شک تو ہی بڑا سننے والا اور جاننے والا ہے۔',
    english: 'Our Lord, accept this from us. Indeed, You are the All-Hearing, the All-Knowing.',
    ref: 'Qur’an 2:127',
    note: { en: 'General Qur’anic supplication — not restricted or mandatory for any specific round. Combine Qur’an recitation, dhikr and sincere personal prayers in your own language.', ur: 'یہ عام قرآنی دعا ہے، کسی خاص چکر کے لیے مقرر یا لازم نہیں۔ طواف میں قرآن، ذکر اور اپنی سمجھ کی زبان میں دل سے دعائیں کریں۔' }
  },
  {
    id: 'tawaf-repentance', category: 'tawaf', ruling: 'quran',
    title: { en: 'A Qur’anic prayer of repentance', ur: 'توبہ کی قرآنی دعا' },
    arabic: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    roman: 'Rabbanaa zalamnaa anfusanaa wa il lam taghfir lanaa wa tarhamnaa lanakoonanna minal-khaasireen.',
    urdu: 'اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا، اور اگر تو نے ہمیں نہ بخشا اور ہم پر رحم نہ کیا تو ہم ضرور نقصان اٹھانے والوں میں سے ہوں گے۔',
    english: 'Our Lord, we have wronged ourselves. If You do not forgive us and have mercy upon us, we will surely be among the losers.',
    ref: 'Qur’an 7:23',
    note: { en: 'Optional Qur’anic supplication during Tawaf or Sa’i; not tied to any specific circuit.', ur: 'طواف یا سعی میں پڑھی جا سکتی ہے؛ کسی خاص چکر کے لیے مقرر نہیں۔' }
  },
  {
    id: 'tawaf-maqam-ibrahim', category: 'tawaf', ruling: 'sunnah',
    title: { en: 'Approaching Maqam Ibrahim after Tawaf', ur: 'طواف کے بعد مقامِ ابراہیم کی طرف جاتے وقت' },
    arabic: 'وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى',
    roman: 'Wattakhidhoo mim-maqaami Ibraaheema musallaa.',
    urdu: 'اور مقامِ ابراہیم کو نماز کی جگہ بناؤ۔',
    english: 'And take, [O believers], from the standing place of Ibrahim a place of prayer.',
    ref: 'Qur’an 2:125; Sahih Muslim 1218',
    note: { en: 'The Prophet ﷺ recited this verse while heading toward Maqam Ibrahim after completing Tawaf. Men must cover their right shoulder (end Idtiba) before praying the two rak’ahs. If behind the Maqam is crowded, pray anywhere in Masjid al-Haram.', ur: 'طواف مکمل کر کے مقامِ ابراہیم کی طرف آتے ہوئے نبی کریم ﷺ نے یہ آیت تلاوت فرمائی۔ مرد نماز سے پہلے دایاں کندھا ڈھانپ لیں (اضطباع ختم کریں)۔ مقام کے پیچھے بھیڑ ہو تو مسجد الحرام میں کہیں بھی دو رکعت پڑھ لیں۔' }
  },
  {
    id: 'tawaf-surah-kafirun', category: 'tawaf', ruling: 'recommended',
    title: { en: '1st Rak’ah after Tawaf: Surah al-Kafirun (after al-Fatihah)', ur: 'طواف کی پہلی رکعت میں سورۃ الفاتحہ کے بعد سورۃ الکافرون' },
    arabic: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ ۝ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
    roman: 'Qul yaa ayyuhal-kaafiroon. Laa a‘budu maa ta‘budoon. Wa laa antum ‘aabidoona maa a‘bud. Wa laa ana ‘aabidum-maa ‘abattum. Wa laa antum ‘aabidoona maa a‘bud. Lakum deenukum wa liya deen.',
    urdu: 'کہہ دیجیے: اے کافرو! میں ان کی عبادت نہیں کرتا جن کی تم عبادت کرتے ہو۔ اور نہ تم اس کی عبادت کرنے والے ہو جس کی میں عبادت کرتا ہوں۔ اور نہ میں اس کی عبادت کرنے والا ہوں جس کی تم نے عبادت کی۔ اور نہ تم اس کی عبادت کرنے والے ہو جس کی میں عبادت کرتا ہوں۔ تمہارے لیے تمہارا دین اور میرے لیے میرا دین۔',
    english: 'Say, “O disbelievers, I do not worship what you worship. Nor are you worshippers of what I worship. Nor will I be a worshipper of what you worship. Nor will you be worshippers of what I worship. For you is your religion, and for me is my religion.”',
    ref: 'Qur’an 109:1–6; Sahih Muslim 1218',
    note: { en: 'Reciting al-Kafirun in the 1st rak’ah and al-Ikhlas in the 2nd rak’ah after al-Fatihah is Sunnah; reciting any other Surah is also valid. Note that schools differ on whether the two rak’ahs themselves are Sunnah Mu’akkadah or Wajib.', ur: 'پہلی رکعت میں سورۃ الفاتحہ کے بعد سورۃ الکافرون اور دوسری میں سورۃ الاخلاص پڑھنا سنت ہے؛ کوئی اور سورت بھی پڑھ لیں تو نماز صحیح ہے۔ طواف کی دو رکعتوں کے سنت مؤکدہ یا واجب ہونے میں فقہی اختلاف ہے۔' }
  },
  {
    id: 'tawaf-surah-ikhlas', category: 'tawaf', ruling: 'recommended',
    title: { en: '2nd Rak’ah after Tawaf: Surah al-Ikhlas (after al-Fatihah)', ur: 'طواف کی دوسری رکعت میں سورۃ الفاتحہ کے بعد سورۃ الاخلاص' },
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
    roman: 'Qul Huwallaahu Ahad. Allaahus-Samad. Lam yalid wa lam yoolad. Wa lam yakul-lahuu kufuwan ahad.',
    urdu: 'کہہ دیجیے: وہ اللہ ایک ہے۔ اللہ بے نیاز ہے۔ نہ اس نے کسی کو جنا اور نہ وہ جنا گیا۔ اور نہ کوئی اس کا ہمسر ہے۔',
    english: 'Say, “He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.”',
    ref: 'Qur’an 112:1–4; Sahih Muslim 1218',
    note: { en: 'Recommended (Sunnah) in the second rak’ah after Tawaf.', ur: 'طواف کی دوسری رکعت میں سورۃ الفاتحہ کے بعد پڑھنا مسنون ہے۔' }
  },
  {
    id: 'sai-verse', category: 'sai', ruling: 'sunnah', featured: true,
    title: { en: 'Beginning Sa’i at Safa', ur: 'صفا پر سعی شروع کرتے وقت' },
    arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَنْ يَطَّوَّفَ بِهِمَا ۝ أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',
    roman: 'Innas-Safaa wal-Marwata min sha‘aa’irillaah; fa-man hajjal-bayta awi‘tamara falaa junaaha ‘alayhi an yattawwafa bihimaa. — Abda’u bimaa bada’Allaahu bih.',
    urdu: 'بے شک صفا اور مروہ اللہ کی نشانیوں میں سے ہیں، پس جو شخص بیت اللہ کا حج یا عمرہ کرے اس کے لیے ان دونوں کے درمیان سعی کرنے میں کوئی گناہ نہیں۔ — میں اسی سے شروع کرتا/کرتی ہوں جس سے اللہ نے شروع کیا۔',
    english: 'Indeed, Safa and Marwah are among the symbols of Allah. So whoever makes Hajj to the House or performs Umrah, there is no blame upon him for walking between them. — I begin with what Allah began with.',
    ref: 'Qur’an 2:158 (opening portion); Sahih Muslim 1218',
    note: { en: 'Recited once upon approaching Safa at the start of Sa’i (Sunnah). It is not required to repeat this verse on every lap.', ur: 'سعی کے آغاز میں صفا کے قریب پہنچ کر ایک بار پڑھنا سنت ہے۔ ہر چکر میں دونوں پہاڑیوں پر اسے دہرانا لازم نہیں۔' }
  },
  {
    id: 'sai-dhikr', category: 'sai', ruling: 'sunnah', featured: true,
    title: { en: 'Dhikr at Safa and Marwah (repeat 3 times)', ur: 'صفا اور مروہ پر ثابت ذکر (تین مرتبہ)' },
    arabic: 'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ. لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ',
    roman: 'Allaahu Akbar, Allaahu Akbar, Allaahu Akbar. Laa ilaaha illallaahu wahdahuu laa shareeka lah, lahul-mulku wa lahul-hamdu wa Huwa ‘alaa kulli shay’in Qadeer. Laa ilaaha illallaahu wahdah, anjaza wa‘dah, wa nasara ‘abdah, wa hazamal-ahzaaba wahdah.',
    urdu: 'اللہ سب سے بڑا ہے، اللہ سب سے بڑا ہے، اللہ سب سے بڑا ہے۔ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، بادشاہی اسی کی اور تعریف اسی کے لیے ہے اور وہ ہر چیز پر قادر ہے۔ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس نے اپنا وعدہ پورا کیا، اپنے بندے کی مدد کی اور اکیلے ہی لشکروں کو شکست دی۔',
    english: 'Allah is Most Great, Allah is Most Great, Allah is Most Great. There is no god but Allah alone, without partner. His is the dominion and His is all praise, and He is over all things capable. There is no god but Allah alone; He fulfilled His promise, supported His servant and defeated the confederates alone.',
    ref: 'Sahih Muslim 1218 (plus 3x takbir reported in Sunan al-Nasa’i 2974)',
    note: { en: 'Face the Kaaba at Safa (and at Marwah after legs 1–6), recite this dhikr THREE times, and raise your hands to make long sincere personal dua after the 1st and 2nd repetitions (and after the 3rd if desired; on completing leg 7 at Marwah, Sa’i ends). There is no fixed separate dua for each of the 7 Sa’i legs.', ur: 'صفا اور مروہ پر کعبہ کی طرف رخ کر کے یہ ذکر تین مرتبہ پڑھیں اور پہلی و دوسری مرتبہ کے بعد ہاتھ اٹھا کر طویل ذاتی دعائیں کریں (تیسری کے بعد بھی دعا کر سکتے ہیں؛ ساتواں چکر مروہ پر مکمل ہونے پر سعی ختم ہو جاتی ہے)۔ سعی کے ساتوں چکروں کے لیے الگ الگ مقرر دعائیں نہیں۔' }
  },
  {
    id: 'quran-steadfast', category: 'quran', ruling: 'quran',
    title: { en: 'For a steadfast heart', ur: 'دل کی استقامت کی دعا' },
    arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ',
    roman: 'Rabbanaa laa tuzigh quloobanaa ba‘da idh hadaytanaa wa hab lanaa mil-ladunka rahmah; innaka Antal-Wahhaab.',
    urdu: 'اے ہمارے رب! ہمیں ہدایت دینے کے بعد ہمارے دلوں کو کج نہ کر، اور اپنے پاس سے ہمیں رحمت عطا فرما؛ بے شک تو ہی بہت عطا کرنے والا ہے۔',
    english: 'Our Lord, do not let our hearts deviate after You have guided us, and grant us mercy from Yourself. Indeed, You are the Bestower.',
    ref: 'Qur’an 3:8'
  },
  {
    id: 'quran-family', category: 'quran', ruling: 'quran',
    title: { en: 'For a righteous family', ur: 'نیک اہلِ خانہ کی دعا' },
    arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    roman: 'Rabbanaa hab lanaa min azwaajinaa wa dhurriyyaatinaa qurrata a‘yunin waj-‘alnaa lil-muttaqeena imaamaa.',
    urdu: 'اے ہمارے رب! ہمیں ہمارے شریکِ حیات اور اولاد میں سے آنکھوں کی ٹھنڈک عطا فرما اور ہمیں پرہیزگاروں کا پیشوا بنا۔',
    english: 'Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us leaders for the righteous.',
    ref: 'Qur’an 25:74'
  },
  {
    id: 'quran-ease', category: 'quran', ruling: 'quran',
    title: { en: 'For ease, confidence and clarity', ur: 'آسانی، ہمت اور وضاحت کی دعا' },
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي',
    roman: 'Rabbish-rah lee sadree, wa yassir lee amree, wahlul ‘uqdatan mil-lisaanee, yafqahoo qawlee.',
    urdu: 'اے میرے رب! میرے لیے میرا سینہ کھول دے، میرے لیے میرا کام آسان فرما دے اور میری زبان کی گرہ کھول دے تاکہ لوگ میری بات سمجھ سکیں۔',
    english: 'My Lord, expand for me my breast, ease for me my task, and untie the knot from my tongue so that they may understand my speech.',
    ref: 'Qur’an 20:25–28'
  },
  {
    id: 'quran-righteous', category: 'quran', ruling: 'quran',
    title: { en: 'For wisdom and righteous company', ur: 'دانش اور صالحین کی رفاقت کی دعا' },
    arabic: 'رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ',
    roman: 'Rabbi hab lee hukman wa alhiqnee bis-saaliheen.',
    urdu: 'اے میرے رب! مجھے دانش اور صحیح فیصلے کی توفیق دے اور مجھے نیک لوگوں سے ملا دے۔',
    english: 'My Lord, grant me sound judgement and join me with the righteous.',
    ref: 'Qur’an 26:83'
  },
  {
    id: 'adhkar-morning', category: 'adhkar', ruling: 'sunnah',
    title: { en: 'When morning begins', ur: 'صبح کے وقت کا ذکر' },
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    roman: 'Asbahnaa wa asbahal-mulku lillaah, wal-hamdu lillaah, laa ilaaha illallaahu wahdahuu laa shareeka lah, lahul-mulku wa lahul-hamdu wa Huwa ‘alaa kulli shay’in Qadeer.',
    urdu: 'ہم نے صبح کی اس حال میں کہ ساری بادشاہی اللہ ہی کی ہے۔ تمام تعریف اللہ کے لیے ہے۔ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں؛ بادشاہی اور تعریف اسی کے لیے ہے اور وہ ہر چیز پر قادر ہے۔',
    english: 'We have entered the morning and the whole dominion belongs to Allah. All praise is for Allah. None has the right to be worshipped but Allah alone, without partner. His is the dominion and His is the praise, and He is capable of all things.',
    ref: 'Sahih Muslim 2723'
  },
  {
    id: 'adhkar-evening', category: 'adhkar', ruling: 'sunnah',
    title: { en: 'When evening begins', ur: 'شام کے وقت کا ذکر' },
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    roman: 'Amsaynaa wa amsal-mulku lillaah, wal-hamdu lillaah, laa ilaaha illallaahu wahdahuu laa shareeka lah, lahul-mulku wa lahul-hamdu wa Huwa ‘alaa kulli shay’in Qadeer.',
    urdu: 'ہم نے شام کی اس حال میں کہ ساری بادشاہی اللہ ہی کی ہے۔ تمام تعریف اللہ کے لیے ہے۔ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں؛ بادشاہی اور تعریف اسی کے لیے ہے اور وہ ہر چیز پر قادر ہے۔',
    english: 'We have entered the evening and the whole dominion belongs to Allah. All praise is for Allah. None has the right to be worshipped but Allah alone, without partner. His is the dominion and His is the praise, and He is capable of all things.',
    ref: 'Sahih Muslim 2723'
  },
  {
    id: 'forgiveness-sayyid', category: 'forgiveness', ruling: 'sunnah', featured: true,
    title: { en: 'Sayyid al-Istighfar', ur: 'سید الاستغفار' },
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    roman: 'Allaahumma Anta Rabbee laa ilaaha illaa Ant, khalaqtanee wa ana ‘abduk, wa ana ‘alaa ‘ahdika wa wa‘dika mas-tata‘t. A‘oodhu bika min sharri maa sana‘t, aboo’u laka bi-ni‘matika ‘alayya, wa aboo’u bi-dhambee faghfir lee, fa-innahuu laa yaghfirudh-dhunooba illaa Ant.',
    urdu: 'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں۔ تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، اور اپنی استطاعت کے مطابق تیرے عہد و وعدے پر قائم ہوں۔ میں اپنے کیے کے شر سے تیری پناہ مانگتا ہوں، تیرے مجھ پر احسان کا اعتراف کرتا ہوں اور اپنے گناہ کا بھی اعتراف کرتا ہوں، پس مجھے بخش دے؛ بے شک تیرے سوا گناہ بخشنے والا کوئی نہیں۔',
    english: 'O Allah, You are my Lord; there is no god except You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me; indeed none forgives sins except You.',
    ref: 'Sahih al-Bukhari 6306'
  },
  {
    id: 'forgiveness-afu', category: 'forgiveness', ruling: 'sunnah',
    title: { en: 'Asking the Most Pardoning', ur: 'عفو و مغفرت کی دعا' },
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    roman: 'Allaahumma innaka ‘Afuwwun tuhibbul-‘afwa fa‘fu ‘annee.',
    urdu: 'اے اللہ! بے شک تو بہت معاف کرنے والا ہے، معاف کرنا پسند فرماتا ہے، پس مجھے معاف فرما دے۔',
    english: 'O Allah, You are Pardoning and You love to pardon, so pardon me.',
    ref: 'Jami‘ al-Tirmidhi 3513; Sunan Ibn Majah 3850',
    note: { en: 'Some printed editions of Tirmidhi include “Kareemun” after “‘Afuwwun”, though the verified wording in Ibn Majah 3850 and primary manuscripts omits “Kareemun”.', ur: 'ترمذی کے بعض نسخوں میں ”عفوٌّ“ کے بعد ”کریمٌ“ کا لفظ بھی آتا ہے، تاہم ابن ماجہ 3850 اور محقق نسخوں میں ”کریمٌ“ کے بغیر الفاظ ثابت ہیں۔' }
  },
  {
    id: 'health-name-protection', category: 'health', ruling: 'sunnah',
    title: { en: 'Protection by the name of Allah', ur: 'اللہ کے نام سے حفاظت' },
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    roman: 'Bismillaahil-ladhee laa yadurru ma‘as-mihii shay’un fil-ardi wa laa fis-samaa’i wa Huwas-Samee‘ul-‘Aleem.',
    urdu: 'اللہ کے نام سے، جس کے نام کے ساتھ زمین اور آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی، اور وہ سننے والا، جاننے والا ہے۔',
    english: 'In the name of Allah, with whose name nothing on earth or in heaven can cause harm; He is the All-Hearing, the All-Knowing.',
    ref: 'Sunan Abi Dawud 5088; Jami‘ al-Tirmidhi 3388',
    note: { en: 'The hadith recommends saying it three times in the morning and evening.', ur: 'حدیث میں اسے صبح و شام تین مرتبہ پڑھنے کی ہدایت ہے۔' }
  },
  {
    id: 'health-wellbeing', category: 'health', ruling: 'sunnah',
    title: { en: 'For pardon and wellbeing', ur: 'معافی اور عافیت کی دعا' },
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ',
    roman: 'Allaahumma innee as’alukal-‘afwa wal-‘aafiyata fid-dunyaa wal-aakhirah.',
    urdu: 'اے اللہ! میں تجھ سے دنیا اور آخرت میں معافی اور عافیت کا سوالی ہوں۔',
    english: 'O Allah, I ask You for pardon and wellbeing in this world and the Hereafter.',
    ref: 'Sunan Abi Dawud 5074; Sunan Ibn Majah 3871'
  },
  {
    id: 'parents-mercy', category: 'parents', ruling: 'quran',
    title: { en: 'Mercy for parents', ur: 'والدین کے لیے رحمت کی دعا' },
    arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    roman: 'Rabbir-hamhumaa kamaa rabbayaanee sagheeraa.',
    urdu: 'اے میرے رب! ان دونوں پر رحم فرما جیسا کہ انہوں نے بچپن میں میری پرورش کی تھی۔',
    english: 'My Lord, have mercy upon them as they raised me when I was small.',
    ref: 'Qur’an 17:24'
  },
  {
    id: 'parents-forgiveness', category: 'parents', ruling: 'quran',
    title: { en: 'Forgiveness for parents and believers', ur: 'والدین اور مومنین کے لیے مغفرت' },
    arabic: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    roman: 'Rabbanagh-fir lee wa li-waalidayya wa lil-mu’mineena yawma yaqoomul-hisaab.',
    urdu: 'اے ہمارے رب! مجھے، میرے والدین کو اور تمام مومنین کو اس دن بخش دے جب حساب قائم ہوگا۔',
    english: 'Our Lord, forgive me and my parents and the believers on the Day the account is established.',
    ref: 'Qur’an 14:41'
  },
  {
    id: 'ziyarat-cemetery', category: 'ziyarat', ruling: 'sunnah',
    title: { en: 'Greeting upon visiting a cemetery (al-Baqi / al-Mu’alla)', ur: 'قبرستان (جنت البقیع / جنت المعلیٰ) میں داخلے کا سلام' },
    arabic: 'السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ',
    roman: 'As-salaamu ‘alaykum ahlad-diyaari minal-mu’mineena wal-muslimeen, wa innaa in shaa’Allaahu bikum laahiqoon, as’alullaaha lanaa wa lakumul-‘aafiyah.',
    urdu: 'اے ان بستیوں کے مومن و مسلم مکینو! تم پر سلامتی ہو۔ ان شاء اللہ ہم بھی تم سے آ ملنے والے ہیں۔ میں اللہ سے اپنے لیے اور تمہارے لیے عافیت کی دعا کرتا/کرتی ہوں۔',
    english: 'Peace be upon you, O people of the dwellings among the believers and Muslims. Indeed, if Allah wills, we will join you. I ask Allah for wellbeing for us and for you.',
    ref: 'Sahih Muslim 974–975',
    note: { en: 'Used when visiting Muslim graves (such as Jannat al-Baqi or Jannat al-Mu’alla) to remember the Hereafter and pray for the deceased—not to ask help from graves.', ur: 'جنت البقیع یا جنت المعلیٰ جیسے قبرستان میں آخرت کی یاد اور اہلِ قبور کے لیے دعا کے لیے پڑھیں؛ قبروں سے مدد نہیں مانگتے۔' }
  }
];

window.MahiData.dhikr = [
  { id: 'subhanallah', en: 'SubhanAllah', ur: 'سبحان اللہ', arabic: 'سُبْحَانَ اللَّهِ', roman: 'SubhaanAllaah', meaning: { en: 'Glory be to Allah', ur: 'اللہ پاک ہے' } },
  { id: 'alhamdulillah', en: 'Alhamdulillah', ur: 'الحمد للہ', arabic: 'الْحَمْدُ لِلَّهِ', roman: 'Alhamdu lillaah', meaning: { en: 'All praise is for Allah', ur: 'تمام تعریف اللہ کے لیے ہے' } },
  { id: 'allahuakbar', en: 'Allahu Akbar', ur: 'اللہ اکبر', arabic: 'اللَّهُ أَكْبَرُ', roman: 'Allaahu Akbar', meaning: { en: 'Allah is the Greatest', ur: 'اللہ سب سے بڑا ہے' } },
  { id: 'astaghfirullah', en: 'Astaghfirullah', ur: 'استغفر اللہ', arabic: 'أَسْتَغْفِرُ اللَّهَ', roman: 'Astaghfirullaah', meaning: { en: 'I seek Allah’s forgiveness', ur: 'میں اللہ سے مغفرت کا طلبگار ہوں' } },
  { id: 'lailaha', en: 'La ilaha illallah', ur: 'لا إله إلا اللہ', arabic: 'لَا إِلَهَ إِلَّا اللَّهُ', roman: 'Laa ilaaha illallaah', meaning: { en: 'There is no god but Allah', ur: 'اللہ کے سوا کوئی معبود نہیں' } },
  { id: 'salawat', en: 'Salawat upon the Prophet ﷺ', ur: 'درود شریف', arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', roman: 'Allaahumma salli ‘alaa Muhammad', meaning: { en: 'O Allah, send blessings upon Muhammad', ur: 'اے اللہ! محمد ﷺ پر رحمت نازل فرما' } }
];
