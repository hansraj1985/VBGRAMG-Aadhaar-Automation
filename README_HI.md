# VB-G RAM-G Aadhaar Automation — Hybrid Dashboard V2

## V2 में क्या नया है
- Excel `.xlsx/.xls/.csv` ब्राउज़र में locally पढ़ी जाती है; सर्वर पर upload नहीं होती।
- Job Card के आखिरी `/` के बाद वाला हिस्सा Family ID Search suffix के रूप में दिखता है: `/1112` → `1112`.
- Status: `PENDING`, `VERIFIED`, `SAVED`, `ALREADY_SAVED`, `ALREADY_EXISTS`, `NOT_FOUND`, `INVALID_AADHAAR`, `MISMATCH`, `ERROR`, `SKIPPED`.
- हर Portal Message अलग event के रूप में Local Storage में जुड़ता है; पुराना संदेश overwrite नहीं होता।
- Aadhaar पहले किसी अन्य Job Card से जुड़ा हो तो पुराना Job Card नंबर अलग दर्ज किया जा सकता है।
- `ALREADY_SAVED` चुनते समय Save Success का संदेश/पहले का प्रमाण होना चाहिए; केवल “Family ID not available” को Saved नहीं माना जाना चाहिए।
- रिपोर्ट में Aadhaar masked रहता है; Current Status, All Portal Events और status-wise sheets export होती हैं।
- Excel दोबारा upload करने पर Job Card + Applicant Name + Applicant No. से पुरानी स्थिति वापस जुड़ती है।

## GitHub पर V2 अपडेट
1. ZIP को कंप्यूटर में Extract करें।
2. GitHub repository `VBGRAMG-Aadhaar-Automation` खोलें।
3. `Add file` → `Upload files` चुनें।
4. V2 के `index.html`, `README_HI.md`, `.nojekyll` और पूरा `assets` folder upload करें। पुराने समान नाम वाले files replace होंगे।
5. `Commit changes` करें। GitHub Pages अपने-आप redeploy होगा।

## सुरक्षा और सीमाएँ
- असली Aadhaar वाली Excel कभी GitHub पर upload/commit न करें।
- Aadhaar नंबर रिपोर्ट में masked है और Local Storage में भी सेव नहीं किया जाता।
- Local Storage सुरक्षित vault नहीं है; निजी कंप्यूटर/ब्राउज़र ही उपयोग करें।
- GitHub Pages static hosting है। यह V2 सरकारी पोर्टल पर Aadhaar भरना, UIDAI Verify या Save अपने-आप नहीं करता।
- Verify और अंतिम Save अधिकृत ऑपरेटर द्वारा जाँचकर ही किया जाए।
- Portal Messages को Dashboard में ऑपरेटर manually दर्ज करेगा।
- SheetJS CDN के लिए इंटरनेट आवश्यक है।
