# भक्ति सागर — Android प्रोजेक्ट

यह Android Studio प्रोजेक्ट आपके मौजूदा भक्ति सागर PWA को Android ऐप के रूप में खोलता है।

## Play Console से मेल
- Application ID / package: `com.jasrajsoni.bhaktisagar` (इसे न बदलें)
- Target SDK: 36 (दिसंबर 2026 में नए ऐप के लिए आवश्यक)
- Version: 1 / 1.0.0
- ऐप का मौजूदा HTML/CSS/JS इस प्रोजेक्ट में संदर्भ/बैकअप के लिए `app/src/main/assets/public/` में रखा है।
- Android ऐप आपकी प्रकाशित GitHub Pages साइट `https://jasrajsoni2018.github.io/Bhakti-Sagar/` को सुरक्षित HTTPS WebView में खोलता है। इससे PWA की HTTPS सुविधाएँ और API अनुरोध उसी वेब origin पर चलते हैं।

## जरूरी स्थिति
यह Android source project है; इसमें अभी तैयार या signed AAB शामिल नहीं है। इस वातावरण में Android SDK/Gradle build environment उपलब्ध नहीं था, इसलिए AAB compile या device test का दावा नहीं किया गया है।

## Android Studio से AAB
1. Android Studio में इस फ़ोल्डर को Open करें।
2. Gradle sync पूरा होने दें और Android SDK Platform 36 स्थापित करें।
3. Build > Generate Signed Bundle / APK > Android App Bundle चुनें।
4. अपनी upload key बनाएँ और सुरक्षित रखें; यदि Play Console के लिए पहले से upload key है तो उसी का उपयोग करें।
5. Package ID `com.jasrajsoni.bhaktisagar` ही रखें।
6. Release AAB बनाकर Play Console के Internal testing में अपलोड करें।

## ऐप व्यवहार
- ऐप साइट से इंटरनेट द्वारा सामग्री लोड करता है। पंचांग API और पारंपरिक पाठों के लिए इंटरनेट आवश्यक है।
- साइट का service worker HTTPS पर समर्थित होने पर ऑफलाइन cache दे सकता है।
- बाहरी HTTPS/HTTP लिंक फोन के ब्राउज़र में खुलते हैं।
- ऐप Android GPS/location permission नहीं माँगता; पंचांग में शहर यूज़र स्वयं चुनता है।
- नाम वाला शुभकामना कार्ड मौजूदा वेबसाइट के JavaScript द्वारा डिवाइस पर बनाया जाता है।
