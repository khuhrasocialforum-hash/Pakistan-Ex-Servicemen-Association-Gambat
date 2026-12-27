import { NewsItem, ProjectItem, GalleryImage } from './types';

export const mockNews: NewsItem[] = [
  {
    id: 'news-1',
    title: {
      en: 'Annual Veterans Welfare Consultation Meeting Announced for Gambat',
      ur: 'گمبٹ میں سالانہ سابق فوجیوں کی فلاحی مشاورت کا اعلان',
      sd: 'گمبٽ ۾ سالانه اڳوڻن فوجين جي فلاحي مشاورت جو اعلان'
    },
    category: {
      en: 'Association Notice',
      ur: 'تنظیمی نوٹس',
      sd: 'تنظيمي نوٽيس'
    },
    date: '2026-12-15',
    summary: {
      en: 'The executive committee has announced the schedule for the upcoming quarterly veterans welfare consultation meeting at Gambat.',
      ur: 'ایگزیکٹو کمیٹی نے گمبٹ میں آئندہ سہ ماہی سابق فوجیوں کی فلاحی مشاورت کے اجلاس کے شیڈول کا اعلان کر دیا ہے۔',
      sd: 'ايگزيڪٽو ڪميٽي گمبٽ ۾ ايندڙ سه ماهي اڳوڻن فوجين جي فلاحي مشاورت جي گڏجاڻي جي شيڊول جو اعلان ڪيو آهي.'
    },
    content: {
      en: 'The Pakistan Ex-Servicemen Association Gambat chapter will hold its quarterly consultation meeting under the chairmanship of President Mumtaz Ali Khuhro. All registered retired personnel and veterans of Tehsil Gambat are invited to attend to discuss ongoing welfare support, medical assistance programs, and martyr family welfare initiatives.',
      ur: 'پاکستان ایکس سروس مین ایسوسی ایشن گمبٹ چیپٹر صدر ممتاز علی کھوڑو کی زیر صدارت اپنا سہ ماہی مشاورتی اجلاس منعقد کرے گا۔ تحصیل گمبٹ کے تمام رجسٹرڈ ریٹائرڈ اہلکار اور سابق فوجی جاری فلاحی امداد، طبی امداد کے پروگراموں اور شہداء کے خاندانوں کے فلاحی اقدامات پر تبادلہ خیال کے لیے مدعو ہیں۔',
      sd: 'پاڪستان ايڪس سروسمين ايسوسيئيشن گمبٽ چيپٽر صدر ممتاز علي کوهڙو جي صدارت ۾ پنهنجو سه ماهي مشاورتي اجلاس منعقد ڪندو. تحصيل گمبٽ جا سڀ رجسٽرڊ رٽائرڊ اهلڪار ۽ اڳوڻا فوجي جاري فلاحي امداد، طبي امداد جي پروگرامن ۽ شهيدن جي خاندانن جي فلاحي قدمن تي بحث ڪرڻ لاءِ مدعو آهن.'
    },
    featured: true
  },
  {
    id: 'news-2',
    title: {
      en: 'Welfare Guidance Camp Established for Retired Defence Personnel',
      ur: 'ریٹائرڈ دفاعی اہلکاروں کے لیے فلاحی رہنمائی کیمپ کا قیام',
      sd: 'رٽائرڊ دفاعي اهلڪارن لاءِ فلاحي رهنمائي ڪيمپ جو قيام'
    },
    category: {
      en: 'Community Service',
      ur: 'کمیونٹی سروس',
      sd: 'ڪميونيٽي سروس'
    },
    date: '2026-11-28',
    summary: {
      en: 'A special advisory camp was organized to guide retired soldiers on pension documentation, medical facilities, and benevolent grants.',
      ur: 'ریٹائرڈ فوجیوں کو پنشن کے کاغذات، طبی سہولیات اور فلاحی گرانٹس کے بارے میں رہنمائی دینے کے لیے ایک خصوصی مشاورتی کیمپ لگایا گیا۔',
      sd: 'رٽائرڊ فوجين کي پينشن جي ڪاغذات، طبي سهولتن ۽ فلاحي گرانٽس بابت رهنمائي ڏيڻ لاءِ هڪ خاص مشاورتي ڪيمپ لڳਾਇਆ ويو.'
    },
    content: {
      en: 'Under the guidance of President Mumtaz Ali Khuhro, the association successfully facilitated numerous veterans with pension verification queries, medical card renewals, and grievance redressal guidance during the monthly advisory session in Gambat.',
      ur: 'صدر ممتاز علی کھوڑو کی رہنمائی میں، ایسوسی ایشن نے گمبٹ میں ماہانہ مشاورتی سیشن کے دوران پنشن کی تصدیق کے سوالات، میڈیکل کارڈ کی تجدید اور شکایات کے ازالے کی رہنمائی میں متعدد سابق فوجیوں کی کامیابی سے مدد کی۔',
      sd: 'صدر ممتاز علي کوهڙو جي رهنمائي ۾، ايسوسيئيشن گمبٽ ۾ مهيني واري مشاورتي سيشن دوران پينشن جي تصديق جي سوالن، ميڊिकल ڪارڊ جي تجدید ۽ شڪایتن جي ازالي جي رهنمائي ۾ ڪيترن ئي اڳوڻن فوجين جي ڪاميابيءَ سان مدد ڪئي.'
    },
    featured: false
  },
  {
    id: 'news-3',
    title: {
      en: 'Tribute to Shuhada and Ghazis of Pakistan Armed Forces',
      ur: 'افواج پاکستان کے شہداء اور غازیوں کو زبردست خراج تحسین',
      sd: 'افواج پاڪستان جي شهيدن ۽ غازين کي زبردست خراج تحسين'
    },
    category: {
      en: 'National Tribute',
      ur: 'قومی خراج تحسین',
      sd: 'قومي خراج تحسين'
    },
    date: '2026-09-06',
    summary: {
      en: 'Pakistan Ex-Servicemen Association Gambat honors the supreme sacrifices of martyrs and the unwavering dedication of Ghazis.',
      ur: 'پاکستان ایکس سروس مین ایسوسی ایشن گمبٹ شہداء کی عظیم قربانیوں اور غازیوں کے غیر متزلزل عزم کو خراج تحسین پیش کرتی ہے۔',
      sd: 'پاڪستان ايڪس سروسمين ايسوسيئيشن گمبٽ شهيدن جي عظيم قربانين ۽ غازين جي اڻٽूट عزم کي خراج تحسين پيش ڪري ٿي.'
    },
    content: {
      en: 'On the occasion of Defence Day, the association members gathered at Gambat to offer prayers for national security, pay respects to the Shuhada families, and reaffirm their resolve to stand united for the peace and prosperity of Pakistan.',
      ur: 'یوم دفاع کے موقع پر، ایسوسی ایشن کے ارکان نے گمبٹ میں جمع ہو کر ملکی سلامتی کے لیے دعائیں مانگیں، شہداء کے خاندانوں کو خراج عقیدت پیش کیا، اور پاکستان کے امن اور خوشحالی کے لیے متحد رہنے کے اپنے عزم کا اعادہ کیا۔',
      sd: 'يوم دفاع جي موقعي تي، ايسوسيئيشن جي ميمبرن گمبٽ ۾ گڏ ٿي ملڪي سلامتي لاءِ دعائون گهريون، شهيدن جي خاندانن کي خراج عقيدت پيش ڪيو، ۽ پاڪستان جي امن ۽ خوشحالی لاءِ گڏ رهڻ جي پنهنجي عزم جو اعادہ ڪيو.'
    },
    featured: false
  }
];

