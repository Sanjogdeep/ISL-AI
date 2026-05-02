export type Domain = "greeting" | "emergency" | "daily" | "health" | "transport" | "education" | "basic" | "commerce" | "identity" | "communication";

export interface ISLWord {
  w: string;
  sym: string;
  h: string;
  pb: string;
  ta: string;
  dom: Domain;
  desc: string;
}

export interface ISLAlpha {
  l: string;
  h: string;
  d: string;
}

export interface ISLPhrase {
  p: string;
  h: string;
  d: Domain;
}

export const WORDS: ISLWord[] = [
  { w: "Hello",     sym: "👋", h: "नमस्ते",   pb: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",  ta: "வணக்கம்",    dom: "greeting",  desc: "Wave open hand side to side at face level" },
  { w: "Thank You", sym: "🙏", h: "धन्यवाद",  pb: "ਧੰਨਵਾਦ",        ta: "நன்றி",      dom: "greeting",  desc: "Flat hand moves from chin forward and downward" },
  { w: "Help",      sym: "🆘", h: "मदद",      pb: "ਮਦਦ",            ta: "உதவி",       dom: "emergency", desc: "Fist placed on flat palm, both hands lift upward" },
  { w: "Water",     sym: "💧", h: "पानी",     pb: "ਪਾਣੀ",           ta: "தண்ணீர்",   dom: "daily",     desc: "W handshape — index, middle, ring fingers raised, tap chin twice" },
  { w: "Food",      sym: "🍽️", h: "खाना",     pb: "ਖਾਣਾ",           ta: "உணவு",       dom: "daily",     desc: "Bunched fingers touch lips repeatedly" },
  { w: "Doctor",    sym: "⚕️", h: "डॉक्टर",   pb: "ਡਾਕਟਰ",          ta: "மருத்துவர்", dom: "health",    desc: "Middle finger taps wrist on pulse point twice" },
  { w: "Train",     sym: "🚂", h: "ट्रेन",    pb: "ਰੇਲਗੱਡੀ",        ta: "ரயில்",      dom: "transport", desc: "Two H fingers rub along index of other hand" },
  { w: "School",    sym: "🏫", h: "स्कूल",    pb: "ਸਕੂਲ",           ta: "பள்ளி",      dom: "education", desc: "Clap hands together twice" },
  { w: "Yes",       sym: "✅", h: "हाँ",      pb: "ਹਾਂ",             ta: "ஆமாம்",     dom: "basic",     desc: "Closed fist nods up and down like a head nodding" },
  { w: "No",        sym: "❌", h: "नहीं",     pb: "ਨਹੀਂ",            ta: "இல்லை",     dom: "basic",     desc: "Index and middle fingers snap shut on thumb" },
  { w: "Peace",     sym: "✌️", h: "शांति",    pb: "ਸ਼ਾਂਤੀ",          ta: "அமைதி",     dom: "greeting",  desc: "Index and middle fingers raised — V / Peace sign" },
  { w: "Love",      sym: "🤟", h: "प्यार",    pb: "ਪਿਆਰ",           ta: "அன்பு",      dom: "greeting",  desc: "Thumb + index + pinky raised — ILY hand sign" },
  { w: "Call Me",   sym: "🤙", h: "कॉल करो",  pb: "ਕਾਲ ਕਰੋ",        ta: "அழைக்கவும்", dom: "daily",    desc: "Thumb and pinky extended, other fingers folded" },
  { w: "OK",        sym: "👌", h: "ठीक है",   pb: "ਠੀਕ ਹੈ",         ta: "சரி",        dom: "basic",     desc: "Thumb and index form a circle — OK sign" },
  { w: "Stop",      sym: "🛑", h: "रुको",     pb: "ਰੁਕੋ",            ta: "நிறுத்து",   dom: "basic",     desc: "All five fingers spread open, palm facing forward" },
  { w: "Point",     sym: "☝️", h: "इशारा",    pb: "ਇਸ਼ਾਰਾ",          ta: "சுட்டு",    dom: "basic",     desc: "Only index finger raised and pointing upward" },
  { w: "Money",     sym: "💰", h: "पैसा",     pb: "ਪੈਸਾ",            ta: "பணம்",       dom: "commerce",  desc: "Rub thumb against fingers repeatedly" },
  { w: "Hospital",  sym: "🏥", h: "अस्पताल",  pb: "ਹਸਪਤਾਲ",          ta: "மருத்துவமனை", dom: "health",  desc: "H fingers trace a cross shape on upper arm" },
  { w: "Bus",       sym: "🚌", h: "बस",       pb: "ਬੱਸ",             ta: "பஸ்",        dom: "transport", desc: "Two fists mimic holding and turning a steering wheel" },
  { w: "Book",      sym: "📖", h: "किताब",    pb: "ਕਿਤਾਬ",           ta: "புத்தகம்",   dom: "education", desc: "Both hands open flat like opening a book" },
];

export const ALPHAS: ISLAlpha[] = [
  { l: "A", h: "अ", d: "Fist with thumb beside index" },
  { l: "B", h: "ब", d: "Four fingers up, thumb folded" },
  { l: "C", h: "च", d: "Curved fingers forming C shape" },
  { l: "D", h: "द", d: "Index up, others touch thumb" },
  { l: "E", h: "ए", d: "All fingers bent, thumb tucked" },
  { l: "F", h: "फ", d: "Thumb + index touch, 3 spread" },
  { l: "G", h: "ग", d: "Index and thumb point sideways" },
  { l: "H", h: "ह", d: "Index + middle point sideways" },
  { l: "I", h: "इ", d: "Pinky raised, others folded" },
  { l: "J", h: "ज", d: "Pinky up, trace J shape in air" },
  { l: "K", h: "क", d: "Index + middle up, thumb between" },
  { l: "L", h: "ल", d: "L-shape: index up, thumb out" },
  { l: "M", h: "म", d: "Three fingers over thumb" },
  { l: "N", h: "न", d: "Two fingers over thumb" },
  { l: "O", h: "ओ", d: "All fingers form an O shape" },
  { l: "P", h: "प", d: "Index down, middle side, thumb out" },
  { l: "Q", h: "क्यू", d: "Index and thumb point downward" },
  { l: "R", h: "र", d: "Index and middle crossed" },
  { l: "S", h: "स", d: "Fist with thumb over fingers" },
  { l: "T", h: "त", d: "Thumb between index and middle" },
  { l: "U", h: "उ", d: "Index and middle up together" },
  { l: "V", h: "व", d: "Index and middle spread in V" },
  { l: "W", h: "ड", d: "Index, middle, ring spread out" },
  { l: "X", h: "क्ष", d: "Index bent like a hook" },
  { l: "Y", h: "य", d: "Thumb and pinky extended" },
  { l: "Z", h: "ज़", d: "Draw Z shape with index finger" },
];

export const PHRASES: ISLPhrase[] = [
  { p: "Where is the toilet?",      h: "शौचालय कहाँ है?",         d: "daily" },
  { p: "I need help",               h: "मुझे मदद चाहिए",          d: "emergency" },
  { p: "How much does it cost?",    h: "इसकी कीमत क्या है?",       d: "commerce" },
  { p: "I am deaf",                 h: "मैं बहरा / बहरी हूँ",       d: "identity" },
  { p: "Please speak slowly",       h: "कृपया धीरे बोलें",          d: "communication" },
  { p: "Call the doctor",           h: "डॉक्टर को बुलाओ",           d: "health" },
  { p: "Where is the hospital?",    h: "अस्पताल कहाँ है?",          d: "health" },
  { p: "I cannot hear you",         h: "मैं आपको सुन नहीं सकता",    d: "identity" },
  { p: "Please write it down",      h: "कृपया लिख दें",             d: "communication" },
  { p: "I need an interpreter",     h: "मुझे दुभाषिया चाहिए",         d: "communication" },
  { p: "Emergency! Call police",    h: "आपातकाल! पुलिस बुलाओ",      d: "emergency" },
  { p: "What is the price?",        h: "दाम क्या है?",              d: "commerce" },
];

export const DOMAIN_COLORS: Record<string, string> = {
  greeting: "#7C5CFC",
  emergency: "#F06292",
  daily: "#FBBF24",
  health: "#34D399",
  transport: "#22D3EE",
  education: "#A78BFA",
  basic: "#9B98C0",
  commerce: "#FBBF24",
  identity: "#F87171",
  communication: "#22D3EE",
};

export const DOMAIN_BG: Record<string, string> = {
  greeting: "rgba(124,92,252,0.15)",
  emergency: "rgba(240,98,146,0.15)",
  daily: "rgba(251,191,36,0.15)",
  health: "rgba(52,211,153,0.15)",
  transport: "rgba(34,211,238,0.15)",
  education: "rgba(167,139,250,0.15)",
  basic: "rgba(155,152,192,0.15)",
  commerce: "rgba(251,191,36,0.15)",
  identity: "rgba(248,113,113,0.15)",
  communication: "rgba(34,211,238,0.15)",
};

export const DOMAINS = ["All", "greeting", "emergency", "daily", "health", "transport", "education", "basic", "commerce"];
export const LANGS = ["Hindi", "Punjabi", "Tamil", "Telugu", "Bengali", "Marathi"];
