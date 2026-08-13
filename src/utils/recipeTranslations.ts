import { Recipe, SupportedLanguage } from '../types';

export type { SupportedLanguage };

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeName: 'English' },
  { code: 'te', label: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिंदी' },
  { code: 'ta', label: 'Tamil', nativeName: 'தமிழ்' },
];

export const UI_TRANSLATIONS: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    language: 'Language',
    stepByStepGuide: 'Step-by-Step Cooking Guide',
    ingredientsNeeded: 'Ingredients Needed',
    closeRecipe: 'Close Recipe',
    serves: 'Serves',
    mins: 'mins',
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    curry: 'Curry',
    vegetarian: 'Vegetarian',
    nonVegetarian: 'Non-Vegetarian',
    cookingTips: 'Chef Tips',
  },
  te: {
    language: 'భాష',
    stepByStepGuide: 'వంట చేసే విధానం',
    ingredientsNeeded: 'కావలసిన పదార్థాలు',
    closeRecipe: 'రెసిపీ మూసివేయి',
    serves: 'మందికి',
    mins: 'నిమిషాలు',
    easy: 'సులభం',
    medium: 'మధ్యస్థం',
    hard: 'కష్టం',
    curry: 'కూర',
    vegetarian: 'శాకాహారం',
    nonVegetarian: 'మాంసాహారం',
    cookingTips: 'చిట్కాలు',
  },
  hi: {
    language: 'भाषा',
    stepByStepGuide: 'बनाने की विधि',
    ingredientsNeeded: 'आवश्यक सामग्री',
    closeRecipe: 'रेसिपी बंद करें',
    serves: 'लोगों के लिए',
    mins: 'मिनट',
    easy: 'आसान',
    medium: 'मध्यम',
    hard: 'कठिन',
    curry: 'करी / सब्जी',
    vegetarian: 'शाकाहारी',
    nonVegetarian: 'मांसाहारी',
    cookingTips: 'रसोई सुझाव',
  },
  ta: {
    language: 'மொழி',
    stepByStepGuide: 'செய்முறை',
    ingredientsNeeded: 'தேவையான பொருட்கள்',
    closeRecipe: 'மூடு',
    serves: 'நபர்களுக்கு',
    mins: 'நிமிடங்கள்',
    easy: 'எளிதானது',
    medium: 'நடுத்தரம்',
    hard: 'கடினம்',
    curry: 'கறி / குழம்பு',
    vegetarian: 'சைவம்',
    nonVegetarian: 'அசைவம்',
    cookingTips: 'சமையல் குறிப்புகள்',
  },
};

// Dictionary for ingredient name translation while keeping quantities intact
const INGREDIENT_NAME_MAP: Record<string, Record<SupportedLanguage, string>> = {
  'Potato': { en: 'Potato', te: 'బంగాళాదుంప', hi: 'आलू', ta: 'உருளைக்கிழங்கு' },
  'Tomato': { en: 'Tomato', te: 'టమోటా', hi: 'टमाटर', ta: 'தக்காளி' },
  'Onion': { en: 'Onion', te: 'ఉల్లిపాయ', hi: 'प्याज', ta: 'வெங்காயம்' },
  'Green Chilli': { en: 'Green Chilli', te: 'పచ్చిమిర్చి', hi: 'हरी मिर्च', ta: 'பச்சை மிளகாய்' },
  'Rice': { en: 'Rice', te: 'బియ్యం', hi: 'चावल', ta: 'அரிசி' },
  'Urad Dal': { en: 'Urad Dal', te: 'మినపప్పు', hi: 'उड़द दाल', ta: 'உளுத்தம் பருப்பு' },
  'Toor Dal': { en: 'Toor Dal', te: 'కందిపప్పు', hi: 'तूर दाल', ta: 'துவரம் பருப்பு' },
  'Moong Dal': { en: 'Moong Dal', te: 'పెసరపప్పు', hi: 'मूंग दाल', ta: 'பாசிப்பరుప్పు' },
  'Chana Dal': { en: 'Chana Dal', te: 'శనగపప్పు', hi: 'चना दाल', ta: 'கடலைப் பருப்பு' },
  'Garlic': { en: 'Garlic', te: 'వెల్లుల్లి', hi: 'लहसुन', ta: 'பூண்டு' },
  'Ginger': { en: 'Ginger', te: 'అల్లం', hi: 'अदरक', ta: 'இஞ்சி' },
  'Mustard Seeds': { en: 'Mustard Seeds', te: 'ఆవాలు', hi: 'राई / सरसों', ta: 'கடுகு' },
  'Cumin Seeds': { en: 'Cumin Seeds', te: 'జీలకర్ర', hi: 'जीरा', ta: 'சீரகம்' },
  'Turmeric Powder': { en: 'Turmeric Powder', te: 'పసుపు పొడి', hi: 'हल्दी पाउडर', ta: 'மஞ்சள் தூள்' },
  'Red Chilli Powder': { en: 'Red Chilli Powder', te: 'కారం పొడి', hi: 'लाल मिर्च पाउडर', ta: 'மிளகாய் தூள்' },
  'Salt': { en: 'Salt', te: 'ఉప్పు', hi: 'नमक', ta: 'உப்பு' },
  'Ghee': { en: 'Ghee', te: 'నెయ్యి', hi: 'घी', ta: 'நெய்' },
  'Cooking Oil': { en: 'Cooking Oil', te: 'నూనె', hi: 'तेल', ta: 'எண்ணெய்' },
  'Curry Leaves': { en: 'Curry Leaves', te: 'కరివేపాకు', hi: 'कढ़ी पत्ता', ta: 'கறிவேப்பிலை' },
  'Coriander Leaves': { en: 'Coriander Leaves', te: 'కొత్తిమీర', hi: 'हरा धनिया', ta: 'கொத்தமல்லி தழை' },
  'Paneer': { en: 'Paneer', te: 'పనీర్', hi: 'पनीर', ta: 'பனீர்' },
  'Chicken': { en: 'Chicken', te: 'కోడి మాంసం (చికెన్)', hi: 'चिकन', ta: 'கோழி இறைச்சி' },
  'Mutton': { en: 'Mutton', te: 'మటన్', hi: 'मटन', ta: 'ஆட்டு இறைச்சி' },
  'Egg': { en: 'Egg', te: 'గుడ్డు', hi: 'अंडा', ta: 'முட்டை' },
  'Fish': { en: 'Fish', te: 'చేప', hi: 'मछली', ta: 'மீன்' },
  'Tamarind': { en: 'Tamarind', te: 'చింతపండు', hi: 'इमली', ta: 'புளி' },
  'Coconut': { en: 'Coconut', te: 'కొబ్బరి', hi: 'नारियल', ta: 'தேங்காய்' },
  'Lemon': { en: 'Lemon', te: 'నిమ్మకాయ', hi: 'नींबू', ta: 'எலுமிச்சை' },
  'Black Pepper': { en: 'Black Pepper', te: 'మిరియాలు', hi: 'काली मिर्च', ta: 'மிளகு' },
  'Garam Masala': { en: 'Garam Masala', te: 'గరం మసాలా', hi: 'गरम मसाला', ta: 'கரம் மசాలా' },
  'Wheat Flour': { en: 'Wheat Flour', te: 'గోధుమ పిండి', hi: 'गेहूं का आटा', ta: 'கோதுமை மாவு' },
  'Butter': { en: 'Butter', te: 'వెన్న', hi: 'मक्खन', ta: 'வெண்ணெய்' },
  'Capsicum': { en: 'Capsicum', te: 'క్యాప్సికం', hi: 'शिमला मिर्च', ta: 'குடைமிளகாய்' },
  'Carrot': { en: 'Carrot', te: 'క్యారెట్', hi: 'गाजर', ta: 'கேரட்' },
  'Sambar Powder': { en: 'Sambar Powder', te: 'సాంబార్ పొడి', hi: 'सांभर मसाला', ta: 'சாம்பார் பொடி' },
  'Rasam Powder': { en: 'Rasam Powder', te: 'రసం పొడి', hi: 'रसम पाउडर', ta: 'ரசம் பொடி' },
  'Drumstick': { en: 'Drumstick', te: 'మునక్కాయ', hi: 'सहजन (ड्रमस्टिक)', ta: 'முருங்கைக்காய்' },
};

