import type { IllustrationName } from '../components/Illustration.astro';
import type { Region } from '../components/BodyFigure.astro';

// Shown as the doctor's areas of expertise (owner, 26 Dec 2026: "as expertise").
// OPD is consultation; where a procedure is done is told to the patient in the OPD. No facility claims here.
export const expertise = [
  { icon: 'x-knee', title: 'जोड़ प्रत्यारोपण', en: 'Joint Replacement', text: 'घिसे हुए घुटने या कूल्हे के जोड़ की जाँच और यह सलाह कि प्रत्यारोपण की ज़रूरत है या नहीं।', article: 'knee-osteoarthritis' },
  { icon: 'x-arthroscope', title: 'आर्थ्रोस्कोपी', en: 'Arthroscopy', text: 'दूरबीन विधि से घुटने के लिगामेंट (ACL) और मेनिस्कस की चोट का इलाज; कब ज़रूरी है, यह जाँच से तय होता है।', article: 'acl-injury' },
  { icon: 'hand-heart', title: 'ट्रॉमा केयर', en: 'Trauma Care', text: 'हादसे और चोट के बाद हड्डी-जोड़ों की जाँच और इलाज की योजना। गंभीर चोट में पहले इमरजेंसी जाएँ।', article: null, href: '/emergency/' },
  { icon: 'x-fracture', title: 'फ्रैक्चर का इलाज', en: 'Fracture Treatment', text: 'हड्डी टूटने पर प्लास्टर या ऑपरेशन का निर्णय, और पुराने फ्रैक्चर जो ठीक से नहीं जुड़े।', article: 'plaster-care' },
  { icon: 'x-runner', title: 'खेल से जुड़ी चोटें', en: 'Sports Injuries', text: 'लिगामेंट, मांसपेशी और टखने की चोट; सुरक्षित तरीके से खेल में वापसी की सलाह।', article: 'ankle-sprain' },
  { icon: 'x-spine', title: 'रीढ़ से जुड़ी समस्याएँ', en: 'Spine Care', text: 'कमर दर्द, स्लिप डिस्क, साइटिका और गर्दन दर्द में परामर्श; ज़रूरत पर स्पाइन विशेषज्ञ के पास भेजना।', article: 'slip-disc-sciatica' },
] as const;

export const problemTiles: { label: string; ill: IllustrationName; article: string; region: Region }[] = [
  { label: 'घुटने का दर्द', ill: 'knee', article: 'knee-pain', region: 'knee' },
  { label: 'कमर / रीढ़ का दर्द', ill: 'spine-disc', article: 'lower-back-pain', region: 'back' },
  { label: 'गर्दन का दर्द', ill: 'neck', article: 'neck-pain', region: 'neck-shoulder' },
  { label: 'कंधे का दर्द', ill: 'shoulder', article: 'frozen-shoulder', region: 'neck-shoulder' },
  { label: 'हड्डी टूटना (फ्रैक्चर)', ill: 'cast', article: 'plaster-care', region: 'fracture' },
  { label: 'जोड़ों की समस्याएँ (गठिया आदि)', ill: 'knee-oa', article: 'knee-osteoarthritis', region: 'knee' },
];
