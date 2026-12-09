window.MahiData = window.MahiData || {};

window.MahiData.locations = [
  {
    id: 'masjid-haram', city: 'makkah', kind: 'mosque', label: 'Sacred mosque',
    name: 'Masjid al-Haram', ar: 'المسجد الحرام', ur: 'مسجد الحرام', lat: 21.42251, lng: 39.82616,
    history: {
      en: 'The Sacred Mosque surrounds the Kaaba and has been expanded across many centuries to receive pilgrims. Its mataf, multiple levels, gates and prayer areas form the heart of Makkah.',
      ur: 'مسجد الحرام خانہ کعبہ کو گھیرے ہوئے ہے اور مختلف ادوار میں زائرین کی سہولت کے لیے اس کی توسیع ہوتی رہی ہے۔ مطاف، مختلف منزلیں، دروازے اور نماز کی جگہیں مکہ کے روحانی مرکز کی حیثیت رکھتی ہیں۔'
    },
    significance: {
      en: 'It is the direction of Muslim prayer and the setting for Umrah Tawaf and Sa’i. Prayer here carries exceptional virtue; maintain calm, cleanliness and consideration for other worshippers.',
      ur: 'یہ مسلمانوں کے قبلہ اور عمرے کے طواف و سعی کی جگہ ہے۔ یہاں نماز کا بڑا فضل ہے؛ سکون، پاکیزگی اور دوسرے نمازیوں کا خیال رکھیں۔'
    },
    visit: {
      en: 'Memorise your gate and a meeting point before entering. Follow signs for the mataf, Sa’i gallery, accessible routes and Zamzam points. Keep footwear in a labelled bag rather than blocking passages.',
      ur: 'اندر جانے سے پہلے اپنا گیٹ نمبر اور ملنے کی جگہ یاد رکھیں۔ مطاف، مسعا، معذور افراد کے راستے اور زمزم کی جگہوں کے اشارے دیکھیں۔ جوتے نام لکھے تھیلے میں رکھیں، راستے نہ روکیں۔'
    },
    access: {
      en: 'Entry routes and crowd controls change by prayer time and season. Obey mosque staff, do not cross barriers, and never attempt to enter closed or operational areas.',
      ur: 'نماز کے اوقات اور سیزن کے مطابق راستے اور بھیڑ کے انتظامات بدلتے رہتے ہیں۔ عملے کی ہدایت مانیں، رکاوٹیں عبور نہ کریں اور بند یا انتظامی جگہوں میں جانے کی کوشش نہ کریں۔'
    },
    ref: 'Qur’an 2:125; official Two Holy Mosques guidance'
  },
  {
    id: 'kaaba', city: 'makkah', kind: 'kaaba', label: 'Within Masjid al-Haram',
    name: 'The Kaaba', ar: 'الكعبة المشرفة', ur: 'خانہ کعبہ', lat: 21.42249, lng: 39.82621,
    history: {
      en: 'The Qur’an describes the House as a place of return and security for people and connects its foundations with Ibrahim and Isma’il, peace be upon them. The present structure stands within the central mataf.',
      ur: 'قرآن میں اس گھر کو لوگوں کے لیے ٹھکانہ اور امن کی جگہ قرار دیا گیا ہے اور اس کی بنیادوں کا تعلق حضرت ابراہیم اور اسماعیل علیہما السلام سے بیان ہوا ہے۔ موجودہ تعمیر مرکزی مطاف میں واقع ہے۔'
    },
    significance: {
      en: 'Muslims face the Kaaba in prayer and circle it in Tawaf. Tawaf begins in line with Hajar al-Aswad and proceeds with the Kaaba on the left; worship is directed to Allah alone, never to the structure.',
      ur: 'مسلمان نماز میں خانہ کعبہ کی طرف رخ کرتے اور طواف میں اس کے گرد چکر لگاتے ہیں۔ طواف حجر اسود کے سامنے سے شروع ہوتا ہے اور کعبہ بائیں طرف رہتا ہے؛ عبادت صرف اللہ کی ہے، عمارت کی نہیں۔'
    },
    visit: {
      en: 'Do not push to touch or kiss the Black Stone or the coverings. A distant gesture toward Hajar al-Aswad is sufficient when crowding prevents safe access. Keep moving with the flow.',
      ur: 'حجر اسود یا کعبہ کے غلاف کو چھونے کے لیے دھکا نہ دیں۔ بھیڑ ہو تو دور سے حجر اسود کی طرف اشارہ کافی ہے۔ بھیڑ کی روانی کے ساتھ چلتے رہیں۔'
    },
    access: {
      en: 'The Kaaba itself and the adjacent hijr area may have controlled access. There is no requirement for an Umrah pilgrim to enter the Kaaba. Follow all barriers and staff directions.',
      ur: 'کعبہ کے اندر اور حطیم کے قریب داخلے پر پابندی ہو سکتی ہے۔ عمرہ کرنے والے کے لیے کعبہ میں داخل ہونا ضروری نہیں۔ رکاوٹوں اور عملے کی ہدایات کی پابندی کریں۔'
    },
    ref: 'Qur’an 2:125–127, 3:96–97; Sahih al-Bukhari 1595'
  },
  {
    id: 'jabal-noor', city: 'makkah', kind: 'mountain', label: 'Optional historical Ziyarat',
    name: 'Jabal al-Nour', ar: 'جبل النور', ur: 'جبل نور', lat: 21.45752, lng: 39.85941,
    history: {
      en: 'This rocky mountain north-east of the Haram contains Ghar Hira near its summit. The Prophet ﷺ would retreat here for reflection before prophethood.',
      ur: 'یہ چٹانی پہاڑ حرم کے شمال مشرق میں ہے اور اس کی چوٹی کے قریب غار حرا واقع ہے۔ نبوت سے پہلے نبی کریم ﷺ یہاں خلوت اور غور و فکر کے لیے تشریف لے جاتے تھے۔'
    },
    significance: {
      en: 'It is associated with the beginning of revelation. Visiting the mountain is not part of Umrah and carries no special prescribed ritual or prayer.',
      ur: 'اس کا تعلق وحی کے آغاز سے ہے۔ اس پہاڑ کا جانا عمرہ کا حصہ نہیں اور یہاں کوئی خاص مقرر عبادت یا نماز نہیں ہے۔'
    },
    visit: {
      en: 'The climb is steep, uneven and exposed, with many steps and little shade. Only consider it in safe weather with water, suitable footwear and a companion; it is unsuitable for many travellers.',
      ur: 'چڑھائی کھڑی، ناہموار اور کھلی ہے؛ سیڑھیاں ہیں مگر سایہ کم ہے۔ صرف محفوظ موسم، پانی، مناسب جوتوں اور ساتھی کے ساتھ سوچیں۔ بہت سے مسافروں کے لیے یہ موزوں نہیں۔'
    },
    access: {
      en: 'There is no obligation to climb. Never climb in extreme heat, darkness, illness or congestion. Follow local restrictions and do not enter closed paths.',
      ur: 'چڑھنا ضروری نہیں۔ شدید گرمی، اندھیرے، بیماری یا بھیڑ میں ہرگز نہ چڑھیں۔ مقامی پابندیوں کا خیال رکھیں اور بند راستوں میں نہ جائیں۔'
    },
    ref: 'Sahih al-Bukhari 3; Qur’an 96:1–5'
  },
  {
    id: 'cave-hira', city: 'makkah', kind: 'cave', label: 'Optional historical Ziyarat',
    name: 'Cave of Hira', ar: 'غار حراء', ur: 'غار حرا', lat: 21.45805, lng: 39.85938,
    history: {
      en: 'Near the top of Jabal al-Nour, this small cave is where the first verses of Surah al-‘Alaq were revealed to the Prophet ﷺ through Jibril.',
      ur: 'جبل نور کی چوٹی کے قریب اس چھوٹے سے غار میں جبرائیل علیہ السلام کے ذریعے نبی کریم ﷺ پر سورۃ العلق کی ابتدائی آیات نازل ہوئیں۔'
    },
    significance: {
      en: 'The cave marks an event of immense importance in Islamic history. It does not require a visit, and no dua, salah or physical practice specific to the cave is prescribed.',
      ur: 'یہ غار اسلامی تاریخ کے نہایت اہم واقعے کی یاد دلاتا ہے۔ یہاں آنا ضروری نہیں اور غار کے لیے کوئی خاص دعا، نماز یا عمل مقرر نہیں۔'
    },
    visit: {
      en: 'Reaching it requires the full difficult mountain ascent and the cave space is extremely small. Viewing the mountain from a safe point is a valid alternative for those unable to climb.',
      ur: 'یہاں پہنچنے کے لیے پورا مشکل پہاڑ چڑھنا پڑتا ہے اور غار کی جگہ نہایت تنگ ہے۔ جو چڑھ نہیں سکتے وہ محفوظ جگہ سے پہاڑ دیکھ سکتے ہیں۔'
    },
    access: {
      en: 'Queues and conditions near the cave can be hazardous. Do not force entry, block others, climb unofficial routes or disregard closure notices.',
      ur: 'غار کے قریب قطار اور حالات خطرناک ہو سکتے ہیں۔ زبردستی داخل نہ ہوں، راستہ نہ روکیں، غیر سرکاری راستے نہ اپنائیں اور بندش کے نوٹس نظر انداز نہ کریں۔'
    },
    ref: 'Sahih al-Bukhari 3; Sahih Muslim 160'
  },
  {
    id: 'jabal-thawr', city: 'makkah', kind: 'mountain', label: 'Optional historical Ziyarat',
    name: 'Jabal Thawr', ar: 'جبل ثور', ur: 'جبل ثور', lat: 21.37752, lng: 39.85089,
    history: {
      en: 'South of Makkah, Jabal Thawr contains the cave associated with the Prophet ﷺ and Abu Bakr al-Siddiq during the Hijrah to Madinah, when they sheltered from their pursuers.',
      ur: 'مکہ کے جنوب میں جبل ثور وہ پہاڑ ہے جس کے غار میں ہجرت مدینہ کے موقع پر نبی کریم ﷺ اور ابوبکر صدیق رضی اللہ عنہ نے تعاقب کرنے والوں سے پناہ لی تھی۔'
    },
    significance: {
      en: 'The Qur’an recalls the two in the cave and Allah’s reassurance. It is a place for reflection on trust in Allah, not an Umrah ritual.',
      ur: 'قرآن نے غار میں موجود دونوں اور اللہ کی تسلی کا ذکر کیا ہے۔ یہ اللہ پر بھروسے کی یاد دہانی کی جگہ ہے، عمرہ کا رکن نہیں۔'
    },
    visit: {
      en: 'The mountain is rugged and the ascent is physically demanding. There is no need to visit or climb it to complete any rite. Use a reputable local guide if a visit is permitted and safe.',
      ur: 'پہاڑ ناہموار اور چڑھائی جسمانی طور پر مشکل ہے۔ کسی مناسک کے لیے آنا یا چڑھنا ضروری نہیں۔ اجازت اور حفاظت ہو تو معتبر مقامی رہنما ساتھ رکھیں۔'
    },
    access: {
      en: 'Avoid heat, isolated travel and unmarked trails. Access may be limited by authorities or surrounding development; never bypass a restriction.',
      ur: 'گرمی، تنہا سفر اور نامعلوم راستوں سے گریز کریں۔ انتظامیہ یا قریبی تعمیرات کی وجہ سے رسائی محدود ہو سکتی ہے؛ کسی پابندی کو نظر انداز نہ کریں۔'
    },
    ref: 'Qur’an 9:40; Sahih al-Bukhari 3906'
  },
  {
    id: 'jannat-mualla', city: 'makkah', kind: 'cemetery', label: 'Cemetery • optional Ziyarat',
    name: 'Jannat al-Mu’alla', ar: 'جنة المعلاة', ur: 'جنت المعلٰی', lat: 21.43528, lng: 39.82972,
    history: {
      en: 'This historic cemetery north of Masjid al-Haram is the burial place of many early Muslims and relatives of the Prophet ﷺ, including Khadijah, may Allah be pleased with her.',
      ur: 'حرم کے شمال میں واقع یہ تاریخی قبرستان بہت سے صحابہ اور نبی کریم ﷺ کے رشتہ داروں کی آخری آرام گاہ ہے، جن میں ام المومنین خدیجہ رضی اللہ عنہا شامل ہیں۔'
    },
    significance: {
      en: 'A cemetery visit reminds believers of death and the Hereafter. Greet the deceased and pray for forgiveness without seeking help from graves or performing invented rituals.',
      ur: 'قبرستان کی زیارت موت اور آخرت کی یاد دلاتی ہے۔ اہل قبور کو سلام اور مغفرت کی دعا کریں، قبروں سے مدد نہ مانگیں اور کوئی غیر ثابت عمل نہ کریں۔'
    },
    visit: {
      en: 'Dress modestly, remain quiet and follow the cemetery’s designated visitor route. Keep the visit brief and avoid photographing other visitors or grieving families.',
      ur: 'باوقار لباس پہنیں، خاموشی رکھیں اور زائرین کے لیے مقرر راستہ اختیار کریں۔ زیارت مختصر رکھیں اور دیگر زائرین یا غمگین خاندانوں کی تصاویر نہ بنائیں۔'
    },
    access: {
      en: 'Pedestrian entry and visiting arrangements can change. Do not assume all sections are open or climb over walls and barriers. Follow staff instructions.',
      ur: 'پیدل داخلے اور زیارت کے انتظامات بدل سکتے ہیں۔ یہ نہ سمجھیں کہ تمام حصے کھلے ہیں، دیواریں یا رکاوٹیں عبور نہ کریں اور عملے کی ہدایت مانیں۔'
    },
    ref: 'Sahih Muslim 977 (cemetery greeting); local access rules apply'
  },
  {
    id: 'masjid-aisha', city: 'makkah', kind: 'mosque', label: 'Miqat for those inside Makkah',
    name: 'Masjid Aisha (Masjid al-Tan’im)', ar: 'مسجد عائشة — مسجد التنعيم', ur: 'مسجد عائشہ (مسجد تنعیم)', lat: 21.43056, lng: 39.79389,
    history: {
      en: 'Located at al-Tan’im on Makkah’s northern side, this mosque is named after Aisha, may Allah be pleased with her, who entered ihram from here for an Umrah by the Prophet’s ﷺ instruction.',
      ur: 'مکہ کے شمالی حصے تنعیم میں واقع یہ مسجد ام المومنین عائشہ رضی اللہ عنہا سے منسوب ہے، جنہوں نے نبی کریم ﷺ کی ہدایت پر یہاں سے عمرے کے لیے احرام باندھا تھا۔'
    },
    significance: {
      en: 'It is the nearest boundary of the Haram area used by people already in Makkah who intend another Umrah. It is not the normal miqat for pilgrims arriving from abroad.',
      ur: 'مکہ میں موجود افراد دوسرے عمرے کا ارادہ کریں تو حرم کی سب سے قریبی حد کے طور پر یہاں سے احرام باندھتے ہیں۔ بیرون ملک آنے والوں کے لیے یہ معمول کا میقات نہیں۔'
    },
    visit: {
      en: 'Prepare for ihram before travelling where practical. Facilities and transport can be busy. Intention for Umrah is made at the miqat; a mosque visit alone is not a separate Umrah requirement.',
      ur: 'جہاں ممکن ہو سفر سے پہلے احرام کی تیاری کر لیں۔ سہولیات اور ٹرانسپورٹ مصروف ہو سکتی ہے۔ عمرے کی نیت میقات پر ہوتی ہے؛ صرف مسجد جانا عمرے کا الگ رکن نہیں۔'
    },
    access: {
      en: 'Use authorised transport and designated crossings. Traffic can be heavy; do not walk along roads or arrange repeated Umrahs based on unverified advice.',
      ur: 'مجاز ٹرانسپورٹ اور مقرر راستے استعمال کریں۔ ٹریفک زیادہ ہو سکتی ہے؛ سڑکوں پر پیدل نہ چلیں اور غیر مصدقہ مشورے پر بار بار عمرے کا انتظام نہ کریں۔'
    },
    ref: 'Sahih al-Bukhari 1784; Sahih Muslim 1211'
  },
  {
    id: 'mina', city: 'makkah', kind: 'landmark', label: 'Hajj site — not an Umrah rite',
    name: 'Mina', ar: 'منى', ur: 'منیٰ', lat: 21.41330, lng: 39.89330,
    history: {
      en: 'Mina is a valley east of Makkah that becomes a vast tent city during Hajj. Pilgrims stay here on appointed Hajj days and the Jamarat area is located here.',
      ur: 'منیٰ مکہ کے مشرق میں ایک وادی ہے جو حج کے دنوں میں خیموں کے وسیع شہر میں بدل جاتی ہے۔ حجاج مقرر دنوں میں یہاں قیام کرتے ہیں اور جمرات کا علاقہ بھی یہی ہے۔'
    },
    significance: {
      en: 'Its rites belong to Hajj on specific dates. Staying in Mina or stoning the Jamarat is not part of Umrah and should not be added to an Umrah itinerary as worship.',
      ur: 'یہاں کے مناسک خاص تاریخوں میں حج سے متعلق ہیں۔ منیٰ میں قیام یا جمرات کو رمی کرنا عمرے کا حصہ نہیں اور اسے عمرے کی عبادت میں شامل نہ کریں۔'
    },
    visit: {
      en: 'Outside Hajj, the area is generally quiet and offers little reason for a dedicated visit. If travelling through, remain with authorised transport and respect any closed roads.',
      ur: 'حج کے علاوہ یہ علاقہ عموماً خاموش رہتا ہے اور خاص زیارت کی ضرورت نہیں۔ اگر راستے میں گزریں تو مجاز گاڑی کے ساتھ رہیں اور بند سڑکوں کی پابندی کریں۔'
    },
    access: {
      en: 'Hajj access is permit-controlled and crowd-managed. Do not enter camps, pedestrian tunnels or ritual routes without authorisation.',
      ur: 'حج میں داخلہ اجازت نامے اور بھیڑ کے انتظام سے مشروط ہے۔ اجازت کے بغیر کیمپوں، پیدل سرنگوں یا مناسک کے راستوں میں داخل نہ ہوں۔'
    },
    ref: 'Hajj-only location; follow official Nusuk and Hajj authority guidance'
  },
  {
    id: 'arafat', city: 'makkah', kind: 'landmark', label: 'Hajj site — not an Umrah rite',
    name: 'Arafat', ar: 'عرفات', ur: 'عرفات', lat: 21.35480, lng: 39.98400,
    history: {
      en: 'The plain of Arafat lies outside the Haram boundary, south-east of Makkah. On 9 Dhul Hijjah, Hajj pilgrims gather here for the essential stay of Wuquf.',
      ur: 'عرفات کا میدان حرم کی حدود سے باہر مکہ کے جنوب مشرق میں ہے۔ نو ذوالحجہ کو حجاج یہاں حج کے ناگزیر وقوف کے لیے جمع ہوتے ہیں۔'
    },
    significance: {
      en: 'Wuquf at Arafat is fundamental to Hajj on its appointed day. Visiting Arafat during an Umrah trip is optional sightseeing and does not substitute for Hajj or add to Umrah.',
      ur: 'مقررہ دن عرفات میں وقوف حج کا بنیادی رکن ہے۔ عمرے کے سفر میں عرفات جانا اختیاری مشاہدہ ہے؛ یہ حج کا بدل نہیں اور عمرے میں کچھ شامل نہیں کرتا۔'
    },
    visit: {
      en: 'There is limited shade across the open plain. If passing outside Hajj, carry water, avoid midday heat and do not treat unmarked areas as designated prayer sites.',
      ur: 'کھلے میدان میں سایہ کم ہے۔ حج کے علاوہ گزریں تو پانی رکھیں، دوپہر کی گرمی سے بچیں اور غیر نشان زد جگہوں کو مقرر نماز کی جگہ نہ سمجھیں۔'
    },
    access: {
      en: 'During Hajj the entire area operates under strict permits and transport controls. Road access at other times can also change; follow official signage.',
      ur: 'حج کے دوران پورے علاقے میں سخت اجازت اور ٹرانسپورٹ کنٹرول ہوتا ہے۔ دوسرے اوقات میں بھی سڑک کی رسائی بدل سکتی ہے؛ سرکاری اشارے دیکھیں۔'
    },
    ref: 'Qur’an 2:198; Hajj-specific rite'
  },
  {
    id: 'jabal-rahmah', city: 'makkah', kind: 'mountain', label: 'Within Arafat • optional visit',
    name: 'Jabal al-Rahmah', ar: 'جبل الرحمة', ur: 'جبل رحمہ', lat: 21.35492, lng: 39.98380,
    history: {
      en: 'This small rocky hill on the plain of Arafat is marked by a white pillar. It is traditionally associated with the Prophet’s ﷺ presence at Arafat during the Farewell Hajj.',
      ur: 'عرفات کے میدان میں یہ چھوٹی چٹانی پہاڑی سفید ستون سے نشان زد ہے۔ روایتی طور پر اس کا تعلق حجۃ الوداع کے موقع پر نبی کریم ﷺ کے عرفات میں قیام سے بیان کیا جاتا ہے۔'
    },
    significance: {
      en: 'Climbing the hill, touching its pillar or supplicating there is not an independent Hajj or Umrah requirement. Wuquf is valid anywhere within Arafat’s boundaries.',
      ur: 'پہاڑی چڑھنا، ستون چھونا یا وہاں دعا کرنا حج یا عمرے کا مستقل تقاضا نہیں۔ عرفات کی حدود میں کہیں بھی وقوف صحیح ہے۔'
    },
    visit: {
      en: 'The rocks can be slippery and crowded. Remain on level ground when congested and avoid climbing for photographs. Personal dua is valid without ascending.',
      ur: 'چٹانیں پھسلن والی اور بھیڑ والی ہو سکتی ہیں۔ بھیڑ ہو تو ہموار جگہ پر رہیں اور تصویر کے لیے نہ چڑھیں۔ چڑھے بغیر بھی ذاتی دعا درست ہے۔'
    },
    access: {
      en: 'Follow barriers and directions around the hill. Never cross into roads or restricted service zones to get closer.',
      ur: 'پہاڑی کے گرد رکاوٹوں اور ہدایات کی پیروی کریں۔ قریب جانے کے لیے سڑک یا پابند انتظامی علاقے میں داخل نہ ہوں۔'
    },
    ref: 'Sahih Muslim 1218 (Arafat); no special climbing rite prescribed'
  },
  {
    id: 'muzdalifah', city: 'makkah', kind: 'landmark', label: 'Hajj site — not an Umrah rite',
    name: 'Muzdalifah', ar: 'مزدلفة', ur: 'مزدلفہ', lat: 21.39310, lng: 39.92560,
    history: {
      en: 'Muzdalifah is an open area between Mina and Arafat. Hajj pilgrims stay here after leaving Arafat on the night of 9–10 Dhul Hijjah, according to the prescribed Hajj sequence.',
      ur: 'مزدلفہ منیٰ اور عرفات کے درمیان کھلا علاقہ ہے۔ حجاج نو ذوالحجہ کی رات عرفات سے روانہ ہونے کے بعد حج کے مقرر سلسلے کے مطابق یہاں قیام کرتے ہیں۔'
    },
    significance: {
      en: 'The overnight stay and connected practices are Hajj rites with detailed rules and concessions. They are not performed for Umrah.',
      ur: 'رات کا قیام اور متعلقہ اعمال حج کے مناسک ہیں جن کے تفصیلی احکام اور رعایتیں ہیں۔ یہ عمرے میں ادا نہیں کیے جاتے۔'
    },
    visit: {
      en: 'Outside Hajj there is normally no visitor programme. Do not collect pebbles here for an invented Umrah practice or enter operational Hajj areas.',
      ur: 'حج کے علاوہ عموماً کوئی زیارتی پروگرام نہیں ہوتا۔ کسی غیر ثابت عمرہ عمل کے لیے یہاں کنکریاں نہ جمع کریں اور حج کے انتظامی علاقوں میں داخل نہ ہوں۔'
    },
    access: {
      en: 'During Hajj, movement is controlled and potentially extremely crowded. Stay with your authorised group and follow the allocated route and timetable.',
      ur: 'حج میں آمدورفت کنٹرول اور انتہائی بھیڑ والی ہو سکتی ہے۔ اپنے مجاز گروپ کے ساتھ رہیں اور مختص راستہ و وقت کی پابندی کریں۔'
    },
    ref: 'Qur’an 2:198; Sahih Muslim 1218; Hajj-specific rite'
  },
  {
    id: 'masjid-nabawi', city: 'madinah', kind: 'mosque', label: 'The Prophet’s Mosque',
    name: 'Masjid an-Nabawi', ar: 'المسجد النبوي', ur: 'مسجد نبوی', lat: 24.46720, lng: 39.61110,
    history: {
      en: 'The Prophet ﷺ established this mosque after the Hijrah to Madinah. It served as a place of worship, learning and community, and has been expanded greatly over the centuries.',
      ur: 'نبی کریم ﷺ نے ہجرت کے بعد مدینہ میں اس مسجد کی بنیاد رکھی۔ یہ عبادت، علم اور معاشرے کا مرکز تھی اور مختلف ادوار میں اس کی وسیع توسیع ہوئی۔'
    },
    significance: {
      en: 'It is the Prophet’s ﷺ mosque and a place of immense blessing. A Madinah visit is highly meaningful but is not a condition or rite of Umrah.',
      ur: 'یہ نبی کریم ﷺ کی مسجد اور بے حد برکت کی جگہ ہے۔ مدینہ کا سفر نہایت بابرکت ہے مگر عمرے کی شرط یا رکن نہیں۔'
    },
    visit: {
      en: 'Enter with the right foot, recite the mosque dua and pray two rak’ahs of greeting where appropriate. Keep voices low, preserve space for others and send salam with adab.',
      ur: 'دائیں قدم سے داخل ہوں، مسجد کی دعا پڑھیں اور مناسب صورت میں دو رکعت تحیۃ المسجد ادا کریں۔ آواز پست رکھیں، دوسروں کی جگہ کا خیال رکھیں اور ادب سے سلام پیش کریں۔'
    },
    access: {
      en: 'Gates, women’s areas and Rawdah routes may be managed separately. Follow current staff directions and Nusuk guidance; schedules and access routes can change.',
      ur: 'دروازوں، خواتین کے حصوں اور روضہ کے راستوں کا انتظام الگ ہو سکتا ہے۔ موجودہ عملے اور نسک کی ہدایات دیکھیں؛ اوقات اور راستے بدل سکتے ہیں۔'
    },
    ref: 'Sahih al-Bukhari 1196; Sahih Muslim 1394'
  },
  {
    id: 'rawdah', city: 'madinah', kind: 'landmark', label: 'Booking/access guidance required',
    name: 'Al-Rawdah al-Sharifah', ar: 'الروضة الشريفة', ur: 'روضۂ رسول', lat: 24.46782, lng: 39.61072,
    history: {
      en: 'The Rawdah is the honoured area within the Prophet’s Mosque between his minbar and the room where he ﷺ is buried. Its layout has changed with the mosque’s expansions.',
      ur: 'روضہ مسجد نبوی کا وہ مکرم حصہ ہے جو نبی کریم ﷺ کے منبر اور آپ ﷺ کے مدفن والے حجرے کے درمیان ہے۔ مسجد کی توسیع کے ساتھ اس کا نقشہ بھی بدلا ہے۔'
    },
    significance: {
      en: 'The Prophet ﷺ described the area between his house and minbar as a garden from the gardens of Paradise. Prayer here is virtuous, but pushing or harming others invalidates the spirit of the visit.',
      ur: 'نبی کریم ﷺ نے اپنے گھر اور منبر کے درمیان کے حصے کو جنت کے باغوں میں سے باغ فرمایا۔ یہاں نماز کا فضل ہے مگر دھکا دے کر یا کسی کو تکلیف دے کر جانا زیارت کے ادب کے خلاف ہے۔'
    },
    visit: {
      en: 'Check the official Nusuk app for current Rawdah permit requirements, available slots and instructions for women. Arrive only at your confirmed time and bring the required digital or printed permit.',
      ur: 'روضہ کی اجازت، دستیاب وقت اور خواتین کی ہدایات کے لیے سرکاری نسک ایپ دیکھیں۔ صرف اپنے مقرر وقت پر جائیں اور مطلوبہ ڈیجیٹل یا پرنٹ اجازت نامہ ساتھ رکھیں۔'
    },
    access: {
      en: 'Access is commonly appointment-controlled and may change without notice. A booking is not guaranteed. Never attempt entry without the required permit or through a closed gate.',
      ur: 'داخلہ عموماً مقرر وقت کی اجازت سے مشروط اور بغیر اطلاع بدل سکتا ہے۔ بکنگ کی ضمانت نہیں۔ مطلوبہ اجازت کے بغیر یا بند گیٹ سے داخل ہونے کی کوشش نہ کریں۔'
    },
    ref: 'Sahih al-Bukhari 1196; official Nusuk access instructions'
  },
  {
    id: 'jannat-baqi', city: 'madinah', kind: 'cemetery', label: 'Cemetery • optional Ziyarat',
    name: 'Jannat al-Baqi', ar: 'جنة البقيع', ur: 'جنت البقیع', lat: 24.46702, lng: 39.61362,
    history: {
      en: 'Al-Baqi is Madinah’s principal historic cemetery, east of the Prophet’s Mosque. Many members of the Prophet’s ﷺ family, Companions and generations of Madinah’s people are buried here.',
      ur: 'البقیع مدینہ کا مرکزی تاریخی قبرستان ہے جو مسجد نبوی کے مشرق میں واقع ہے۔ نبی کریم ﷺ کے اہل بیت، بہت سے صحابہ اور مدینہ کی نسلیں یہاں مدفون ہیں۔'
    },
    significance: {
      en: 'The Prophet ﷺ would visit al-Baqi and pray for its people. A visit should cultivate remembrance of the Hereafter, salam and dua—not veneration of graves.',
      ur: 'نبی کریم ﷺ البقیع جاتے اور اہل قبور کے لیے دعا فرماتے۔ زیارت سے آخرت کی یاد، سلام اور دعا کا مقصد ہو، قبروں کی تعظیم شرکیہ نہیں۔'
    },
    visit: {
      en: 'Use the cemetery greeting authentically reported in Sahih Muslim. Remain composed, do not specify unverified graves, and avoid crowding entrances.',
      ur: 'صحیح مسلم میں ثابت اہل قبور کی سلام کی دعا پڑھیں۔ وقار رکھیں، غیر مصدقہ قبروں کو متعین نہ کریں اور دروازوں پر بھیڑ نہ کریں۔'
    },
    access: {
      en: 'Entry policies and visiting times, including arrangements for women, can change and may be restricted. Observe from designated areas when entry is not permitted.',
      ur: 'داخلے کے قواعد اور اوقات، بشمول خواتین کے انتظامات، بدل سکتے یا محدود ہو سکتے ہیں۔ داخلے کی اجازت نہ ہو تو مختص جگہ سے زیارت کریں۔'
    },
    ref: 'Sahih Muslim 974–977; current local entry rules apply'
  },
  {
    id: 'quba', city: 'madinah', kind: 'mosque', label: 'Optional mosque Ziyarat',
    name: 'Masjid Quba', ar: 'مسجد قباء', ur: 'مسجد قباء', lat: 24.43944, lng: 39.61722,
    history: {
      en: 'Quba was founded in the early days of the Prophet’s ﷺ arrival at Madinah. The present mosque is a much later reconstruction on this historically blessed site.',
      ur: 'قباء کی بنیاد نبی کریم ﷺ کے مدینہ پہنچنے کے ابتدائی دنوں میں رکھی گئی۔ موجودہ مسجد اس تاریخی بابرکت جگہ پر بعد کی تعمیر شدہ عمارت ہے۔'
    },
    significance: {
      en: 'Authentic hadith mention the virtue of purifying oneself at home and praying in Quba. The visit is recommended by many scholars when travelling to Madinah, but is not part of Umrah.',
      ur: 'صحیح احادیث میں گھر سے پاکیزگی کرکے قباء میں نماز پڑھنے کا فضل آیا ہے۔ بہت سے علما مدینہ میں زیارت کو مستحب سمجھتے ہیں، مگر یہ عمرے کا حصہ نہیں۔'
    },
    visit: {
      en: 'Travel calmly, pray the regular or voluntary prayers permitted at that time and avoid treating any particular pillar as mandatory. Check local prayer-time etiquette.',
      ur: 'سکون سے جائیں، اس وقت کی جائز فرض یا نفل نماز ادا کریں اور کسی خاص ستون کو لازم نہ سمجھیں۔ نماز کے وقت کے مقامی آداب ملحوظ رکھیں۔'
    },
    access: {
      en: 'Visitor traffic becomes heavy around prayers. Use marked pedestrian crossings and mosque entrances, and do not block local roads while waiting for transport.',
      ur: 'نماز کے اطراف زائرین کی رونق بڑھ جاتی ہے۔ نشان زد پیدل راستے اور مسجد کے دروازے استعمال کریں اور ٹرانسپورٹ کے انتظار میں سڑک نہ روکیں۔'
    },
    ref: 'Qur’an 9:108; Sunan al-Tirmidhi 324; Sunan Ibn Majah 1412'
  },
  {
    id: 'qiblatain', city: 'madinah', kind: 'mosque', label: 'Optional historical Ziyarat',
    name: 'Masjid al-Qiblatain', ar: 'مسجد القبلتين', ur: 'مسجد قبلتین', lat: 24.48402, lng: 39.57862,
    history: {
      en: 'This mosque is traditionally identified with the occasion when the direction of prayer was changed from Bayt al-Maqdis toward the Kaaba during congregational prayer.',
      ur: 'روایتی طور پر اس مسجد کو اس واقعے سے منسوب کیا جاتا ہے جب جماعت کی نماز کے دوران قبلہ بیت المقدس سے خانہ کعبہ کی طرف بدلا گیا۔'
    },
    significance: {
      en: 'It recalls the Qur’anic command to face al-Masjid al-Haram. It is a historical mosque to visit; there is no prescribed re-enactment or special number of rak’ahs.',
      ur: 'یہ حرم کی طرف رخ کرنے کے قرآنی حکم کی یاد دلاتی ہے۔ یہ تاریخی مسجد ہے؛ واقعے کی نقل یا خاص تعداد کی نوافل مقرر نہیں۔'
    },
    visit: {
      en: 'Observe normal mosque etiquette and the current prayer arrangements. The building has been renovated, so do not assume every feature dates to the prophetic era.',
      ur: 'مسجد کے عام آداب اور موجودہ نماز کے انتظامات کا خیال رکھیں۔ عمارت کی تجدید ہو چکی ہے، اس لیے ہر حصے کو عہد نبوی کا نہ سمجھیں۔'
    },
    access: {
      en: 'Opening arrangements may vary outside prayer times. Do not enter when closed or interrupt an ongoing congregation for sightseeing.',
      ur: 'نماز کے علاوہ کھلنے کے انتظامات مختلف ہو سکتے ہیں۔ بند ہو تو داخل نہ ہوں اور سیاحت کے لیے جاری جماعت میں خلل نہ ڈالیں۔'
    },
    ref: 'Qur’an 2:144; Sahih al-Bukhari 4488 (change of qiblah)'
  },
  {
    id: 'mount-uhud', city: 'madinah', kind: 'mountain', label: 'Optional historical Ziyarat',
    name: 'Mount Uhud', ar: 'جبل أحد', ur: 'کوہ احد', lat: 24.50450, lng: 39.61330,
    history: {
      en: 'Uhud is the mountain north of Madinah near which the Battle of Uhud took place in the third year after Hijrah. The wider site includes the area of the martyrs.',
      ur: 'احد مدینہ کے شمال میں وہ پہاڑ ہے جس کے قریب ہجرت کے تیسرے سال غزوۂ احد پیش آیا۔ وسیع علاقے میں شہداء کی جگہ بھی شامل ہے۔'
    },
    significance: {
      en: 'The Prophet ﷺ expressed love for Uhud. Its history teaches steadfastness, obedience and reliance upon Allah; it is not a station of Umrah.',
      ur: 'نبی کریم ﷺ نے احد سے محبت کا اظہار فرمایا۔ اس کی تاریخ ثابت قدمی، اطاعت اور اللہ پر بھروسا سکھاتی ہے؛ یہ عمرے کا منزل نہیں۔'
    },
    visit: {
      en: 'Visit with a knowledgeable guide if possible and take time to reflect rather than rushing between stops. Heat can be intense across the exposed ground.',
      ur: 'ممکن ہو تو باعلم رہنما کے ساتھ جائیں اور جلدی کی بجائے غور و فکر کا وقت دیں۔ کھلی زمین پر گرمی شدید ہو سکتی ہے۔'
    },
    access: {
      en: 'There is no need to climb the mountain. Stay on safe, marked ground and avoid rocky ascents, especially in heat, poor light or crowded conditions.',
      ur: 'پہاڑ چڑھنے کی ضرورت نہیں۔ محفوظ نشان زد زمین پر رہیں، خصوصاً گرمی، کم روشنی یا بھیڑ میں چٹانوں پر نہ چڑھیں۔'
    },
    ref: 'Sahih al-Bukhari 2889; Sahih Muslim 1392'
  },
  {
    id: 'battle-uhud', city: 'madinah', kind: 'landmark', label: 'Historical battlefield area',
    name: 'Site of the Battle of Uhud', ar: 'موقع غزوة أحد', ur: 'غزوۂ احد کا مقام', lat: 24.50380, lng: 39.61170,
    history: {
      en: 'The battlefield area includes the plain below Uhud and the smaller archers’ hill associated with the position assigned during the battle. The Martyrs of Uhud cemetery is nearby.',
      ur: 'جنگ کے میدان میں احد کے نیچے کا میدان اور تیر اندازوں کی پہاڑی (جبل الرماۃ) شامل ہے جہاں جنگ کے دوران تیر اندازوں کو تعینات کیا گیا تھا۔ شہدائے احد کا قبرستان قریب ہے۔'
    },
    significance: {
      en: 'The battle and its Qur’anic lessons remain central to the Seerah. Offer salam and dua for the martyrs without unverified storytelling or ritual practices at particular rocks.',
      ur: 'یہ جنگ اور اس کے قرآنی اسباق سیرت میں اہم ہیں۔ شہداء کے لیے سلام اور دعا کریں، غیر مصدقہ قصوں یا خاص چٹانوں پر مذہبی رسومات سے بچیں۔'
    },
    visit: {
      en: 'The area can be hot, dusty and crowded with vendors and vehicles. Keep valuables secure and use authorised pedestrian routes around the cemetery and viewpoints.',
      ur: 'یہ علاقہ گرم، گرد آلود اور دکانوں و گاڑیوں سے مصروف ہو سکتا ہے۔ قیمتی سامان محفوظ رکھیں اور قبرستان و مقامات کے گرد مجاز پیدل راستے استعمال کریں۔'
    },
    access: {
      en: 'The cemetery and specific areas may be fenced or have controlled entry. Do not cross barriers, climb unsafe slopes or enter graves areas when access is closed.',
      ur: 'قبرستان اور بعض جگہیں باڑ یا کنٹرول داخلے والی ہو سکتی ہیں۔ رکاوٹیں عبور نہ کریں، خطرناک ڈھلوان نہ چڑھیں اور بندشی میں قبروں کے علاقے میں نہ جائیں۔'
    },
    ref: 'Qur’an 3:121–179; Sahih al-Bukhari 4043–4048'
  },
  {
    id: 'seven-mosques', city: 'madinah', kind: 'mosque', label: 'Optional historical Ziyarat',
    name: 'The Seven Mosques Area', ar: 'المساجد السبعة', ur: 'سات مساجد کا علاقہ', lat: 24.47702, lng: 39.60290,
    history: {
      en: 'This group of small mosques on the western side of Madinah is associated with positions connected to the Battle of the Trench. The name is historical; the visible group and numbering have changed over time.',
      ur: 'مدینہ کے مغربی حصے میں چھوٹی مساجد کا یہ مجموعہ غزوۂ خندق سے جڑی جگہوں سے منسوب ہے۔ نام تاریخی ہے؛ موجودہ مساجد اور ان کی گنتی وقت کے ساتھ بدلی ہے۔'
    },
    significance: {
      en: 'The area encourages reflection on the Trench and the Muslim community’s trust in Allah. The mosques are not seven obligatory stops and no special circuit is prescribed.',
      ur: 'یہ علاقہ غزوۂ خندق اور مسلمانوں کے اللہ پر توکل کی یاد دلاتا ہے۔ یہ سات لازمی منزلیں نہیں اور کوئی خاص طواف یا دور مقرر نہیں۔'
    },
    visit: {
      en: 'Masjid al-Fath is the best-known mosque in the group. Treat the location respectfully and avoid repeating unverified accounts about individual commanders’ exact positions.',
      ur: 'اس مجموعے میں مسجد فتح سب سے زیادہ معروف ہے۔ جگہ کے ادب کا خیال رکھیں اور انفرادی کمانڈروں کی قطعی جگہوں کے غیر مصدقہ قصے دہرانے سے بچیں۔'
    },
    access: {
      en: 'Some mosques may be closed outside prayer times or inaccessible due to maintenance and development. Visit only areas open to the public.',
      ur: 'بعض مساجد نماز سے باہر یا مرمت و تعمیر کی وجہ سے بند ہو سکتی ہیں۔ صرف عوام کے لیے کھلی جگہیں دیکھیں۔'
    },
    ref: 'Qur’an 33:9–27; historical identifications vary'
  },
  {
    id: 'ghamama', city: 'madinah', kind: 'mosque', label: 'Optional historical Ziyarat',
    name: 'Masjid al-Ghamama', ar: 'مسجد الغمامة', ur: 'مسجد غمامہ', lat: 24.46615, lng: 39.60895,
    history: {
      en: 'This historic mosque stands south-west of the Prophet’s Mosque. It is associated with places where the Prophet ﷺ performed Eid prayer and prayed for rain; its name refers to a cloud.',
      ur: 'یہ تاریخی مسجد مسجد نبوی کے جنوب مغرب میں واقع ہے۔ یہ ایسی جگہوں سے منسوب ہے جہاں نبی کریم ﷺ نے عید اور استسقاء کی نماز پڑھی؛ اس کے نام کا تعلق بادل سے ہے۔'
    },
    significance: {
      en: 'It forms part of Madinah’s historical landscape. A visit offers Seerah reflection, but it has no separate Umrah significance or mandatory devotional practice.',
      ur: 'یہ مدینہ کے تاریخی منظرنامے کا حصہ ہے۔ زیارت سیرت پر غور کا موقع دیتی ہے، مگر اس کی عمرے میں الگ حیثیت یا لازم عبادت نہیں۔'
    },
    visit: {
      en: 'It is close to the central mosque area and can be included without a long journey. Respect barriers, worshippers and any scheduled closure.',
      ur: 'یہ مرکزی مسجد کے قریب ہے اور طویل سفر کے بغیر دیکھی جا سکتی ہے۔ رکاوٹوں، نمازیوں اور مقرر بندش کا احترام کریں۔'
    },
    access: {
      en: 'The building may open mainly around prayer times or remain closed for preservation. Exterior viewing is sufficient when entry is unavailable.',
      ur: 'عمارت نماز کے اوقات میں کھل سکتی ہے یا تحفظ کے لیے بند رہ سکتی ہے۔ داخلہ نہ ملے تو باہر سے مشاہدہ کافی ہے۔'
    },
    ref: 'Sahih al-Bukhari 961, 1021 (Eid and rain prayer traditions)'
  }
];

window.MahiData.placeImages = {
  makkah: './assets/images/makkah.jpg',
  madinah: './assets/images/madinah.jpg'
};
