# VB-G RAM-G Aadhaar Automation — GitHub Pages Hybrid V1

## Features
- GitHub Pages पर static dashboard.
- Excel `.xlsx/.xls/.csv` ब्राउज़र में locally पढ़ता है.
- छह कॉलम पहचानता है: NO, GRAM PANCHAYAT, VILLAGE, JOB CARD, Applicant Name, Aadhaar Number.
- Aadhaar केवल masked रूप में दिखाता और रिपोर्ट करता है.
- Count, पंचायत, गाँव और 12-digit format check.
- Portal status/message browser Local Storage में log.
- Excel report डाउनलोड.

## GitHub पर प्रकाशित करें
1. GitHub में repository बनाएँ.
2. ZIP extract करके `index.html`, `assets/` और README repository root में upload करें.
3. Repository → Settings → Pages.
4. Deploy from a branch → `main` → `/(root)` → Save.
5. GitHub Pages द्वारा दिया गया URL खोलें.

## सुरक्षा और सीमाएँ
- असली Aadhaar वाली Excel को GitHub repository में कभी upload/commit न करें.
- Excel data किसी server/API पर नहीं भेजा जाता; browser memory में पढ़ा जाता है.
- Local Storage shared/public PC पर सुरक्षित vault नहीं है.
- GitHub Pages static hosting है; Python/Playwright/Chrome server-side automation नहीं चला सकता.
- यह V1 सरकारी पोर्टल पर Aadhaar entry, UIDAI Verify या Save auto-click नहीं करता. अंतिम सत्यापन और Save अधिकृत ऑपरेटर स्वयं करे.
- Aadhaar/OTP/password Cloudflare/GitHub पर न भेजें.
- SheetJS library CDN से आती है; internet connection चाहिए.
