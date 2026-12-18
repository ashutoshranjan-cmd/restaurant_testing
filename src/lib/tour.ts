import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import { Language } from '../types';

export const TOUR_STORAGE_KEY = 'buyybox_qa_tour_done_v1';

export function startGuidedTour(lang: Language) {
  const isHi = lang === 'hi';

  const d = driver({
    showProgress: true,
    allowClose: true,
    animate: true,
    overlayOpacity: 0.65,
    nextBtnText: isHi ? 'आगे →' : 'Next →',
    prevBtnText: isHi ? '← पीछे' : '← Back',
    doneBtnText: isHi ? 'समझ गया! ✓' : 'Got it! ✓',
    onDestroyed: () => {
      localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    },
    steps: [
      {
        element: '#tour-header-link',
        popover: {
          title: isHi ? '1. टेस्ट करने वाली वेबसाइट खोलें' : '1. Open the Website to Test!',
          description: isHi
            ? 'सबसे पहले इस हरे बटन (129.121.169.30:8080) पर क्लिक करें। इससे BuyyBox ऐप नए टैब में खुल जाएगा!'
            : 'First, click this green button (129.121.169.30:8080). It opens the BuyyBox website in a new tab so you can test it!',
          side: 'bottom',
          align: 'start',
        },
      },
      {
        element: '#tour-lang-toggle',
        popover: {
          title: isHi ? '2. अपनी भाषा चुनें (EN / हिं)' : '2. Pick Your Language',
          description: isHi
            ? 'अगर आप हिंदी या अंग्रेजी में पढ़ना चाहते हैं, तो यहाँ क्लिक करके कभी भी भाषा बदल सकते हैं।'
            : 'Prefer English or Hindi? Click here anytime to switch every word on this page!',
          side: 'bottom',
          align: 'end',
        },
      },
      {
        element: '#tour-progress-bar',
        popover: {
          title: isHi ? '3. प्रोग्रेस बार देखें' : '3. Watch the Progress Bar Grow!',
          description: isHi
            ? 'जैसे-जैसे आप टेस्ट चेक करेंगे, यह हरी लाइन भरती जाएगी। आपके बॉस यहाँ से लाइव देख सकते हैं कि कितना काम पूरा हुआ!'
            : 'Every time you check a test, this green bar fills up! Your boss can see live how much testing is done.',
          side: 'bottom',
          align: 'center',
        },
      },
      {
        element: '#tour-filters',
        popover: {
          title: isHi ? '4. टेस्ट आसानी से ढूँढें' : '4. Find Tests Easily',
          description: isHi
            ? 'किसी एक सेक्शन, बचे हुए टेस्ट, या अपने नाम के टेस्ट देखने के लिए इन आसान बटन का उपयोग करें।'
            : 'Want to see only one section, or only tests that are left? Click these simple buttons and dropdowns!',
          side: 'top',
          align: 'center',
        },
      },
      {
        element: '#tour-first-card',
        popover: {
          title: isHi ? '5. टेस्ट कार्ड कैसे भरें?' : '5. How to Check a Test Card',
          description: isHi
            ? 'कार्ड पर क्लिक करके खोलें → "क्या करना है" स्टेप्स पढ़ें → Working / Not Working / Half Working / Cannot Test चुनें (समझ न आए तो "i" बटन दबाएँ) → अपना नाम चुनें → और "सेव / सबमिट करें" दबाएँ!'
            : 'Click any card to open it → Follow the "What To Do" steps on BuyyBox → Click Working, Not Working, Half Working, or Cannot Test (click the "i" button if unsure!) → Pick your name in "Checked By" → Upload a photo if needed → Click "Save / Submit"!',
          side: 'top',
          align: 'start',
        },
      },
      {
        element: '#tour-view-tabs',
        popover: {
          title: isHi ? '6. बॉस रिपोर्ट और ग्राफ़' : '6. Boss Summary & Graphs',
          description: isHi
            ? '"बॉस रिपोर्ट" पर क्लिक करके रंगीन ग्राफ़, किसने कितने टेस्ट किए, और सभी 100 टेस्ट की पूरी लिस्ट एक जगह देखें!'
            : 'Click "Boss Summary" to see colorful graphs, who tested how much, and all 100 test results in one table!',
          side: 'bottom',
          align: 'start',
        },
      },
      {
        element: '#tour-replay-btn',
        popover: {
          title: isHi ? '7. गाइड फिर से देखना हो तो?' : '7. Need This Guide Again?',
          description: isHi
            ? 'अगर आप गलती से गाइड बंद कर दें या भूल जाएँ, तो बस यहाँ "गाइड चलाएँ" बटन पर क्लिक करें!'
            : 'If you ever skip by accident or forget what to do, just click "Play Tour" right here anytime!',
          side: 'bottom',
          align: 'end',
        },
      },
    ],
  });

  d.drive();
}