// Recipe title translations
const RECIPE_NAME_MAP: Record<string, Record<SupportedLanguage, string>> = {
  'Masala Dosa': { en: 'Masala Dosa', te: 'మసాలా దోశ', hi: 'मसाला डोसा', ta: 'மசாலா தோசை' },
  'Idli Sambar': { en: 'Idli Sambar', te: 'ఇడ్లీ సాంబార్', hi: 'इडली सांभर', ta: 'இட்லி சாம்பார்' },
  'Medu Vada': { en: 'Medu Vada', te: 'మెదు వడ', hi: 'मेदु वड़ा', ta: 'மெது வடை' },
  'Hyderabadi Chicken Biryani': { en: 'Hyderabadi Chicken Biryani', te: 'హైదరాబాదీ చికెన్ బిర్యానీ', hi: 'हैदराबादी चिकन बिरयानी', ta: 'ஹைதராபாத் சிக்கன் பிரியாணி' },
  'Paneer Butter Masala': { en: 'Paneer Butter Masala', te: 'పనీర్ బటర్ మసాలా', hi: 'पनीर बटर मसाला', ta: 'பனீர் பட்டர் மசாலா' },
  'Chana Masala': { en: 'Chana Masala', te: 'ఛోలే మసాలా', hi: 'चना मसाला', ta: 'சென்னா மசாலா' },
  'Aloo Gobi': { en: 'Aloo Gobi', te: 'ఆలూ గోబీ', hi: 'आलू गोभी', ta: 'ஆலு கோபி' },
  'Dal Tadka': { en: 'Dal Tadka', te: 'దాల్ తడ్కా', hi: 'दाल तड़का', ta: 'பருப்பு தாளிப்பு' },
  'Butter Chicken': { en: 'Butter Chicken', te: 'బటర్ చికెన్', hi: 'बटर चिकन', ta: 'பட்டர் சிக்கன்' },
  'Sambar': { en: 'Sambar', te: 'సాంబార్', hi: 'सांभर', ta: 'சாம்பார்' },
  'Rasam': { en: 'Rasam', te: 'రసం', hi: 'रसम', ta: 'ரசம்' },
  'Tomato Rasam': { en: 'Tomato Rasam', te: 'టమోటో రసం', hi: 'टमाटर रसम', ta: 'தக்காளி ரசம்' },
  'Lemon Rice': { en: 'Lemon Rice', te: 'నిమ్మకాయ అన్నం (చిత్రాన్నం)', hi: 'लेमन राइस', ta: 'எலுமிச்சை சாதம்' },
  'Chicken Curry': { en: 'Chicken Curry', te: 'కోడికూర', hi: 'चिकन करी', ta: 'சிக்கன் குழம்பு' },
  'Egg Curry': { en: 'Egg Curry', te: 'గుడ్డు కూర', hi: 'अंडा करी', ta: 'முட்டை குழம்பு' },
  'Palak Paneer': { en: 'Palak Paneer', te: 'పాలక్ పనీర్', hi: 'पालक पनीर', ta: 'பாலக் பனீர்' },
  'Rajma Masala': { en: 'Rajma Masala', te: 'రాజ్మా మసాలా', hi: 'राजमा मसाला', ta: 'ராஜ்மா மசாலா' },
  'Upma': { en: 'Upma', te: 'ఉప్మా', hi: 'उपमा', ta: 'உப்மா' },
  'Poori Masala': { en: 'Poori Masala', te: 'పూరీ మసాలా', hi: 'पूरी मसाला', ta: 'பூரி மசாலா' },
  'Vegetable Biryani': { en: 'Vegetable Biryani', te: 'వెజ్ బిర్యానీ', hi: 'वेजीटेबल बिरयानी', ta: 'வெஜ் பிரியாணி' },
  'Fish Curry': { en: 'Fish Curry', te: 'చేపల పులుసు', hi: 'फिश करी', ta: 'மீன் குழம்பு' },
  'Pesarattu': { en: 'Pesarattu', te: 'పెసరట్టు', hi: 'पेसरट्टू', ta: 'பெசரட்டு' },
  'Pongal': { en: 'Pongal', te: 'పొంగల్', hi: 'पोंगल', ta: 'பொங்கல்' },
};

// Descriptions
const RECIPE_DESC_MAP: Record<string, Record<SupportedLanguage, string>> = {
  'Masala Dosa': {
    en: 'Crispy fermented rice and urad dal crepe stuffed with aromatic spiced potato mash.',
    te: 'రుచికరమైన బంగాళాదుంప మసాలా నింపిన క్రిస్పీ రైస్ మరియు మినపప్పు దోశ.',
    hi: 'मसालेदार आलू के मिश्रण से भरी हुई कुरकुरी डोसा।',
    ta: 'மசாலா உருளைக்கிழங்கு மசியல் நிரப்பப்பட்ட மெல்லிய மொறுமொறுப்பான தோசை.',
  },
  'Rasam': {
    en: 'Tangy, spiced South Indian soup made with tomatoes, tamarind, and aromatic spices.',
    te: 'టమోటో, చింతపండు మరియు రసం పొడితో తయారు చేసిన సువాసనగల దక్షిణ భారతీయ రసం.',
    hi: 'टमाटर, इमली और मसालों से बना तीखा और स्वादिष्ट दक्षिण भारतीय सूप।',
    ta: 'தக்காளி, புளி மற்றும் நறுமண மசாலாப் பொருட்களால் செய்யப்பட்ட சுவையான தென்னிந்திய ரசம்.',
  },
  'Idli Sambar': {
    en: 'Soft steamed rice cakes served with hot, fragrant lentil and vegetable stew.',
    te: 'వేడి వేడి సువాసనగల కందిపప్పు సాంబార్‌తో వడ్డించే మెత్తని ఇడ్లీలు.',
    hi: 'गरमा-गरम सांभर के साथ परोसी जाने वाली मुलायम इडली।',
    ta: 'சூடான சுவையான சாம்பாருடன் பரிமாறப்படும் மென்மையான இட்லி.',
  },
  'Paneer Butter Masala': {
    en: 'Rich, creamy tomato gravy with soft cottage cheese cubes and butter.',
    te: 'వెన్న మరియు టమోటా గ్రేవీలో తయారుచేసిన రుచికరమైన పనీర్ కూర.',
    hi: 'मक्खन और टमाटर की समृद्ध ग्रेवी में बने मुलायम पनीर के टुकड़े।',
    ta: 'வெண்ணெய் மற்றும் தக்காளி குழம்பில் சமைக்கப்பட்ட பனீர் துண்டுகள்.',
  },
  'Chicken Curry': {
    en: 'Tender chicken pieces simmered in a spiced onion-tomato gravy.',
    te: 'ఉల్లిపాయ మరియు టమోటా గ్రేవీలో ఉడికించిన రుచికరమైన కోడి మాంసం కూర.',
    hi: 'प्याज और टमाटर के मसालेदार शोरबे में पकाया गया चिकन।',
    ta: 'வெங்காயம் தக்காளி மசாலாவில் சமைக்கப்பட்ட கோழி இறைச்சி குழம்பு.',
  },
};