export const mockProjects: ProjectItem[] = [
  {
    id: 'proj-1',
    title: {
      en: 'Veterans Benevolent Advisory Cell',
      ur: 'سابق فوجیوں کا فلاحی مشاورتی سیل',
      sd: 'اڳوڻن فوجين جو فلاحي مشاورتي سيل'
    },
    category: 'veterans',
    categoryLabel: {
      en: 'Veterans Support',
      ur: 'سابق فوجیوں کی مدد',
      sd: 'اڳوڻن فوجين جي مدد'
    },
    image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80',
    description: {
      en: 'A dedicated guidance bureau providing pension documentation assistance, post-retirement career counseling, and administrative support for veterans in Gambat.',
      ur: 'گمبٹ میں سابق فوجیوں کے لیے پنشن کے کاغذات، ریٹائرمنٹ کے بعد کیریئر کونسلنگ اور انتظامی مدد فراہم کرنے والا ایک وقف شدہ رہنمائی بیورو۔',
      sd: 'گمبٽ ۾ اڳوڻن فوجين لاءِ پينشن جي ڪاغذات، رٽائرمنٽ کان پوءِ ڪيريئر ڪائونسلنگ ۽ انتظامي مدد فراهم ڪندڙ هڪ وقف رهنمائي بيورو.'
    },
    date: '2026-01-10',
    status: {
      en: 'Active Program',
      ur: 'فعال پروگرام',
      sd: 'فعال پروگرام'
    }
  },
  {
    id: 'proj-2',
    title: {
      en: 'Martyrs Families Care & Support Initiative',
      ur: 'شہداء کے خاندانوں کی دیکھ بھال اور امدادی اقدام',
      sd: 'شهيدن جي خاندانن جي سنڀال ۽ امدادي قدم'
    },
    category: 'martyrs',
    categoryLabel: {
      en: "Martyrs' Families",
      ur: 'شہداء کے خاندان',
      sd: 'شهيدن جا خاندان'
    },
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb9?auto=format&fit=crop&w=800&q=80',
    description: {
      en: 'Periodic welfare visits, educational support facilitation, and priority moral backing for the widows and children of brave Shuhada.',
      ur: 'بہادر شہداء کی بیواؤں اور بچوں کے لیے وقتاً فوقتاً فلاحی دورے، تعلیمی مدد کی فراہمی اور ترجیحی اخلاقی پشت پناهی۔',
      sd: 'بهادر شهيدن جي بيواؤں ۽ ٻارن لاءِ وقتاً فوقتاً فلاحي دورا، تعليمي مدد جي فراهمي ۽ ترجيحي اخلاقي پٺڀرائي.'
    },
    date: '2026-02-15',
    status: {
      en: 'Ongoing',
      ur: 'جاری ہے',
      sd: 'جاري آهي'
    }
  },
  {
    id: 'proj-3',
    title: {
      en: 'Gambat Community Health & Medical Camp',
      ur: 'گمبٹ کمیونٹی ہیلتھ اینڈ میڈیکل کیمپ',
      sd: 'گمبٽ ڪميونيٽي هيلٿ اينڊ ميڊيڪل ڪيمپ'
    },
    category: 'medical',
    categoryLabel: {
      en: 'Medical Assistance',
      ur: 'طبی امداد',
      sd: 'طبی امداد'
    },
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    description: {
      en: 'Organizing free medical checkups, specialist health consultations, and medicine facilitation for senior veterans and deserving citizens.',
      ur: 'سینئر سابق فوجیوں اور مستحق شہریوں کے لیے مفت طبی معائنے، ماہر صحت کے مشوروں اور ادویات کی فراہمی کا انتظام۔',
      sd: 'سینئر اڳوڻن فوجين ۽ مستحق شهرين لاءِ مفت طبي معائني، ماهر صحت جي مشورن ۽ دوا جي فراهمي جو انتظام.'
    },
    date: '2026-03-01',
    status: {
      en: 'Planned Initiative',
      ur: 'مجوزہ اقدام',
      sd: 'تجويز ڪيل قدم'
    }
  },
  {
    id: 'proj-4',
    title: {
      en: 'Tehsil Gambat Youth Patriotism & Mentorship Drive',
      ur: 'تحصیل گمبٹ یوتھ پیٹریاٹزم اینڈ مینٹورشپ مہم',
      sd: 'تحصيل گمبٽ يوٿ پيٽرياٽزم اينڊ مينٽورشپ مهم'
    },
    category: 'community',
    categoryLabel: {
      en: 'Community Assistance',
      ur: 'کمیونٹی امداد',
      sd: 'ڪميونيٽي امداد'
    },
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80',
    description: {
      en: 'Involving retired defence officers to mentor local youth on discipline, leadership, physical fitness, and civic responsibility.',
      ur: 'مقامی نوجوانوں کو نظم و ضبط، قیادت، جسمانی فٹنس اور شہری ذمہ داری پر رہنمائی کے لیے ریٹائرڈ دفاعی افسران کو شامل کرنا۔',
      sd: 'مقامی نوجوانن کي نظم و ضبط، قيادت، جسماني فٽنس ۽ شهري ذميواري تي رهنمائي لاءِ رٽائرڊ دفاعي افسرن کي شامل ڪرڻ.'
    },
    date: '2026-04-12',
    status: {
      en: 'Active Program',
      ur: 'فعال پروگرام',
      sd: 'فعال پروگرام'
    }
  }
];

