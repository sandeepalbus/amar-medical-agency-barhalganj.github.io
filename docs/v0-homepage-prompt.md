# v0 prompt: Dr. Avinash Singh homepage

Paste everything below the line into v0 (v0.dev) and attach the design image (1000280373.png) and the doctor photo.

---

Build a mobile-first homepage that matches the attached design image as exactly as possible (layout, spacing, colours, rounded cards, icons, order). Hindi (Devanagari) UI. Use Next.js + Tailwind, a single page, no backend. Font: "Noto Sans Devanagari" (weights 400/600/700/800). It must look like the image at 390px wide and scale up cleanly to desktop.

## Colours (from the design)
- Dark teal (hero, headings, logo): #0d4a47; darker footer teal #083b38; teal accent/links #0f6e66
- Mint (chips, tile backgrounds): #cdeee6 / #e9f6f3
- Orange (time pills, call button, logo arc, heading underlines): #c2410c (keep white text ≥ 4.5:1 contrast)
- WhatsApp green buttons: #15803d
- Text: #13302e; secondary text #4d6462; card borders #d3e6e1; cards white with soft shadow, radius 16–18px

## Sections (top to bottom, exactly as in the image)
1. **Header**: logo (round teal emblem with a knee joint and an orange arc) + "डॉ. अविनाश सिंह" (dark teal, bold) and below it "हड्डी, जोड़ एवं ट्रॉमा विशेषज्ञ" (orange). Thin vertical divider. Hamburger menu on the right.
2. **Hero** (dark teal gradient): left = doctor photo (use the attached photo; orange curved border on its right edge). Right = mint pill "हड्डी, जोड़ और चोट से जुड़ी समस्याओं के विशेषज्ञ", big white heading "डॉ. अविनाश सिंह", white pill "MBBS, MS (Orthopaedics)", graduation-cap icon + "सहायक आचार्य (Assistant Professor) / BRD मेडिकल कॉलेज, गोरखपुर". Far right: glowing orange knee-joint graphic (decorative).
3. **Heading** with orange map-pin icon: "परामर्श (OPD) के लिए हमारे दो क्लिनिक"
4. **Clinic card 1**: hospital building icon; teal tag "गोरखपुर क्लिनिक"; name "Dr Avinash Singh Clinic"; address "Medical College Road, RailVihar Ph-2 Colony, Chargawa, Gorakhpur, Uttar Pradesh 273004". Right side: calendar icon "सोमवार – शनिवार", clock icon + orange pill "2:00 PM – 7:00 PM". Buttons: green "WhatsApp पर संपर्क करें", outline "कॉल करें", outline "लोकेशन / Maps देखें".
5. **Clinic card 2**: shop icon (striped awning); orange tag "बड़हलगंज क्लिनिक"; name "Amar Medical Agency"; address "College Tiraha, College Road, Barhalganj, Gorakhpur, Uttar Pradesh 273402". Right: "प्रत्येक रविवार", orange pill "10:30 AM – 6:00 PM". Same three buttons.
6. **"हमारी प्रमुख सेवाएँ"** (orange underline) + link "सभी सेवाएँ देखें →". 3×2 grid of mint cards, icon + Hindi + English: जोड़ प्रत्यारोपण (Joint Replacement), आर्थ्रोस्कोपी (Arthroscopy), ट्रॉमा केयर (Trauma Care), फ्रैक्चर का इलाज (Fracture Treatment), खेल से जुड़ी चोटें (Sports Injuries), रीढ़ से जुड़ी समस्याएँ (Spine Care). Keep 3 per row on mobile like the image.
7. **"किन समस्याओं में परामर्श लें?"** 6 image tiles in one row (scroll horizontally on mobile if needed): घुटने का दर्द, कमर / रीढ़ का दर्द, गर्दन का दर्द, कंधे का दर्द, हड्डी टूटना (फ्रैक्चर), जोड़ों की समस्याएँ (गठिया आदि). Use placeholder images with these labels (I will replace them with licensed photos).
8. **CTA strip**: calendar icon + "अपनी समस्या के लिए डॉक्टर से परामर्श लें", green button "WhatsApp पर अपॉइंटमेंट बुक करें", orange button "कॉल करें".
9. **Fixed bottom tab bar** (mobile): होम (active, mint pill), डॉक्टर, सेवाएँ, हेल्थ, क्लिनिक, each with an outline icon.
10. **Small footer line** above the tab bar: "यह वेबसाइट सामान्य स्वास्थ्य जानकारी देती है। इमरजेंसी में OPD का इंतज़ार न करें, 108 पर कॉल करें।"

## Links
- Call: `tel:+918887527372` (all call buttons)
- WhatsApp: `https://wa.me/918887527372`
- Maps: `https://www.google.com/maps/search/?api=1&query=<URL-encoded clinic address>`
- Tabs: होम `/`, डॉक्टर `/doctors/dr-avinash-singh/`, सेवाएँ `/services/`, हेल्थ `/orthopaedics/`, क्लिनिक `/contact/`

## Rules
- Use only the attached real photo for the doctor; do not generate or alter a photo of him.
- No reviews, ratings, patient counts, years-of-experience numbers or "best doctor" claims.
- All tap targets ≥ 48px; text readable on mobile (body ≥ 16px); proper alt text; one `<h1>` (the doctor's name).
- No animations beyond simple hover states.
