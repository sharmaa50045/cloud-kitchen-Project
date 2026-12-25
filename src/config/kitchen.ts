export type Language = 'en' | 'hi';

export type MenuCategory =
  | 'Starters'
  | 'Main Course'
  | 'Combos'
  | 'Desserts'
  | 'Drinks';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface KitchenConfig {
  name: string;
  tagline: LocalizedText;
  cuisine: string;
  deliveryArea: string;
  city: string;
  address: string;
  timing: string;
  phoneDisplay: string;
  /** Digits only with country code (e.g. "919876543210"). Keep empty until configured. */
  whatsappNumber: string;
  email: string;
  fssaiNumber: string;
  mapsUrl: string;
  swiggyUrl: string;
  zomatoUrl: string;
  social: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  /** Set to false once real prices are entered in MENU_ITEMS below */
  pricesArePlaceholders: boolean;
}

export const KITCHEN_CONFIG: KitchenConfig = {
  name: 'Divya Kitchen',
  tagline: {
    en: 'Ghar jaisa khana, aapke darwaze tak',
    hi: 'घर जैसा खाना, आपके दरवाज़े तक',
  },
  cuisine: '[North Indian / Chinese / South Indian / Tiffin Service]',
  deliveryArea: '[Your Area, City]',
  city: '[City]',
  address: '[Full Kitchen Address, Landmark, City – PIN Code]',
  timing: '[Opening – Closing Time, e.g. 11:00 AM – 11:00 PM]',
  phoneDisplay: '[+91 XXXXX XXXXX]',
  whatsappNumber: '',
  email: '[orders@yourkitchen.com]',
  fssaiNumber: '[XXXXXXXXXXXXXX]',
  mapsUrl: '',
  swiggyUrl: '',
  zomatoUrl: '',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  pricesArePlaceholders: true,
};

export const IMAGES = {
  hero: '/src/assets/images/hero_indian_spread_1798178921775.jpg',
  paneerTikka: '/src/assets/images/dish_paneer_tikka_1798178921628.jpg',
  curryCombo: '/src/assets/images/dish_curry_combo_1798178923241.jpg',
  dumBiryani: '/src/assets/images/dish_dum_biryani_1798178923393.jpg',
  gulabJamun: '/src/assets/images/dish_gulab_jamun_1798178923553.jpg',
  freshSpices: '/src/assets/images/about_fresh_spices_1798178924761.jpg',
};

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  category: MenuCategory;
  price: number;
  isVeg: boolean;
  isBestseller?: boolean;
  image?: string;
  servingNote?: LocalizedText;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Main Course',
  'Combos',
  'Desserts',
  'Drinks',
];

export const CATEGORY_LABELS: Record<MenuCategory | 'All', LocalizedText> = {
  All: { en: 'All', hi: 'सभी' },
  Starters: { en: 'Starters', hi: 'स्टार्टर्स' },
  'Main Course': { en: 'Main Course', hi: 'मेन कोर्स' },
  Combos: { en: 'Combos', hi: 'कॉम्बो मील्स' },
  Desserts: { en: 'Desserts', hi: 'मीठा (डेज़र्ट)' },
  Drinks: { en: 'Drinks', hi: 'ड्रिंक्स' },
};