// Dedicated Recipe Steps Translations
const RECIPE_STEPS_MAP: Record<string, Record<SupportedLanguage, string[]>> = {
  'Chicken Tikka Masala': {
    en: [
      'Marinate chicken cubes in spiced yogurt and skewer grill until charred.',
      'Prepare gravy with onions, tomatoes, ginger, garlic, and cream.',
      'Sauté diced capsicum and onions.',
      'Combine grilled chicken tikka and vegetables in gravy.',
      'Simmer for 10 minutes and garnish with coriander.'
    ],
    te: [
      'మసాలా పెరుగులో చికెన్ ముక్కలను మెరినేట్ చేసి, స్క్యూవర్లపై ఉంచి బాగా కాల్చండి.',
      'ఉల్లిపాయలు, టమోటాలు, అల్లం, వెల్లుల్లి మరియు క్రీమ్తో గ్రేవీని సిద్ధం చేయండి.',
      'తరిగిన క్యాప్సికమ్ మరియు ఉల్లిపాయలను వేయించండి.',
      'కాల్చిన చికెన్ టిక్కా మరియు కూరగాయలను గ్రేవీలో కలపండి.',
      '10 నిమిషాలు మెల్లగా ఉడికించి కొత్తిమీరతో అలంకరించండి.'
    ],
    hi: [
      'मसालेदार दही में चिकन के टुकड़ों को मैरीनेट करें और भुने।',
      'प्याज, टमाटर, अदरक, लहसुन और क्रीम के साथ ग्रेवी तैयार करें।',
      'कटे हुए शिमला मिर्च और प्याज को भूनें।',
      'ग्रिल्ड चिकन टिक्का और सब्जियों को ग्रेवी में मिलाएं।',
      '10 मिनट तक धीमी आंच पर पकाएं और धनिया से सजाएं।'
    ],
    ta: [
      'மசாலா தயிரில் கோழி துண்டுகளை ஊறவைத்து கிரில் செய்யவும்.',
      'வெங்காயம், தக்காளி, இஞ்சி, பூண்டு மற்றும் க்ரீம் சேர்த்து கிரேவி தயார் செய்யவும்.',
      'நறுக்கிய குடைமிளகாய் மற்றும் வெங்காயத்தை வதக்கவும்.',
      'கிரில் செய்த சிக்கன் டிக்கா மற்றும் காய்கறிகளை கிரேவியில் சேர்க்கவும்.',
      '10 நிமிடங்கள் மிதமான தீயில் சமைத்து கொத்தமல்லி தூவவும்.'
    ]
  },
  'Butter Chicken': {
    en: [
      'Marinate chicken in yogurt, lemon juice, and spices for 2 hours.',
      'Grill or pan-sear the marinated chicken pieces until cooked.',
      'Prepare rich tomato butter gravy with ginger, garlic, and cashew paste.',
      'Add grilled chicken pieces, butter, and fresh cream to the gravy.',
      'Simmer for 8 minutes and sprinkle crushed kasuri methi on top.'
    ],
    te: [
      'పెరుగు, నిమ్మరసం మరియు మసాలాలలో చికెన్‌ను 2 గంటలు నానబెట్టండి.',
      'నానబెట్టిన చికెన్ ముక్కలను వేయించి ఉడికించండి.',
      'టమోటా, వెన్న, అల్లం, వెల్లుల్లి మరియు జీడిపప్పు పేస్ట్‌తో చిక్కని గ్రేవీ సిద్ధం చేయండి.',
      'గ్రేవీలో వేయించిన చికెన్ ముక్కలు, వెన్న మరియు క్రీమ్ కలపండి.',
      '8 నిమిషాలు ఉడికించి పైన కసూరీ మేథీ చల్లండి.'
    ],
    hi: [
      'दही, नींबू का रस और मसालों में चिकन को 2 घंटे मैरीनेट करें।',
      'मैरीनेट किए हुए चिकन को ग्रिल या पैन में पकाएं।',
      'टमाटर, मक्खन, अदरक, लहसुन और काजू पेस्ट के साथ समृद्ध ग्रेवी बनाएं।',
      'ग्रेवी में ग्रिल्ड चिकन, मक्खन और ताज़ा क्रीम मिलाएँ।',
      '8 मिनट तक पकाएं और ऊपर से कस्तूरी मेथी छिड़कें।'
    ],
    ta: [
      'தயிர், எலுமிச்சை சாறு மற்றும் மசாலாவில் கோழியை 2 மணி நேரம் ஊறவைக்கவும்.',
      'ஊறவைத்த சிக்கன் துண்டுகளை பான் அல்லது கிரில்லில் சமைக்கவும்.',
      'தக்காளி, வெண்ணெய், இஞ்சி, பூண்டு மற்றும் முந்திரி பேஸ்ட் சேர்த்து கிரேவி செய்யவும்.',
      'கிரேவியில் சிக்கன், வெண்ணெய் மற்றும் பிரஷ் க்ரீம் சேர்க்கவும்.',
      '8 நிமிடங்கள் கொதிக்க வைத்து கசூரி மேத்தி தூவவும்.'
    ]
  },
  'Chicken Curry': {
    en: [
      'Clean chicken pieces and marinate with turmeric, red chilli powder, and salt.',
      'Sauté onions, green chillies, ginger, and garlic in oil until deep golden.',
      'Add chopped tomatoes and ground chicken masala spices; cook until oil separates.',
      'Add marinated chicken and cook on high heat for 5 minutes.',
      'Add 1 cup water, cover and cook for 15 minutes until chicken is tender.',
      'Garnish with fresh coriander leaves and serve hot.'
    ],
    te: [
      'చికెన్ ముక్కలను శుభ్రం చేసి పసుపు, కారం, ఉప్పుతో నానబెట్టండి.',
      'నూనెలో ఉల్లిపాయలు, పచ్చిమిర్చి, అల్లం, వెల్లుల్లిని బంగారు రంగు వచ్చేవరకు వేయించండి.',
      'టమోటాలు, చికెన్ మసాలా వేసి నూనె తేలే వరకు ఉడికించండి.',
      'నానబెట్టిన చికెన్ వేసి 5 నిమిషాలు అధిక మంటపై వేయించండి.',
      '1 కప్పు నీళ్లు పోసి, మూత పెట్టి 15 నిమిషాలు చికెన్ మెత్తబడే వరకు ఉడికించండి.',
      'కొత్తిమీరతో అలంకరించి వేడిగా వడ్డించండి.'
    ],
    hi: [
      'चिकन के टुकड़ों को साफ करें और हल्दी, लाल मिर्च पाउडर और नमक के साथ मैरीनेट करें।',
      'तेल में प्याज, हरी मिर्च, अदरक और लहसुन को सुनहरा होने तक भूनें।',
      'कटे हुए टमाटर और चिकन मसाला डालकर तेल अलग होने तक पकाएं।',
      'मैरीनेट किया हुआ चिकन डालें और 5 मिनट तेज़ आंच पर भूनें।',
      '1 कप पानी डालें, ढककर 15 मिनट तक चिकन नरम होने तक पकाएं।',
      'ताज़ी हरी धनिया से सजाकर गरमा-गरम परोसें।'
    ],
    ta: [
      'சிக்கன் துண்டுகளை கழுவி மஞ்சள் தூள், மிளகாய் தூள் மற்றும் உப்பு சேர்த்து ஊறவைக்கவும்.',
      'எண்ணெயில் வெங்காயம், பச்சை மிளகாய், இஞ்சி, பூண்டு வதக்கவும்.',
      'தக்காளி மற்றும் சிக்கன் மசாலா சேர்த்து எண்ணெய் பிரியும் வரை சமைக்கவும்.',
      'ஊறவைத்த சிக்கனை சேர்த்து 5 நிமிடங்கள் அதிக தீயில் வதக்கவும்.',
      '1 கப் தண்ணீர் ஊற்றி மூடி வைத்து 15 நிமிடங்கள் சமைக்கவும்.',
      'கொத்தமல்லி தூவி சூடாக பரிமாறவும்.'
    ]
  },
  'Paneer Butter Masala': {
    en: [
      'Sauté onions, tomatoes, cashews, ginger, and garlic in oil, then blend into a smooth puree.',
      'Heat butter in a pan, add bay leaf, and pour the blended tomato paste.',
      'Add red chilli powder, garam masala, and salt; simmer for 5 minutes.',
      'Add paneer cubes and fresh cream, stirring gently.',
      'Cook for 3 minutes, sprinkle kasuri methi, and serve hot with naan or rice.'
    ],
    te: [
      'ఉల్లిపాయలు, టమోటాలు, జీడిపప్పు, అల్లం, వెల్లుల్లి వేయించి మెత్తని ప్యూరీగా రుబ్బండి.',
      'పాన్లో వెన్న వేడి చేసి, బిర్యానీ ఆకు మరియు రుబ్బిన టమోటా పేస్ట్ వేయండి.',
      'కారం, గరం మసాలా, ఉప్పు వేసి 5 నిమిషాలు ఉడికించండి.',
      'పనీర్ ముక్కలు మరియు ఫ్రెష్ క్రీమ్ వేసి మెల్లగా కలపండి.',
      '3 నిమిషాలు ఉడికించి, కసూరీ మేథీ చల్లి నాన్ లేదా అన్నంతో వడ్డించండి.'
    ],
    hi: [
      'प्याज, टमाटर, काजू, अदरक और लहसुन को भूनकर चिकना पेस्ट बना लें।',
      'पैन में मक्खन गरम करें, तेजपत्ता और पिसा हुआ टमाटर पेस्ट डालें।',
      'लाल मिर्च पाउडर, गरम मसाला और नमक डालें; 5 मिनट तक पकाएं।',
      'पनीर के टुकड़े और ताज़ा क्रीम डालें और हल्के से मिलाएँ।',
      '3 मिनट पकाएँ, कस्तूरी मेथी छिड़कें और नान या चावल के साथ परोसें।'
    ],
    ta: [
      'வெங்காயம், தக்காளி, முந்திரி, இஞ்சி, பூண்டு வதக்கி அரைத்துக் கொள்ளவும்.',
      'கடாயில் வெண்ணெய் சூடாக்கி பிரியாணி இலை மற்றும் அரைத்த தக்காளி பேஸ்ட் சேர்க்கவும்.',
      'மிளகாய் தூள், கரம் மசாலா, உப்பு சேர்த்து 5 நிமிடங்கள் கொதிக்க விடவும்.',
      'பனீர் துண்டுகள் மற்றும் பிரஷ் க்ரீம் சேர்த்து மெதுவாக கலக்கவும்.',
      '3 நிமிடங்கள் சமைத்து கசூரி மேத்தி தூவி பரிமாறவும்.'
    ]
  },
  'Palak Paneer': {
    en: [
      'Blanch spinach leaves in boiling water for 2 minutes, shock in ice water, and blend into a puree.',
      'Sauté cumin seeds, minced garlic, onions, and green chillies in butter.',
      'Add spinach puree, turmeric, garam masala, and salt.',
      'Add paneer cubes and simmer on low heat for 5 minutes.',
      'Stir in 1 tbsp cream and serve warm with roti or paratha.'
    ],
    te: [
      'పాలకూరను వేడి నీటిలో 2 నిమిషాలు ఉడికించి, చల్లటి నీటిలో వేసి మెత్తగా రుబ్బండి.',
      'వెన్నలో జీలకర్ర, వెల్లుల్లి, ఉల్లిపాయలు, పచ్చిమిర్చి వేయించండి.',
      'పాలకూర పేస్ట్, పసుపు, గరం మసాలా మరియు ఉప్పు కలపండి.',
      'పనీర్ ముక్కలు వేసి సన్నని మంటపై 5 నిమిషాలు ఉడికించండి.',
      '1 చెంచా క్రీమ్ కలిపి వేడిగా రోటీ లేదా పరాటాతో వడ్డించండి.'
    ],
    hi: [
      'पालक को 2 मिनट उबालें, ठंडे पानी में डालें और पीसकर पेस्ट बना लें।',
      'मक्खन में जीरा, लहसुन, प्याज और हरी मिर्च भूनें।',
      'पालक पेस्ट, हल्दी, गरम मसाला और नमक मिलाएं।',
      'पनीर के टुकड़े डालें और धीमी आंच पर 5 मिनट पकाएं।',
      '1 चम्मच क्रीम मिलाएं और रोटी या पराठे के साथ गरमा-गरम परोसें।'
    ],
    ta: [
      'பாலக்கீரையை கொதிநீரில் 2 நிமிடங்கள் வேகவைத்து குளிர்ந்த நீரில் போட்டு அரைக்கவும்.',
      'வெண்ணெயில் சீரகம், பூண்டு, வெங்காயம், பச்சை மிளகாய் வதக்கவும்.',
      'பாலக் பேஸ்ட், மஞ்சள் தூள், கரம் மசாலா, உப்பு சேர்க்கவும்.',
      'பனீர் துண்டுகள் சேர்த்து மிதமான தீயில் 5 நிமிடங்கள் சமைக்கவும்.',
      '1 ஸ்பூன் க்ரீம் சேர்த்து சூடாக பரிமாறவும்.'
    ]
  },
  'Rasam': {
    en: [
      'Crush garlic, black pepper, and cumin seeds together.',
      'Mash tomatoes into diluted tamarind water with rasam powder and salt.',
      'Bring to a gentle boil until froth appears on top.',
      'Add the crushed spices and simmer gently.',
      'Garnish with coriander and serve hot.'
    ],
    te: [
      'వెల్లుల్లి, మిరియాల పొడి మరియు జీలకర్రను కలిపి మెత్తగా నూరండి.',
      'టమోటాలను చింతపండు నీటిలో మెత్తగా చేసి, రసం పొడి మరియు ఉప్పు కలపండి.',
      'పైభాగంలో నురుగు వచ్చే వరకు మెల్లగా మరిగించండి.',
      'నూరిన మసాలా మిశ్రమాన్ని వేసి మెల్లగా ఉడికించండి.',
      'కొత్తిమీరతో అలంకరించి వేడిగా వడ్డించండి.'
    ],
    hi: [
      'लहसुन, काली मिर्च और जीरा को एक साथ दरदरा पीस लें।',
      'टमाटर को इमली के पानी में मैश करें और रसम पाउडर व नमक डालें।',
      'ऊपर झाग आने तक धीमी आंच पर उबालें।',
      'पिसे हुए मसाले डालकर धीमी आंच पर पकाएं।',
      'धनिया से सजाकर गरमागरम परोसें।'
    ],
    ta: [
      'பூண்டு, மிளகு மற்றும் சீரகத்தை ஒன்றாக சேர்த்து கொரகொரப்பாக அரைக்கவும்.',
      'தக்காளியை புளித்தண்ணீரில் நன்கு மசித்து, ரசம் பொடி மற்றும் உப்பு சேர்க்கவும்.',
      'மேலே நுரை வரும் வரை மிதமான தீயில் கொதிக்க விடவும்.',
      'அரைத்த மசாலாவை சேர்த்து மெதுவாக சமைக்கவும்.',
      'கொத்தமல்லி தூவி சூடாக பரிமாறவும்.'
    ]
  },
  'Tomato Rasam': {
    en: [
      'Crush garlic, black pepper, and cumin seeds together.',
      'Mash tomatoes into diluted tamarind water with rasam powder and salt.',
      'Bring to a gentle boil until froth appears on top.',
      'Add the crushed spices and simmer gently.',
      'Garnish with coriander and serve hot.'
    ],
    te: [
      'వెల్లుల్లి, మిరియాల పొడి మరియు జీలకర్రను కలిపి మెత్తగా నూరండి.',
      'టమోటాలను చింతపండు నీటిలో మెత్తగా చేసి, రసం పొడి మరియు ఉప్పు కలపండి.',
      'పైభాగంలో నురుగు వచ్చే వరకు మెల్లగా మరిగించండి.',
      'నూరిన మసాలా మిశ్రమాన్ని వేసి మెల్లగా ఉడికించండి.',
      'కొత్తిమీరతో అలంకరించి వేడిగా వడ్డించండి.'
    ],
    hi: [
      'लहसुन, काली मिर्च और जीरा को एक साथ दरदरा पीस लें।',
      'टमाटर को इमली के पानी में मैश करें और रसम पाउडर व नमक डालें।',
      'ऊपर झाग आने तक धीमी आंच पर उबालें।',
      'पिसे हुए मसाले डालकर धीमी आंच पर पकाएं।',
      'धनिया से सजाकर गरमागरम परोसें।'
    ],
    ta: [
      'பூண்டு, மிளகு மற்றும் சீரகத்தை ஒன்றாக சேர்த்து கொரகொரப்பாக அரைக்கவும்.',
      'தக்காளியை புளித்தண்ணீரில் நன்கு மசித்து, ரசம் பொடி மற்றும் உப்பு சேர்க்கவும்.',
      'மேலே நுரை வரும் வரை மிதமான தீயில் கொதிக்க விடவும்.',
      'அரைத்த மசாலாவை சேர்த்து மெதுவாக சமைக்கவும்.',
      'கொத்தமல்லி தூவி சூடாக பரிமாறவும்.'
    ]
  },
  'Masala Dosa': {
    en: [
      'Soak rice and urad dal for 6 hours, blend into a smooth batter, and ferment overnight.',
      'Boil potatoes until soft, peel, and mash gently.',
      'Sauté mustard seeds, curry leaves, chopped onions, green chillies, and turmeric powder in oil.',
      'Add mashed potatoes and salt, mix well, and cook for 5 minutes to make the filling.',
      'Spread a ladle of dosa batter thinly on a hot tawa, drizzle ghee, and cook until crisp.',
      'Place a portion of potato mash in the center, fold, and serve hot with coconut chutney.'
    ],
    te: [
      'బియ్యం మరియు మినపప్పును 6 గంటలు నానబెట్టి, మెత్తగా రుబ్బుకుని రాత్రంతా పులియబెట్టండి.',
      'బంగాళాదుంపలను మెత్తగా ఉడికించి, పొట్టు తీసి మెత్తగా మాష్ చేయండి.',
      'నూనెలో ఆవాలు, కరివేపాకు, తరిగిన ఉల్లిపాయలు, పచ్చిమిర్చి మరియు పసుపు వేసి వేయించండి.',
      'మాష్ చేసిన బంగాళాదుంపలు మరియు ఉప్పు వేసి, బాగా కలిపి 5 నిమిషాలు ఉడికించండి.',
      'వేడి పెనంపై దోశ పిండిని పల్చగా పరచి, నెయ్యి వేసి క్రిస్పీగా అయ్యే వరకు కాల్చండి.',
      'మధ్యలో బంగాళాదుంప మసాలా ఉంచి, మడిచి కొబ్బరి చట్నీతో వేడిగా వడ్డించండి.'
    ],
    hi: [
      'चावल और उड़द दाल को 6 घंटे भिगोएँ, चिकना पीसें और रात भर खमीर उठने दें।',
      'आलू को नरम होने तक उबालें, छीलें और हल्का मैश करें।',
      'तेल में राई, कढ़ी पत्ता, बारीक कटा प्याज, हरी मिर्च और हल्दी पाउडर भूनें।',
      'मैश किए हुए आलू और नमक डालें, अच्छी तरह मिलाएँ और 5 मिनट पकाएँ।',
      'गर्म तवे पर डोसा बटर फैलाएं, थोड़ा घी डालें और कुरकुरा होने तक सेकें।',
      'बीच में आलू का मसाला रखें, मोड़ें और नारियल चटनी के साथ परोसें।'
    ],
    ta: [
      'அரிசி மற்றும் உளுந்தை 6 மணி நேரம் ஊறவைத்து, மென்மையாக அரைத்து இரவு முழுவதும் புளிக்க வைக்கவும்.',
      'உருளைக்கிழங்கை வேகவைத்து, தோலுரித்து லேசாக மசித்து கொள்ளவும்.',
      'எண்ணெயில் கடுகு, கறிவேப்பிலை, நறுக்கிய வெங்காயம், பச்சை மிளகாய் மற்றும் மஞ்சள் தூள் தாளிக்கவும்.',
      'மசித்த உருளைக்கிழங்கு மற்றும் உப்பு சேர்த்து 5 நிமிடங்கள் சமைக்கவும்.',
      'சூடான தோசைக் கல்லில் மாவை மெல்லியதாக பரப்பி, நெய் ஊற்றி மொறுமொறுப்பாக சுடவும்.',
      'நடுவில் உருளைக்கிழங்கு மசியல் வைத்து மடித்து தேங்காய் சட்னியுடன் பரிமாறவும்.'
    ]
  },
  'Sambar': {
    en: [
      'Pressure cook toor dal with turmeric and oil until soft.',
      'Cook chopped vegetables in tamarind water.',
      'Add sambar powder, red chilli powder, and salt to the boiling vegetables.',
      'Mix cooked mashed dal with the vegetable broth and simmer for 8 minutes.',
      'Temper with mustard seeds, red chillies, asafoetida, and curry leaves in ghee.'
    ],
    te: [
      'కందిపప్పును పసుపు, నూనెతో మెత్తగా ఉడికించండి.',
      'కూరగాయలను చింతపండు నీటిలో ఉడికించండి.',
      'సాంబార్ పొడి, కారం, ఉప్పు వేయండి.',
      'మెత్తగా చేసిన పప్పును కూరగాయల చారులో కలిపి 8 నిమిషాలు మరిగించండి.',
      'నెయ్యిలో ఆవాలు, ఎండుమిర్చి, ఇంగువ, కరివేపాకు తిరగమాత వేయండి.'
    ],
    hi: [
      'तूर दाल को हल्दी के साथ कुकर में पकाएं।',
      'इमली के पानी में सब्जियां पकाएं।',
      'सांभर मसाला, लाल मिर्च पाउडर और नमक मिलाएं।',
      'मथी हुई दाल को सब्जियों के साथ मिलाकर 8 मिनट उबालें।',
      'घी में राई, सूखी लाल मिर्च, हींग और कढ़ी पत्ते का तड़का लगाएं।'
    ],
    ta: [
      'துவரம் பருப்பை மஞ்சளுடன் வேகவைக்கவும்.',
      'புளித் தண்ணீரில் காய்கறிகளை வேகவைக்கவும்.',
      'சாம்பார் பொடி, மிளகாய் தூள், உப்பு சேர்க்கவும்.',
      'மசித்த பருப்பை சேர்த்து 8 நிமிடங்கள் கொதிக்க விடவும்.',
      'நெய்யில் கடுகு, காய்ந்த மிளகாய், பெருங்காயம், கறிவேப்பிலை தாளிக்கவும்.'
    ]
  },
  'Idli Sambar': {
    en: [
      'Pour fermented rice-urad dal batter into idli moulds and steam for 10-12 minutes.',
      'Pressure cook toor dal with tomatoes and turmeric until soft.',
      'Boil drumstick and carrot pieces in tamarind extract with sambar powder and salt.',
      'Combine cooked dal with the vegetable broth and simmer for 5 minutes.',
      'Temper with mustard seeds, red chillies, and curry leaves in ghee, then serve hot over idlis.'
    ],
    te: [
      'పులిసిన ఇడ్లీ పిండిని పాత్రలో పోసి 10-12 నిమిషాలు ఆవిరిపై ఉడికించండి.',
      'కందిపప్పును టమోటాలు, పసుపుతో మెత్తగా ఉడికించండి.',
      'మునక్కాయ, క్యారెట్ ముక్కలను చింతపండు రసం, సాంబార్ పొడి, ఉప్పుతో ఉడికించండి.',
      'ఉడికించిన పప్పును కూరగాయల చారులో కలిపి 5 నిమిషాలు మరిగించండి.',
      'నెయ్యిలో ఆవాలు, ఎండుమిర్చి, కరివేపాకు తిరగమాత వేసి ఇడ్లీలపై వేడిగా వడ్డించండి.'
    ],
    hi: [
      'इडली के सांचे में बैटर डालें और 10-12 मिनट भाप में पकाएं।',
      'तूर दाल को टमाटर और हल्दी के साथ कुकर में पकाएं।',
      'इमली के पानी में सहजन और गाजर को सांभर मसाले और नमक के साथ उबालें।',
      'पकी हुई दाल को सब्जियों के साथ मिलाएं और 5 मिनट पकाएं।',
      'घी में राई, सूखी लाल मिर्च और कढ़ी पत्ते का तड़का लगाएं और इडली पर परोसें।'
    ],
    ta: [
      'இட்லி தட்டில் மாவை ஊற்றி 10-12 நிமிடங்கள் ஆவியில் வேகவைக்கவும்.',
      'துவரம் பருப்பை தக்காளி, மஞ்சளுடன் மென்மையாக வேகவைக்கவும்.',
      'புளித் தண்ணீரில் முருங்கைக்காய், கேரட், சாம்பார் பொடி, உப்பு சேர்த்து கொதிக்க விடவும்.',
      'வேகவைத்த பருப்பை சேர்த்து 5 நிமிடங்கள் கொதிக்க வைக்கவும்.',
      'நெய்யில் கடுகு, காய்ந்த மிளகாய், கறிவேப்பிலை தாளித்து இட்லியுடன் பரிமாறவும்.'
    ]
  },
  'Medu Vada': {
    en: [
      'Soak urad dal for 3 hours and grind with minimal water into a thick, fluffy batter.',
      'Add crushed black pepper, chopped green chillies, ginger, curry leaves, and salt.',
      'Wet palms, shape batter into small balls, flatten, and make a hole in the center.',
      'Deep fry in hot oil until golden brown and crispy on both sides.',
      'Drain on paper towels and serve with coconut chutney.'
    ],
    te: [
      'మినపప్పును 3 గంటలు నానబెట్టి తక్కువ నీటితో చిక్కగా, మెత్తగా రుబ్బండి.',
      'మిరియాల పొడి, తరిగిన పచ్చిమిర్చి, అల్లం, కరివేపాకు మరియు ఉప్పు కలపండి.',
      'చేతులు తడి చేసుకుని, పిండిని ఉండలుగా చేసి, మధ్యలో రంధ్రం చేయండి.',
      'వేడి నూనెలో దోరగా, క్రిస్పీగా అయ్యే వరకు వేయించండి.',
      'నూనె వడకట్టి కొబ్బరి చట్నీతో వేడిగా వడ్డించండి.'
    ],
    hi: [
      'उड़द दाल को 3 घंटे भिगोएँ और कम पानी में गाढ़ा पीस लें।',
      'काली मिर्च, कटी हरी मिर्च, अदरक, कढ़ी पत्ता और नमक मिलाएँ।',
      'हाथ गीले करके गोल आकार दें और बीच में छेद करें।',
      'गरम तेल में सुनहरा और कुरकुरा होने तक तलें।',
      'तेल सुखाकर नारियल चटनी के साथ परोसें।'
    ],
    ta: [
      'உளுந்தை 3 மணி நேரம் ஊறவைத்து குறைந்த தண்ணீரில் கெட்டியாக அரைக்கவும்.',
      'மிளகு, பச்சை மிளகாய், இஞ்சி, கறிவேப்பிலை, உப்பு சேர்க்கவும்.',
      'கைகளை நனைத்து மாவை உருண்டையாக்கி நடுவில் ஓட்டை போடவும்.',
      'சூடான எண்ணெயில் பொன்னிறமாக பொரித்தெடுக்கவும்.',
      'தேங்காய் சட்னியுடன் சூடாக பரிமாறவும்.'
    ]
  },
  'Dal Tadka': {
    en: [
      'Pressure cook toor dal and moong dal with turmeric and water until soft.',
      'Whisk cooked dal smoothly with salt and water to achieve thick consistency.',
      'Heat ghee in a small pan, crackle cumin seeds and mustard seeds.',
      'Add minced garlic, ginger, chopped onions, and green chillies; sauté until golden.',
      'Add red chilli powder and asafoetida, pour hot tempering over dal, garnish with coriander.'
    ],
    te: [
      'కందిపప్పు, పెసరపప్పును పసుపు, నీటితో మెత్తగా ఉడికించండి.',
      'ఉడికిన పప్పును ఉప్పు వేసి మెత్తగా చిలకండి.',
      'చిన్న పాన్లో నెయ్యి వేడి చేసి జీలకర్ర, ఆవాలు వేయించండి.',
      'వెల్లుల్లి, అల్లం, ఉల్లిపాయలు, పచ్చిమిర్చి వేసి బంగారు రంగు వచ్చేవరకు వేయించండి.',
      'కారం పొడి వేసి, వేడి తిరగమాతను పప్పులో పోసి కొత్తిమీరతో అలంకరించండి.'
    ],
    hi: [
      'तूर दाल और मूंग दाल को हल्दी और पानी के साथ नरम होने तक पकाएं।',
      'पकी दाल को मथ लें और स्वादानुसार नमक मिलाएं।',
      'छोटे पैन में घी गरम करें, जीरा और राई चटकाएं।',
      'बारीक कटा लहसुन, अदरक, प्याज और हरी मिर्च डालकर सुनहरा भूनें।',
      'लाल मिर्च पाउडर डालें, गरम तड़का दाल में डालें और धनिया से सजाएं।'
    ],
    ta: [
      'துவரம் பருப்பு, பாசிப்பருப்பை மஞ்சள் தூள் சேர்த்து வேகவைக்கவும்.',
      'வேகவைத்த பருப்பை உப்பு சேர்த்து நன்றாக மசித்து கொள்ளவும்.',
      'தாளிப்பு கரண்டியில் நெய் சூடாக்கி சீரகம், கடுகு தாளிக்கவும்.',
      'பூண்டு, இஞ்சி, வெங்காயம், பச்சை மிளகாய் சேர்த்து வதக்கவும்.',
      'மிளகாய் தூள் சேர்த்து தாளிப்பை பருப்பில் ஊற்றி கொத்தமல்லி தூவவும்.'
    ]
  },
  'Chana Masala': {
    en: [
      'Soak chickpeas overnight and pressure cook with tea bag and salt until soft.',
      'Sauté finely chopped onions, ginger-garlic paste in oil until golden brown.',
      'Add tomato puree, chana masala powder, red chilli, and turmeric powder.',
      'Add cooked chickpeas along with cooking water and simmer for 15 minutes.',
      'Mash a few chickpeas to thicken gravy, garnish with coriander and lemon juice.'
    ],
    te: [
      'శనగలను రాత్రంతా నానబెట్టి ఉప్పుతో మెత్తగా ఉడికించండి.',
      'నూనెలో తరిగిన ఉల్లిపాయలు, అల్లం వెల్లుల్లి పేస్ట్ బంగారు రంగు వచ్చేవరకు వేయించండి.',
      'టమోటా పేస్ట్, ఛోలే మసాలా, కారం మరియు పసుపు వేయండి.',
      'ఉడికించిన శనగలు నీళ్లతో సహా వేసి 15 నిమిషాలు ఉడికించండి.',
      'కొన్ని శనగలను మాష్ చేసి గ్రేవీ చిక్కగా చేసి, కొత్తిమీర, నిమ్మరసంతో వడ్డించండి.'
    ],
    hi: [
      'काबुली चने को रात भर भिगोएँ और नमक के साथ नरम होने तक उबालें।',
      'तेल में बारीक कटा प्याज, अदरक-लहसुन पेस्ट सुनहरा होने तक भूनें।',
      'टमाटर की प्यूरी, चना मसाला, लाल मिर्च और हल्दी पाउडर डालें।',
      'उबले हुए चने पानी सहित डालें और 15 मिनट तक पकाएं।',
      'थोड़े चने मैश करें, धनिया और नींबू का रस डालकर परोसें।'
    ],
    ta: [
      'கொண்டைக்கடலையை இரவு முழுவதும் ஊறவைத்து உப்பு சேர்த்து வேகவைக்கவும்.',
      'எண்ணெயில் வெங்காயம், இஞ்சி பூண்டு பேஸ்ட் பொன்னிறமாக வதக்கவும்.',
      'தக்காளி பேஸ்ட், சென்னா மசாலா, மிளகாய் தூள், மஞ்சள் தூள் சேர்க்கவும்.',
      'வேகவைத்த கடலையை தண்ணீருடன் சேர்த்து 15 நிமிடங்கள் கொதிக்க விடவும்.',
      'கொத்தமல்லி, எலுமிச்சை சாறு தூவி பரிமாறவும்.'
    ]
  },
  'Aloo Gobi': {
    en: [
      'Cut cauliflower into florets and potatoes into medium cubes.',
      'Heat oil in a pan, fry cumin seeds, ginger, and green chillies.',
      'Add potatoes and cauliflower florets; sauté for 5 minutes.',
      'Add turmeric, red chilli powder, coriander powder, and salt.',
      'Cover and cook on low flame for 12-15 minutes until vegetables are tender, garnish with coriander.'
    ],
    te: [
      'కాలీఫ్లవర్ మరియు బంగాళాదుంపలను ముక్కలుగా కోయండి.',
      'నూనె వేడి చేసి జీలకర్ర, అల్లం, పచ్చిమిర్చి వేయించండి.',
      'బంగాళాదుంప, కాలీఫ్లవర్ ముక్కలు వేసి 5 నిమిషాలు వేయించండి.',
      'పసుపు, కారం, ధనియాల పొడి, ఉప్పు వేసి కలపండి.',
      'మూత పెట్టి 12-15 నిమిషాలు మెత్తబడే వరకు ఉడికించి కొత్తిమీర చల్లండి.'
    ],
    hi: [
      'गोभी और आलू को मध्यम टुकड़ों में काटें।',
      'तेल गरम करें, जीरा, अदरक और हरी मिर्च भूनें।',
      'आलू और गोभी डालें; 5 मिनट तक भूनें।',
      'हल्दी, लाल मिर्च पाउडर, धनिया पाउडर और नमक मिलाएँ।',
      'ढककर 12-15 मिनट तक पकने दें, धनिया से सजाएँ।'
    ],
    ta: [
      'காளிபிளவர் மற்றும் உருளைக்கிழங்கை துண்டுகளாக நறுக்கவும்.',
      'எண்ணெய் சூடாக்கி சீரகம், இஞ்சி, பச்சை மிளகாய் தாளிக்கவும்.',
      'உருளைக்கிழங்கு, காளிபிளவர் சேர்த்து 5 நிமிடங்கள் வதக்கவும்.',
      'மஞ்சள் தூள், மிளகாய் தூள், தனியா தூள், உப்பு சேர்க்கவும்.',
      'மூடி வைத்து 12-15 நிமிடங்கள் வேகவைத்து கொத்தமல்லி தூவவும்.'
    ]
  },
  'Biryani': {
    en: [
      'Wash basmati rice and cook with whole spices until 70% done.',
      'Sauté onions, ginger-garlic paste, tomatoes, and vegetables/meat with biryani masala and curd.',
      'In a heavy pot, layer cooked masala gravy and parboiled rice alternately.',
      'Top with fried onions, ghee, mint, and coriander leaves.',
      'Seal pot with lid and dum cook on very low flame for 15-20 minutes.'
    ],
    te: [
      'బాస్మతీ బియ్యాన్ని కడిగి మసాలాలతో 70% వరకు ఉడికించండి.',
      'ఉల్లిపాయలు, అల్లం వెల్లుల్లి, కూరగాయలు/మాంసం, బిర్యానీ మసాలా మరియు పెరుగుతో వేయించండి.',
      'పాత్రలో గ్రేవీ మరియు సగం ఉడికిన అన్నాన్ని పొరలుగా పేర్చండి.',
      'పైన వేయించిన ఉల్లిపాయలు, నెయ్యి, పుదీనా, కొత్తిమీర వేయండి.',
      'మూత పెట్టి తక్కువ మంటపై 15-20 నిమిషాలు దమ్ చేయండి.'
    ],
    hi: [
      'बासमती चावल धोकर खड़े मसालों के साथ 70% तक पकाएं।',
      'प्याज, अदरक-लहसुन पेस्ट, सब्जियां/चिकन, बिरयानी मसाला और दही भूनें।',
      'एक बर्तन में ग्रेवी और आधे पके चावल की परतें लगाएं।',
      'ऊपर से तले प्याज, घी, पुदीना और धनिया डालें।',
      'ढक्कन बंद करके धीमी आंच पर 15-20 मिनट दम दें।'
    ],
    ta: [
      'பாஸ்மதி அரிசியை கழுவி மசாலா பொருட்களுடன் 70% வேகவைக்கவும்.',
      'வெங்காயம், இஞ்சி பூண்டு, காய்கறிகள்/சிக்கன், பிரியாணி மசாலா, தயிர் வதக்கவும்.',
      'பாத்திரத்தில் கிரேவி மற்றும் அரிசியை அடுக்குகளாக வைக்கவும்.',
      'மேலே வறுத்த வெங்காயம், நெய், புதினா, கொத்தமல்லி தூவவும்.',
      'மூடி போட்டு மிதமான தீயில் 15-20 நிமிடங்கள் தம் செய்யவும்.'
    ]
  },
  'Aloo Matar': {
    en: [
      'Sauté cumin seeds, ginger garlic paste, onions, and tomatoes in hot oil.',
      'Add potato cubes, green peas, turmeric, red chilli powder, and salt.',
      'Add 1.5 cups water, pressure cook for 2 whistles.',
      'Open lid, mash a few potato pieces to thicken gravy, sprinkle garam masala, and serve.'
    ],
    te: [
      'వేడి నూనెలో జీలకర్ర, అల్లం వెల్లుల్లి పేస్ట్, ఉల్లిపాయలు మరియు టమోటాలను వేయించండి.',
      'బంగాళాదుంప ముక్కలు, పచ్చి బఠానీలు, పసుపు, ఎర్ర మిరప పొడి మరియు ఉప్పు వేసండి.',
      '1.5 కప్పుల నీరు వేసి, 2 విజిల్స్ వచ్చే వరకు ప్రెషర్ కుక్ చేయండి.',
      'మూత తీసి, గ్రేవీ చిక్కబడేందుకు కొన్ని బంగాళాదుంప ముక్కలను మెదిపి, గరం మసాలా చల్లి వడ్డించండి.'
    ],
    hi: [
      'गर्म तेल में जीरा, अदरक-लहसुन पेस्ट, प्याज और टमाटर भूनें।',
      'आलू के टुकड़े, हरी मटर, हल्दी, लाल मिर्च पाउडर और नमक डालें।',
      '1.5 कप पानी डालें और 2 सीटी आने तक प्रेशर कुक करें।',
      'ढक्कन खोलें, ग्रेवी को गाढ़ा करने के लिए कुछ आलू के टुकड़ों को मैश करें, गरम मसाला छिड़कें और परोसें।'
    ],
    ta: [
      'சூடான எண்ணெயில் சீரகம், இஞ்சி பூண்டு விழுது, வெங்காயம் மற்றும் தக்காளி வதக்கவும்.',
      'உருளைக்கிழங்கு துண்டுகள், பச்சை பட்டாணி, மஞ்சள் தூள், மிளகாய் தூள் மற்றும் உப்பு சேர்க்கவும்.',
      '1.5 கப் தண்ணீர் சேர்த்து 2 விசில் வரும் வரை பிரஷர் குக்கரில் சமைக்கவும்.',
      'மூடியைத் திறந்து, குழம்பு தடிமனாக சில உருளைக்கிழங்கு துண்டுகளை மசித்து, கரம் மசாலா தூவி பரிமாறவும்.'
    ]
  }
};

