# VB-G RAM-G Aadhaar Automation — Hybrid Dashboard V3

## V3.1 बदलाव
- Matching Section को स्पष्ट नीले बॉर्डर और अलग क्रमांक के साथ Portal Result Log से पहले रखा गया है।
- Portal Result Log में स्पष्ट निर्देश जोड़े गए हैं; तीनों विवरणों का exact match सफल होने तक Log controls disabled रहते हैं।

V3 बदलाव
- Applicant No. अब सुरक्षित रिकॉर्ड मिलान के लिए आवश्यक है। Excel में कॉलम न होने पर रिकॉर्ड को exact-match योग्य नहीं माना जाएगा और Manual Review आवश्यक होगा।
- पोर्टल पर दिख रहे Job Card + Applicant No. + Applicant Name तीनों का exact match होने पर ही Portal Log सक्रिय होगा।
- हर नई Excel upload पर Confirm दोबारा करना होगा।
- `SAVED` / `ALREADY_SAVED` दर्ज करने के लिए स्पष्ट Save Success संदेश अनिवार्य है।
- Applicant No. रिपोर्ट और Event History में शामिल है।
- Aadhaar नंबर केवल वर्तमान पेज की memory में रहता है; Local Storage, रिपोर्ट और GitHub में सेव नहीं होता। स्क्रीन/रिपोर्ट में केवल आखिरी चार अंक दिखते हैं।
- Family ID Search suffix Job Card के आखिरी `/` के बाद से निकाला जाता है।

## उपयोग
1. GitHub Pages या स्थानीय कंप्यूटर पर Dashboard खोलें।
2. Excel upload करें और पंचायत/गाँव/कुल रिकॉर्ड जाँचें।
3. `सूची Confirm करें` दबाएँ।
4. पोर्टल पर एक Family ID Search करें।
5. Dashboard में मजदूर चुनें और पोर्टल का पूरा Job Card, Applicant No. और Applicant Name भरें।
6. `तीनों विवरण मिलाएँ` दबाएँ। Mismatch होने पर आगे न बढ़ें; Manual Review करें।
7. पोर्टल पर अधिकृत ऑपरेटर द्वारा की गई कार्रवाई के बाद वास्तविक संदेश और स्थिति Log करें।
8. रिपोर्ट डाउनलोड करें।

## महत्वपूर्ण सुरक्षा सीमा
- यह GitHub Pages / browser dashboard है। यह सरकारी पोर्टल पर Aadhaar auto-fill, UIDAI Verify या Save नहीं करता।
- Aadhaar Verify और अंतिम Save अधिकृत ऑपरेटर की निगरानी में ही करें।
- असली Aadhaar वाली Excel कभी GitHub repository में commit/upload न करें।
- Local Storage सुरक्षित vault नहीं है। निजी कंप्यूटर/ब्राउज़र पर उपयोग करें।
- SheetJS CDN के लिए इंटरनेट आवश्यक है।

## GitHub पर अपडेट
Repository में `index.html`, `README_HI.md`, `.nojekyll` और पूरा `assets` folder upload/replace करें। `.nojekyll` खाली फाइल हो सकती है। Commit के बाद GitHub Pages deploy होने दें।