/**
 * Sample menu template so cart & WhatsApp order generation work immediately.
 * Replace dish names, descriptions, and placeholder prices before launch.
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'paneer-tikka',
    name: { en: 'Smoky Paneer Tikka', hi: 'स्मोकी पनीर टिक्का' },
    description: {
      en: 'Char-grilled cottage cheese cubes marinated in hung curd and roasted spices, served with mint chutney.',
      hi: 'मसालेदार दही में मैरीनेट किया हुआ ताज़ा पनीर, हरी चटनी और प्याज के साथ।',
    },
    category: 'Starters',
    price: 220,
    isVeg: true,
    isBestseller: true,
    image: IMAGES.paneerTikka,
    servingNote: { en: '6 pcs', hi: '6 पीस' },
  },
  {
    id: 'crispy-chilli-mushroom',
    name: { en: 'Crispy Chilli Mushroom', hi: 'क्रिस्पी चिली मशरूम' },
    description: {
      en: 'Wok-tossed button mushrooms glazed with garlic, bell peppers, and house soy-chilli sauce.',
      hi: 'लहसुन, शिमला मिर्च और सॉय-चिली सॉस में तैयार क्रिस्पी मशरूम।',
    },
    category: 'Starters',
    price: 210,
    isVeg: true,
  },
  {
    id: 'chicken-malai-tikka',
    name: { en: 'Chicken Malai Tikka', hi: 'चिकन मलाई टिक्का' },
    description: {
      en: 'Tender boneless chicken skewers roasted gently in cashew-cream marinade with mild cardamom.',
      hi: 'काजू-क्रीम और इलायची मसाले में भुने हुए मुलायम चिकन पीस।',
    },
    category: 'Starters',
    price: 280,
    isVeg: false,
    servingNote: { en: '6 pcs', hi: '6 पीस' },
  },
  {
    id: 'butter-curry-bowl',
    name: { en: 'Signature Makhani Curry & Naan', hi: 'स्पेशल मखनी करी और नान' },
    description: {
      en: 'Slow-simmered tomato-butter gravy finished with fresh cream and coriander. Update veg/non-veg option as needed.',
      hi: 'धीमी आंच पर पकी टमाटर-मक्खन की ग्रेवी, बटर नान और सलाद के साथ।',
    },
    category: 'Main Course',
    price: 260,
    isVeg: true,
    isBestseller: true,
    image: IMAGES.curryCombo,
    servingNote: { en: 'Serves 1–2', hi: '1–2 लोगों के लिए' },
  },
  {
    id: 'dum-biryani-handi',
    name: { en: 'Hyderabadi Dum Biryani', hi: 'हैदराबादी दम बिरयानी' },
    description: {
      en: 'Fragrant saffron basmati layered with caramelized onions, mint, and whole spices, served with raita.',
      hi: 'केसर, पुदीना और साबुत मसालों में दम की हुई बासमती बिरयानी, रायते के साथ।',
    },
    category: 'Main Course',
    price: 290,
    isVeg: false,
    isBestseller: true,
    image: IMAGES.dumBiryani,
    servingNote: { en: 'With raita', hi: 'रायते के साथ' },
  },
  {
    id: 'dal-makhani',
    name: { en: 'Homestyle Dal Makhani', hi: 'घर जैसी दाल मखनी' },
    description: {
      en: 'Whole black lentils cooked overnight with butter, ginger, and mild heirloom spices.',
      hi: 'धीमी आंच पर रात भर पकी काली दाल, मक्खन और अदरक के तड़के के साथ।',
    },
    category: 'Main Course',
    price: 230,
    isVeg: true,
    isBestseller: true,
    image: IMAGES.hero,
    servingNote: { en: '500 ml box', hi: '500 ml बॉक्स' },
  },
  {
    id: 'veg-tiffin-thali',
    name: { en: 'Everyday Home Tiffin Combo', hi: 'रोज़ाना होम टिफ़िन कॉम्बो' },
    description: {
      en: 'Seasonal sabzi, yellow dal tadka, 4 ghee phulkas, jeera rice, and fresh pickle packed spill-proof.',
      hi: 'मौसमी सब्ज़ी, दाल तड़का, 4 घी फुल्के, जीरा राइस और अचार।',
    },
    category: 'Combos',
    price: 180,
    isVeg: true,
    isBestseller: true,
    servingNote: { en: 'Full meal', hi: 'पूरा मील' },
  },
  {
    id: 'family-feast-combo',
    name: { en: 'Family Feast Combo [Edit Items]', hi: 'फ़ैमिली फ़ीस्ट कॉम्बो [बदलें]' },
    description: {
      en: '1 starter, 2 main course curries, 4 assorted breads, jeera rice, and sweet dish for sharing.',
      hi: '1 स्टार्टर, 2 मेन कोर्स, 4 रोटी/नान, जीरा राइस और मीठा।',
    },
    category: 'Combos',
    price: 690,
    isVeg: true,
    servingNote: { en: 'Serves 3–4', hi: '3–4 लोगों के लिए' },
  },
  {
    id: 'gulab-jamun',
    name: { en: 'Warm Saffron Gulab Jamun', hi: 'गरमा-गरम केसर गुलाब जामुन' },
    description: {
      en: 'Soft khoya dumplings steeped in cardamom-saffron syrup, topped with slivered pistachios.',
      hi: 'इलायची और केसर की चाशनी में डूबे नरम खोया गुलाब जामुन।',
    },
    category: 'Desserts',
    price: 110,
    isVeg: true,
    isBestseller: true,
    image: IMAGES.gulabJamun,
    servingNote: { en: '3 pcs', hi: '3 पीस' },
  },
  {
    id: 'phirni-matka',
    name: { en: 'Chilled Kesariya Phirni', hi: 'ठंडी केसरिया फिरनी' },
    description: {
      en: 'Slow-reduced milk and ground basmati pudding set with saffron strands and rose water.',
      hi: 'केसर और गुलाब जल के स्वाद वाली गाढ़ी पारंपरिक फिरनी।',
    },
    category: 'Desserts',
    price: 120,
    isVeg: true,
  },
  {
    id: 'masala-chaas',
    name: { en: 'Spiced Masala Chaas', hi: 'तड़का मसाला छाछ' },
    description: {
      en: 'Cooling churned buttermilk seasoned with roasted cumin, black salt, mint, and ginger.',
      hi: 'भुना जीरा, पुदीना और काले नमक के साथ ठंडी छाछ।',
    },
    category: 'Drinks',
    price: 60,
    isVeg: true,
    servingNote: { en: '300 ml', hi: '300 ml' },
  },
  {
    id: 'kesar-badam-lassi',
    name: { en: 'Kesar Badam Lassi', hi: 'केसर बादाम लस्सी' },
    description: {
      en: 'Thick hand-whisked yogurt lassi lightly sweetened with saffron and crushed almonds.',
      hi: 'गाढ़ी दही की लस्सी, केसर और बादाम के साथ।',
    },
    category: 'Drinks',
    price: 90,
    isVeg: true,
    servingNote: { en: '300 ml', hi: '300 ml' },
  },
];

export interface OfferItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  highlight: LocalizedText;
  codePlaceholder: string;
  whatsappText: string;
}

export const OFFERS: OfferItem[] = [
  {
    id: 'first-order',
    title: {
      en: 'First Direct Order Discount',
      hi: 'पहले डायरेक्ट ऑर्डर पर छूट',
    },
    description: {
      en: 'Save on your first meal when you order directly through WhatsApp. Replace [XX%] and minimum order amount with your live offer.',
      hi: 'WhatsApp पर सीधे ऑर्डर करने पर विशेष छूट। अपने लाइव ऑफ़र के अनुसार [XX%] और न्यूनतम राशि बदलें।',
    },
    highlight: { en: '[Flat XX% Off]', hi: '[XX% की छूट]' },
    codePlaceholder: '[PROMO CODE]',
    whatsappText: 'Hi! I would like to know about your first direct order offer.',
  },
  {
    id: 'weekly-tiffin',
    title: {
      en: 'Weekly & Monthly Tiffin Plan',
      hi: 'साप्ताहिक और मासिक टिफ़िन प्लान',
    },
    description: {
      en: 'Fresh everyday lunch or dinner boxes delivered to homes and offices in [Your Area, City]. Ask for today’s menu and trial meal.',
      hi: 'घर और ऑफिस के लिए ताज़ा लंच/डिनर टिफ़िन। आज का मेन्यू और ट्रायल मील जानने के लिए मैसेज करें।',
    },
    highlight: { en: '[Custom Plan Price]', hi: '[प्लान प्राइस जोड़ें]' },
    codePlaceholder: '[TRIAL AVAILABLE]',
    whatsappText: 'Hi! Please share details and pricing for your weekly/monthly tiffin plan.',
  },
];

export interface ReviewSlot {
  id: string;
  quotePlaceholder: LocalizedText;
  authorPlaceholder: string;
  areaPlaceholder: string;
  platformPlaceholder: string;
}

/**
 * Intentionally contains NO fabricated reviews or ratings.
 * Replace these slots with verified customer feedback when collected.
 */