// Sentence dictionary fallback
const COMMON_STEP_TRANSLATIONS: Record<string, Record<SupportedLanguage, string>> = {
  'Sauté cumin seeds, ginger garlic paste, onions, and tomatoes in hot oil.': {
    en: 'Sauté cumin seeds, ginger garlic paste, onions, and tomatoes in hot oil.',
    te: 'వేడి నూనెలో జీలకర్ర, అల్లం వెల్లుల్లి పేస్ట్, ఉల్లిపాయలు మరియు టమోటాలను వేయించండి.',
    hi: 'गर्म तेल में जीरा, अदरक-लहसुन पेस्ट, प्याज और टमाटर भूनें।',
    ta: 'சூடான எண்ணெயில் சீரகம், இஞ்சி பூண்டு விழுது, வெங்காயம் மற்றும் தக்காளி வதக்கவும்.',
  },
  'Add potato cubes, green peas, turmeric, red chilli powder, and salt.': {
    en: 'Add potato cubes, green peas, turmeric, red chilli powder, and salt.',
    te: 'బంగాళాదుంప ముక్కలు, పచ్చి బఠానీలు, పసుపు, ఎర్ర మిరప పొడి మరియు ఉప్పు వేసండి.',
    hi: 'आलू के टुकड़े, हरी मटर, हल्दी, लाल मिर्च पाउडर और नमक डालें।',
    ta: 'உருளைக்கிழங்கு துண்டுகள், பச்சை பட்டாணி, மஞ்சள் தூள், மிளகாய் தூள் மற்றும் உப்பு சேர்க்கவும்.',
  },
  'Add 1.5 cups water, pressure cook for 2 whistles.': {
    en: 'Add 1.5 cups water, pressure cook for 2 whistles.',
    te: '1.5 కప్పుల నీరు వేసి, 2 విజిల్స్ వచ్చే వరకు ప్రెషర్ కుక్ చేయండి.',
    hi: '1.5 कप पानी डालें और 2 सीटी आने तक प्रेशर कुक करें।',
    ta: '1.5 கப் தண்ணீர் சேர்த்து 2 விசில் வரும் வரை பிரஷர் குக்கரில் சமைக்கவும்.',
  },
  'Open lid, mash a few potato pieces to thicken gravy, sprinkle garam masala, and serve.': {
    en: 'Open lid, mash a few potato pieces to thicken gravy, sprinkle garam masala, and serve.',
    te: 'మూత తీసి, గ్రేవీ చిక్కబడేందుకు కొన్ని బంగాళాదుంప ముక్కలను మెదిపి, గరం మసాలా చల్లి వడ్డించండి.',
    hi: 'ढक्कन खोलें, ग्रेवी को गाढ़ा करने के लिए कुछ आलू के टुकड़ों को मैश करें, गरम मसाला छिड़कें और परोसें।',
    ta: 'மூடியைத் திறந்து, குழம்பு தடிமனாக சில உருளைக்கிழங்கு துண்டுகளை மசித்து, கரம் மசாலா தூவி பரிமாறவும்.',
  },
  'Crush garlic, black pepper, and cumin seeds together.': {
    en: 'Crush garlic, black pepper, and cumin seeds together.',
    te: 'వెల్లుల్లి, మిరియాల పొడి మరియు జీలకర్రను కలిపి మెత్తగా నూరండి.',
    hi: 'लहसुन, काली मिर्च और जीरा को एक साथ दरदरा पीस लें।',
    ta: 'பூண்டு, மிளகு மற்றும் சீரகத்தை ஒன்றாக சேர்த்து கொரகொரப்பாக அரைக்கவும்.',
  },
  'Mash tomatoes into diluted tamarind water with rasam powder and salt.': {
    en: 'Mash tomatoes into diluted tamarind water with rasam powder and salt.',
    te: 'టమోటాలను చింతపండు నీటిలో మెత్తగా చేసి, రసం పొడి మరియు ఉప్పు కలపండి.',
    hi: 'टमाटर को इमली के पानी में मैश करें और रसम पाउडर व नमक डालें।',
    ta: 'தக்காளியை புளித்தண்ணீரில் நன்கு மசித்து, ரசம் பொடி மற்றும் உப்பு சேர்க்கவும்.',
  },
  'Bring to a gentle boil until froth appears on top.': {
    en: 'Bring to a gentle boil until froth appears on top.',
    te: 'పైభాగంలో నురుగు వచ్చే వరకు మెల్లగా మరిగించండి.',
    hi: 'ऊपर झाग आने तक धीमी आंच पर उबालें।',
    ta: 'மேலே நுரை வரும் வரை மிதமான தீயில் கொதிக்க விடவும்.',
  },
  'Add the crushed spices and simmer gently.': {
    en: 'Add the crushed spices and simmer gently.',
    te: 'నూరిన మసాలా మిశ్రమాన్ని వేసి మెల్లగా ఉడికించండి.',
    hi: 'पिसे हुए मसाले डालकर धीमी आंच पर पकाएं।',
    ta: 'அரைத்த மசாலாவை சேர்த்து மெதுவாக சமைக்கவும்.',
  },
  'Garnish with coriander and serve hot.': {
    en: 'Garnish with coriander and serve hot.',
    te: 'కొత్తిమీరతో అలంకరించి వేడిగా వడ్డించండి.',
    hi: 'धनिया से सजाकर गरमागरम परोसें।',
    ta: 'கொத்தமல்லி தூவி சூடாக பரிமாறவும்.',
  },
  'Wash, peel, and chop the potatoes into medium bite-sized cubes.': {
    en: 'Wash, peel, and chop the potatoes into medium bite-sized cubes.',
    te: 'బంగాళాదుంపలను శుభ్రంగా కడిగి, పొట్టు తీసి చిన్న ముక్కలుగా కోయండి.',
    hi: 'आलू को धोकर, छीलकर मध्यम टुकड़ों में काट लें।',
    ta: 'உருளைக்கிழங்கை கழுவி தோலுரித்து சிறு துண்டுகளாக நறுக்கவும்.',
  },
  'Heat 2 tbsp oil in a pan over medium heat. Add mustard seeds and let them crackle.': {
    en: 'Heat 2 tbsp oil in a pan over medium heat. Add mustard seeds and let them crackle.',
    te: 'పాన్లో 2 చెంచాల నూనె వేడి చేయండి. ఆవాలు వేసి చిటపటలాడే వరకు వేయించండి.',
    hi: 'एक पैन में 2 चम्मच तेल गरम करें। राई डालें और चटकने दें।',
    ta: 'ஒரு கடாயில் 2 ஸ்பூன் எண்ணெய் சூடாக்கி கடுகு சேர்த்து தாளிக்கவும்.',
  },
  'Sauté chopped onions and green chillies until light golden brown.': {
    en: 'Sauté chopped onions and green chillies until light golden brown.',
    te: 'తరిగిన ఉల్లిపాయలు మరియు పచ్చిమిర్చి బంగారు రంగు వచ్చేవరకు వేయించండి.',
    hi: 'कटा हुआ प्याज और हरी मिर्च हल्का सुनहरा होने तक भूनें।',
    ta: 'நறுக்கிய வெங்காயம் மற்றும் பச்சை மிளகாயை பொன்னிறமாக வதக்கவும்.',
  },
  'Add diced tomatoes, turmeric, red chilli powder, and salt. Cook until tomatoes soften.': {
    en: 'Add diced tomatoes, turmeric, red chilli powder, and salt. Cook until tomatoes soften.',
    te: 'టమోటో ముక్కలు, పసుపు, కారం పొడి మరియు ఉప్పు వేయండి. టమోటాలు మెత్తగా అయ్యే వరకు ఉడికించండి.',
    hi: 'टमाटर, हल्दी, लाल मिर्च पाउडर और नमक डालें। टमाटर नरम होने तक पकाएं।',
    ta: 'தக்காளி, மஞ்சள் தூள், மிளகாய் தூள் மற்றும் உப்பு சேர்த்து தக்காளி வதங்கும் வரை சமைக்கவும்.',
  },
  'Add potato cubes and 1/2 cup water. Cover with lid and simmer for 12-15 minutes until potatoes are tender.': {
    en: 'Add potato cubes and 1/2 cup water. Cover with lid and simmer for 12-15 minutes until potatoes are tender.',
    te: 'బంగాళాదుంప ముక్కలు మరియు అర కప్పు నీళ్లు పోయండి. మూత పెట్టి బంగాళాదుంపలు ఉడికే వరకు 12-15 నిమిషాలు ఉడికించండి.',
    hi: 'आलू के टुकड़े और आधा कप पानी डालें। ढक्कन लगाकर 12-15 मिनट तक पकने दें।',
    ta: 'உருளைக்கிழங்கு துண்டுகள் மற்றும் 1/2 கப் தண்ணீர் சேர்த்து மூடி வைத்து 12-15 நிமிடங்கள் சமைக்கவும்.',
  },
  'Garnish with freshly chopped coriander leaves and serve hot with rice or roti.': {
    en: 'Garnish with freshly chopped coriander leaves and serve hot with rice or roti.',
    te: 'కొత్తిమీరతో అలంకరించి అన్నం లేదా రోటీతో వేడిగా వడ్డించండి.',
    hi: 'ताजी हरी धनिया से सजाएं और चावल या रोटी के साथ गरमा-गरम परोसें।',
    ta: 'கொத்தமல்லி தழை தூவி சாதம் அல்லது ரொட்டியுடன் சூடாக பரிமாறவும்.',
  },
};