export const mockGallery: GalleryImage[] = [
  {
    id: 'gal-1',
    title: {
      en: 'Annual General Assembly & Veterans Gathering',
      ur: 'سالانہ جنرل اسمبلی اور سابق فوجیوں کا اجتماع',
      sd: 'سالانه جنرل اسمबली ۽ اڳوڻن فوجين جو اجتماع'
    },
    category: 'events',
    categoryLabel: {
      en: 'Events',
      ur: 'تقریبات',
      sd: 'تقريبون'
    },
    url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=80',
    caption: {
      en: 'Veterans gathering in Gambat under the leadership of President Mumtaz Ali Khuhro.',
      ur: 'صدر ممتاز علی کھوڑو کی قیادت میں گمبٹ میں سابق فوجیوں کا اجتماع۔',
      sd: 'صدر ممتاز علي کوهڙو جي قيادت ۾ گمبٽ ۾ اڳوڻن فوجين جو اجتماع.'
    }
  },
  {
    id: 'gal-2',
    title: {
      en: 'Executive Committee Coordination Session',
      ur: 'ایگزیکٹو کمیٹی کا تنظیمی رابطہ اجلاس',
      sd: 'ايگزيڪٽو ڪميٽي جو تنظيمي رابطو اجلاس'
    },
    category: 'meetings',
    categoryLabel: {
      en: 'Meetings',
      ur: 'میٹنگز',
      sd: 'ميٽنگون'
    },
    url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80',
    caption: {
      en: 'Executive council discussing welfare policies and veteran support initiatives.',
      ur: 'ایگزیکٹو کونسل فلاحی پالیسیوں اور سابق فوجیوں کی امدادی اقدامات پر تبادلہ خیال کر رہی ہے۔',
      sd: 'ايگزيڪٽو ڪائونسل فلاحي پاليسين ۽ اڳوڻن فوجين جي امدادي قدمن تي بحث ڪري رهي آهي.'
    }
  },
  {
    id: 'gal-3',
    title: {
      en: 'Martyrs Families Benevolent Support Visit',
      ur: 'شہداء کے خاندانوں کا فلاحی امدادی دورہ',
      sd: 'شهيدن جي خاندانن جو فلاحي امدادي دورو'
    },
    category: 'welfare',
    categoryLabel: {
      en: 'Welfare',
      ur: 'فلاحی کام',
      sd: 'فلاحي ڪم'
    },
    url: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1000&q=80',
    caption: {
      en: 'Association representatives meeting with families of brave Shuhada in Gambat.',
      ur: 'ایسوسی ایشن کے نمائندے گمبٹ میں بہادر شہداء کے خاندانوں سے ملاقات کر رہے ہیں۔',
      sd: 'اييسوسيئيشن جا نمائندا گمبٽ ۾ بهادر شهيدن جي خاندانن سان ملاقات ڪري رهيا آهن.'
    }
  },
  {
    id: 'gal-4',
    title: {
      en: 'Defence Day Commemoration & Tribute',
      ur: 'یوم دفاع کی تقریب اور خراج عقیدت',
      sd: 'يوم دفاع جي تقريب ۽ خراج عقيدت'
    },
    category: 'events',
    categoryLabel: {
      en: 'Events',
      ur: 'تقریبات',
      sd: 'تقريبون'
    },
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
    caption: {
      en: 'Veterans and community members commemorating national defenders.',
      ur: 'سابق فوجی اور کمیونٹی کے اراکین قومی محافظوں کو خراج عقیدت پیش کر رہے ہیں۔',
      sd: 'اڳوڻا فوجي ۽ ڪميونيٽي جا ميمبر قومي محافظن کي خراج عقيدت پيش ڪري رهيا آهن.'
    }
  },
  {
    id: 'gal-5',
    title: {
      en: 'Advisory Bureau & Pension Guidance Desk',
      ur: 'مشاورتی بیورو اور پنشن گائیڈنس ڈیسک',
      sd: 'مشاورتي بيورو ۽ پينشن گائيڊنس ڊيسڪ'
    },
    category: 'welfare',
    categoryLabel: {
      en: 'Welfare',
      ur: 'فلاحی کام',
      sd: 'فلاحي ڪم'
    },
    url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
    caption: {
      en: 'Serving retired personnel with documentation and welfare assistance.',
      ur: 'کاغذات اور فلاحی امداد کے ساتھ ریٹائرڈ اہلکاروں کی خدمت۔',
      sd: 'ڪاغذات ۽ فلاحي امداد سان رٽائرڊ اهلڪارن جي خدمت.'
    }
  },
  {
    id: 'gal-6',
    title: {
      en: 'Historical Veterans Fellowship & Unity Meet',
      ur: 'تاریخی سابق فوجیوں کی فیلوشپ اور اتحاد میٹ',
      sd: 'تاريخي اڳوڻن فوجين جي فيلوشپ ۽ اتحاد ميٽ'
    },
    category: 'historical',
    categoryLabel: {
      en: 'Historical',
      ur: 'تاریخی',
      sd: 'تاريخي'
    },
    url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=80',
    caption: {
      en: 'Archival snapshot of veteran camaraderie and mutual respect in Sindh.',
      ur: 'سندھ میں سابق فوجیوں کی کامریڈی اور باہمی احترام کی تاریخی جھلک۔',
      sd: 'سنڌ ۾ اڳوڻن فوجين جي ڪامريڊي ۽ باهمي احترام جي تاريخي جھلڪ.'
    }
  }
];