export const REVIEW_SLOTS: ReviewSlot[] = [
  {
    id: 'review-1',
    quotePlaceholder: {
      en: '[Paste your first verified customer review here — e.g. what dish they ordered and how it tasted.]',
      hi: '[यहाँ अपने पहले असली ग्राहक का रिव्यू जोड़ें — उन्होंने कौन-सी डिश ऑर्डर की और उन्हें कैसी लगी।]',
    },
    authorPlaceholder: '[Customer Name]',
    areaPlaceholder: '[Area]',
    platformPlaceholder: '[WhatsApp / Google / Swiggy]',
  },
  {
    id: 'review-2',
    quotePlaceholder: {
      en: '[Add verified feedback about packaging hygiene, delivery warmth, or tiffin freshness.]',
      hi: '[पैकेजिंग की साफ़-सफ़ाई, गर्माहट या टिफ़िन की ताज़गी पर ग्राहक की असली राय जोड़ें।]',
    },
    authorPlaceholder: '[Customer Name]',
    areaPlaceholder: '[Area]',
    platformPlaceholder: '[WhatsApp / Google / Zomato]',
  },
  {
    id: 'review-3',
    quotePlaceholder: {
      en: '[Reserve this slot for repeat customer reviews or office lunch group feedback.]',
      hi: '[यह जगह नियमित ग्राहकों या ऑफिस लंच ऑर्डर के असली रिव्यू के लिए है।]',
    },
    authorPlaceholder: '[Customer Name]',
    areaPlaceholder: '[Area]',
    platformPlaceholder: '[Google Review]',
  },
];