// Sentence translator
function translateStepSentence(text: string, lang: SupportedLanguage): string {
  if (lang === 'en' || !text) return text;
  if (COMMON_STEP_TRANSLATIONS[text]?.[lang]) {
    return COMMON_STEP_TRANSLATIONS[text][lang];
  }

  let translated = text;
  if (lang === 'te') {
    translated = translated
      .replace(/Heat oil in a pan/gi, 'పాన్లో నూనె వేడి చేయండి')
      .replace(/Add mustard seeds and let them splutter/gi, 'ఆవాలు వేసి చిటపటలాడే వరకు వేయించండి')
      .replace(/Add chopped onions and green chilli/gi, 'తరిగిన ఉల్లిపాయలు మరియు పచ్చిమిర్చి వేయండి')
      .replace(/Add tomatoes and cook until soft/gi, 'టమోటాలు వేసి మెత్తగా అయ్యే వరకు ఉడికించండి')
      .replace(/Add the remaining ingredients and cook until done/gi, 'మిగిలిన పదార్థాలను వేసి పూర్తిగా ఉడికించండి')
      .replace(/Serve hot/gi, 'వేడిగా వడ్డించండి')
      .replace(/Cook for (\d+) minutes/gi, '$1 నిమిషాలు ఉడికించండి');
  } else if (lang === 'hi') {
    translated = translated
      .replace(/Heat oil in a pan/gi, 'एक पैन में तेल गरम करें')
      .replace(/Add mustard seeds and let them splutter/gi, 'राई डालें और चटकने दें')
      .replace(/Add chopped onions and green chilli/gi, 'कटा हुआ प्याज और हरी मिर्च डालें')
      .replace(/Add tomatoes and cook until soft/gi, 'टमाटर डालकर नरम होने तक पकाएं')
      .replace(/Add the remaining ingredients and cook until done/gi, 'बाकी सामग्री डालकर अच्छी तरह पकाएं')
      .replace(/Serve hot/gi, 'गरमा-गरम परोसें')
      .replace(/Cook for (\d+) minutes/gi, '$1 मिनट पकाएं');
  } else if (lang === 'ta') {
    translated = translated
      .replace(/Heat oil in a pan/gi, 'ஒரு கடாயில் எண்ணெயை சூடாக்கவும்')
      .replace(/Add mustard seeds and let them splutter/gi, 'கடுகு சேர்த்து தாளிக்கவும்')
      .replace(/Add chopped onions and green chilli/gi, 'நறுக்கிய வெங்காயம் மற்றும் பச்சை மிளகாய் சேர்க்கவும்')
      .replace(/Add tomatoes and cook until soft/gi, 'தக்காளி சேர்த்து மென்மையாகும் வரை சமைக்கவும்')
      .replace(/Add the remaining ingredients and cook until done/gi, 'மீதமுள்ள பொருட்களை சேர்த்து நன்றாக சமைக்கவும்')
      .replace(/Serve hot/gi, 'சூடாக பரிமாறவும்')
      .replace(/Cook for (\d+) minutes/gi, '$1 நிமிடங்கள் சமைக்கவும்');
  }

  return translated;
}

/**
 * Main translation helper functions
 */

export function getTranslatedRecipeName(name: string, lang: SupportedLanguage): string {
  if (lang === 'en' || !name) return name;
  return RECIPE_NAME_MAP[name]?.[lang] || name;
}

export function getTranslatedRecipeDescription(
  name: string,
  fallbackDesc: string,
  lang: SupportedLanguage
): string {
  if (lang === 'en' || !fallbackDesc) return fallbackDesc;
  return RECIPE_DESC_MAP[name]?.[lang] || fallbackDesc;
}

export function getTranslatedIngredientName(name: string, lang: SupportedLanguage): string {
  if (lang === 'en' || !name) return name;
  return INGREDIENT_NAME_MAP[name]?.[lang] || name;
}

export function getRecipeStepsForLanguage(recipe: Recipe, lang: SupportedLanguage): string[] {
  if (!recipe) return [];

  // 1. Check if recipe.steps is an object with lang property e.g. steps: { en: [...], te: [...], hi: [...], ta: [...] }
  if (recipe.steps && typeof recipe.steps === 'object' && !Array.isArray(recipe.steps)) {
    const stepsObj = recipe.steps as Record<SupportedLanguage, string[]>;
    if (stepsObj[lang] && stepsObj[lang]!.length > 0) {
      return stepsObj[lang]!;
    }
    if (stepsObj.en && stepsObj.en.length > 0) {
      return stepsObj.en.map((s) => translateStepSentence(s, lang));
    }
  }

  // 2. Check if recipe has multilingualSteps
  if (recipe.multilingualSteps && recipe.multilingualSteps[lang] && recipe.multilingualSteps[lang]!.length > 0) {
    return recipe.multilingualSteps[lang]!;
  }

  // 3. Check RECIPE_STEPS_MAP dictionary
  const keyName = Object.keys(RECIPE_STEPS_MAP).find(
    (k) => k.toLowerCase() === recipe.name.toLowerCase() || recipe.name.toLowerCase().includes(k.toLowerCase())
  );
  if (keyName && RECIPE_STEPS_MAP[keyName]?.[lang] && RECIPE_STEPS_MAP[keyName][lang].length > 0) {
    return RECIPE_STEPS_MAP[keyName][lang];
  }

  // 4. Fallback to array steps translated
  const baseSteps = Array.isArray(recipe.steps) && recipe.steps.length > 0
    ? recipe.steps
    : [
        'Wash, peel, and chop the vegetables into medium bite-sized cubes.',
        'Heat 2 tbsp oil in a pan over medium heat. Add mustard seeds and let them crackle.',
        'Sauté chopped onions and green chillies until light golden brown.',
        'Add diced tomatoes, turmeric, red chilli powder, and salt. Cook until tomatoes soften.',
        'Add main ingredients and 1/2 cup water. Cover with lid and simmer for 12-15 minutes until tender.',
        'Garnish with freshly chopped coriander leaves and serve hot with rice or roti.',
      ];

  return baseSteps.map((s) => translateStepSentence(s, lang));
}