export const UI_COPY = {
  nav: {
    home: { en: 'Home', hi: 'होम' },
    menu: { en: 'Menu', hi: 'मेन्यू' },
    bestsellers: { en: 'Bestsellers', hi: 'पसंदीदा' },
    offers: { en: 'Offers', hi: 'ऑफ़र्स' },
    orders: { en: 'Orders', hi: 'ऑर्डर्स' },
    about: { en: 'About', hi: 'हमारे बारे में' },
    reviews: { en: 'Reviews', hi: 'रिव्यू' },
    contact: { en: 'Contact', hi: 'संपर्क' },
    orderNow: { en: 'Order Now', hi: 'ऑर्डर करें' },
  },
  hero: {
    supporting: {
      en: 'Freshly cooked to order, packed with home-style care, and delivered across',
      hi: 'ऑर्डर पर ताज़ा बनाया हुआ, साफ़ पैकिंग के साथ डिलीवरी:',
    },
    orderWhatsapp: { en: 'Order on WhatsApp', hi: 'WhatsApp पर ऑर्डर करें' },
    viewMenu: { en: 'View Menu', hi: 'मेन्यू देखें' },
    metaCuisine: { en: 'Cuisine', hi: 'व्यंजन' },
    metaHours: { en: 'Hours', hi: 'समय' },
    metaArea: { en: 'Delivery Area', hi: 'डिलीवरी क्षेत्र' },
  },
  bestsellers: {
    title: { en: 'Kitchen Bestsellers', hi: 'सबसे पसंदीदा डिशेज़' },
    subtitle: {
      en: 'Most-loved dishes to try on your first order. Replace these picks with your own top sellers.',
      hi: 'हमारे किचन की ख़ास पेशकश। लॉन्च से पहले इन्हें अपनी टॉप डिशेज़ से बदलें।',
    },
    seeAll: { en: 'Browse full menu', hi: 'पूरा मेन्यू देखें' },
  },
  menu: {
    title: { en: 'Our Menu', hi: 'हमारा मेन्यू' },
    subtitle: {
      en: 'Fresh ingredients, balanced spices, zero shortcuts.',
      hi: 'ताज़ी सामग्री, संतुलित मसाले और घर जैसा स्वाद।',
    },
    placeholderNotice: {
      en: 'Sample menu & placeholder prices shown so you can test the WhatsApp cart. Update dishes and exact rates before publishing.',
      hi: 'कार्ट टेस्ट करने के लिए सैंपल मेन्यू और अनुमानित कीमतें दी गई हैं। लाइव करने से पहले अपनी असली डिशेज़ और रेट अपडेट करें।',
    },
    filterAll: { en: 'All', hi: 'सभी' },
    filterVeg: { en: 'Veg', hi: 'वेज' },
    filterNonVeg: { en: 'Non-Veg', hi: 'नॉन-वेज' },
    add: { en: 'Add', hi: 'जोड़ें' },
    empty: {
      en: 'No dishes match this filter. Try switching category or dietary filter.',
      hi: 'इस फ़िल्टर में कोई डिश नहीं मिली। दूसरी कैटेगरी चुनें।',
    },
    alsoOrderOn: {
      en: 'Also available on delivery apps',
      hi: 'इन ऐप्स पर भी ऑर्डर करें',
    },
  },
  howToOrder: {
    title: { en: 'How to Order', hi: 'ऑर्डर कैसे करें' },
    subtitle: {
      en: 'Three simple steps from cravings to your doorstep.',
      hi: 'सिर्फ़ 3 आसान स्टेप्स में गरमा-गरम खाना मंगवाएँ।',
    },
    steps: [
      {
        num: '01',
        title: { en: 'Pick your dishes', hi: 'डिशेज़ चुनें' },
        desc: {
          en: 'Browse categories, filter Veg or Non-Veg, and add meals to your cart.',
          hi: 'वेज या नॉन-वेज फ़िल्टर करें और अपनी पसंदीदा डिश कार्ट में जोड़ें।',
        },
      },
      {
        num: '02',
        title: { en: 'Add delivery details', hi: 'डिलीवरी जानकारी भरें' },
        desc: {
          en: 'Enter your name, area, and spice notes right inside the cart drawer.',
          hi: 'कार्ट में अपना नाम, पता और मसाले से जुड़ा नोट लिखें।',
        },
      },
      {
        num: '03',
        title: { en: 'Send on WhatsApp', hi: 'WhatsApp पर भेजें' },
        desc: {
          en: 'A clean order message is created automatically. Tap send to confirm your meal.',
          hi: 'आपका ऑर्डर मैसेज अपने-आप बन जाएगा। भेजकर तुरंत कन्फ़र्म करें।',
        },
      },
    ],
  },
  offers: {
    title: { en: 'Offers & Combos', hi: 'ऑफ़र्स और कॉम्बो डील्स' },
    subtitle: {
      en: 'Clear placeholder slots for your active discounts, combo deals, and tiffin subscriptions.',
      hi: 'डिस्काउंट, कॉम्बो ऑफ़र और टिफ़िन प्लान जोड़ने के लिए तैयार सेक्शन।',
    },
    askWhatsapp: { en: 'Ask on WhatsApp', hi: 'WhatsApp पर पूछें' },
  },
  about: {
    title: { en: 'Our Story & Kitchen Hygiene', hi: 'हमारी कहानी और साफ़-सफ़ाई' },
    story: {
      en: '[Share your cloud kitchen story here — who cooks the meals, what inspired your recipes, and why your customers love ordering fresh homestyle food from you.]',
      hi: '[यहाँ अपने क्लाउड किचन की कहानी लिखें — खाना कौन बनाता है, रेसिपी की प्रेरणा क्या है, और आपके खाने की ख़ासियत क्या है।]',
    },
    pillars: [
      {
        title: { en: 'Home-style hygiene', hi: 'घर जैसी साफ़-सफ़ाई' },
        desc: {
          en: 'Sanitized prep counters, covered cooking vessels, and clean food handling every day.',
          hi: 'साफ़ किचन, ढके हुए बर्तन और हर ऑर्डर में स्वच्छता का पूरा ध्यान।',
        },
      },
      {
        title: { en: 'Fresh daily ingredients', hi: 'रोज़ाना ताज़ी सामग्री' },
        desc: {
          en: 'Vegetables, dairy, and whole spices sourced fresh with no pre-frozen gravy bases.',
          hi: 'ताज़ी सब्ज़ियाँ और साबुत मसाले, बिना किसी पुराने या फ़्रोज़न बेस के।',
        },
      },
      {
        title: { en: 'Spill-proof sealed packs', hi: 'लीक-प्रूफ सील्ड पैकिंग' },
        desc: {
          en: 'Food-grade containers packed neatly so curries arrive warm and intact.',
          hi: 'फ़ूड-ग्रेड कंटेनर में सुरक्षित पैकिंग ताकि खाना गर्म और साफ़ पहुँचे।',
        },
      },
    ],
  },
  reviews: {
    title: { en: 'Customer Reviews', hi: 'ग्राहकों की राय' },
    subtitle: {
      en: 'No fake ratings or made-up numbers. Add genuine feedback from your real customers here.',
      hi: 'कोई नकली रिव्यू या झूठे नंबर नहीं। यहाँ केवल असली ग्राहकों के अनुभव जोड़ें।',
    },
    shareCta: {
      en: 'Share your review on WhatsApp',
      hi: 'WhatsApp पर अपना रिव्यू भेजें',
    },
  },
  contact: {
    title: { en: 'Contact & Delivery Info', hi: 'संपर्क और डिलीवरी जानकारी' },
    subtitle: {
      en: 'Reach us directly for bulk orders, party trays, daily tiffins, or custom spice requests.',
      hi: 'बल्क ऑर्डर, पार्टी पैक, टिफ़िन या किसी भी सवाल के लिए सीधे संपर्क करें।',
    },
    phone: { en: 'Phone / WhatsApp', hi: 'फ़ोन / WhatsApp' },
    email: { en: 'Email', hi: 'ईमेल' },
    area: { en: 'Delivery Area', hi: 'डिलीवरी क्षेत्र' },
    timing: { en: 'Opening Hours', hi: 'खुलने का समय' },
    openMaps: { en: 'Open in Google Maps', hi: 'Google Maps में खोलें' },
    mapPlaceholderLabel: {
      en: 'Map location placeholder',
      hi: 'मैप लोकेशन प्लेसहोल्डर',
    },
    mapHelp: {
      en: 'Add your Google Maps share link in kitchen config to link customers directly to your pickup point.',
      hi: 'किचन कॉन्फ़िग में अपना Google Maps लिंक जोड़ते ही यह बटन सीधे आपकी लोकेशन खोलेगा।',
    },
  },
  cart: {
    title: { en: 'Your Order', hi: 'आपका ऑर्डर' },
    emptyTitle: { en: 'Your cart is empty', hi: 'आपका कार्ट खाली है' },
    emptyDesc: {
      en: 'Add dishes from the menu to generate your WhatsApp order message.',
      hi: 'WhatsApp ऑर्डर मैसेज बनाने के लिए मेन्यू से डिश जोड़ें।',
    },
    browseMenu: { en: 'Browse Menu', hi: 'मेन्यू देखें' },
    subtotal: { en: 'Estimated Subtotal', hi: 'अनुमानित कुल राशि' },
    placeholderRateNote: {
      en: 'Placeholder rates shown — final bill confirmed on WhatsApp.',
      hi: 'यह अनुमानित राशि है — अंतिम बिल WhatsApp पर कन्फ़र्म होगा।',
    },
    customerName: { en: 'Your Name', hi: 'आपका नाम' },
    deliveryAddress: { en: 'Area / Full Address', hi: 'एरिया / पूरा पता' },
    notes: { en: 'Spice level or note (optional)', hi: 'तीखापन या खास निर्देश (वैकल्पिक)' },
    paymentLabel: { en: 'Preferred Payment', hi: 'भुगतान का माध्यम' },
    paymentCod: { en: 'Cash on Delivery', hi: 'कैश ऑन डिलीवरी' },
    paymentUpi: { en: 'UPI on Delivery', hi: 'UPI पेमेंट' },
    previewLabel: { en: 'WhatsApp message preview', hi: 'WhatsApp मैसेज प्रीव्यू' },
    sendBtn: { en: 'Send Order on WhatsApp', hi: 'WhatsApp पर ऑर्डर भेजें' },
    copyBtn: { en: 'Copy Message', hi: 'मैसेज कॉपी करें' },
    clearBtn: { en: 'Clear cart', hi: 'कार्ट खाली करें' },
  },
  footer: {
    privacy: { en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
    refund: { en: 'Refund Policy', hi: 'रिफंड नीति' },
    followUs: { en: 'Follow us', hi: 'हमें फ़ॉलो करें' },
    fssaiLabel: { en: 'FSSAI Lic. No.', hi: 'FSSAI लाइसेंस नं.' },
  },
};

export function formatRupee(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string | null {
  const cleaned = phoneDigits.replace(/\D/g, '');
  if (cleaned.length < 10) return null;
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
