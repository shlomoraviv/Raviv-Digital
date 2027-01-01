/* ============================================================
   נתוני מרכז ההורדות — המקור היחיד לכל המוצרים (עמוד הבית ומרכז ההורדות)

   מה שמופיע באתר
   short      שם קצר לכרטיס, אם השם המלא ארוך
   brief      משפט קצר לכרטיס ברשימה
   lead       משפט קצר לראש עמוד המוצר
   features   מה המוצר עושה: סמל, כותרת, ואם צריך כמה מילים. t הוא השנייה בסרטון שבה רואים את זה
   steps      הוראות התקנה. dl הוא מספר הקובץ מתוך downloads (0 = הראשון)
   notice     הערה חשובה
   gallery    תמונות. w ו-h הם המידות של הקובץ
   mediaDir   תיקייה באתר שכל סרטון ותמונה שמעלים אליה מופיעים בעמוד המוצר לבד
   downloads  url + file = קובץ להורדה | contact = פתיחת מייל עם הנושא הזה
   price      'paid' = תוכנות בתשלום | 'free' = אפליקציות חינמיות
   paidEdition  מהדורה בתשלום של מוצר חינמי — מוצגת גם בקטגוריית התשלום

   desc, guide, tags, keywords: הטקסט המלא. לא מוצג, החיפוש עובר עליו
   ============================================================ */
var SOFTWARES = [
    {
        id: 'm36-android-15',
        name: 'גרסה כשרה לנגן M36, אנדרואיד\u00a015',
        headline: 'גרסה כשרה אנדרואיד 15!',
        type: 'version',
        kind: 'גרסה לנגן M36',
        tone: 'gold',
        price: 'paid',
        priceText: 'כ־60 ₪',
        showCost: true,
        badge: { text: 'חדש!' },
        short: 'גרסה כשרה לנגן M36',
        brief: 'אנדרואיד 15, ללא אינטרנט וללא ווי פיי.',
        desc: 'גרסה כשרה לגמרי: ללא אינטרנט, ללא ווי פיי, עם אפשרות לחסימת התקנות מלאה וזיהוי פנים מובנה.',
        tags: ['M36', 'אנדרואיד 15', 'כשר'],
        keywords: 'גירסה קושחה נגן כשר סינון wifi wi-fi וויפי android firmware rom',
        iconImg: 'icons/m36-android15.jpg',
        featuresTitle: 'מה בגרסה?',
        features: [
            { icon: 'shield', title: 'גרסה כשרה לגמרי', text: 'ללא אינטרנט, ללא ווי פיי, גם לא בהגדרות המהירות.' },
            { icon: 'lock', title: 'אפשרות לחסימת התקנות מלאה' },
            { icon: 'face', title: 'זיהוי פנים מובנה' },
            { icon: 'mobile', title: 'אנדרואיד 15!' }
        ],
        video: 'media/m36-android15/video.mp4',
        videoPoster: 'media/m36-android15/poster.jpg',
        videoRatio: '9 / 16',
        videoTitle: 'סרטון הדגמה',
        videoNote: 'גרסה 2.2',
        gallery: [
            { src: 'media/m36-android15/1.jpg', alt: 'כל ההגדרות בעברית', w: 810, h: 1440 },
            { src: 'media/m36-android15/2.jpg', alt: 'בלי אינטרנט, בלי Wi-Fi ובלי דפדפן', w: 810, h: 1440 },
            { src: 'media/m36-android15/3.jpg', alt: 'התקנת אפליקציות: חסימה מלאה, סיסמה או התקנה פתוחה', w: 810, h: 1440 },
            { src: 'media/m36-android15/4.jpg', alt: 'התקנה שדורשת סיסמה', w: 810, h: 1440 },
            { src: 'media/m36-android15/5.jpg', alt: 'חסימת התקנות לתמיד, גם אחרי איפוס', w: 810, h: 1440 },
            { src: 'media/m36-android15/6.jpg', alt: 'זיהוי פנים מובנה', w: 810, h: 1440 }
        ],
        mediaDir: 'media/m36-android15',
        phone: '055-401-3321',
        downloads: [
            { label: 'לפרטים ולהזמנה', contact: 'גרסה כשרה לנגן M36, אנדרואיד 15' }
        ]
    },
    {
        id: 'droidi',
        name: 'דרואידי',
        headline: 'הכלי השווה ביותר למפתחים באנדרואיד - דרואידי',
        type: 'app',
        kind: 'אפליקציה לאנדרואיד',
        tone: 'blue',
        price: 'paid',
        priceText: '60 ₪',
        badge: { text: 'חדש!' },
        brief: 'הכלי השווה ביותר למפתחים באנדרואיד.',
        lead: 'מיועדת בעיקר לנגני M36. הכול בתוך האפליקציה.',
        desc: 'הכלי השווה ביותר למפתחים באנדרואיד: החלפת אפליקציות מערכת לכשרות, כתובת בלוטוס, גיבוי, שחזור ועוד.',
        tags: ['אנדרואיד', 'M36', 'Root', 'מפתחים'],
        keywords: 'droidi kosherguard כשר הכשרה סיסטם יו systemui הגדרות בוטלדר bootloader lk bluetooth mac אנימציית אתחול bootanimation לוגו נגן',
        featuresTitle: 'מה האפליקציה עושה?',
        features: [
            { icon: 'swap', title: 'החלפה לאפליקציות כשרות', text: 'הגדרות, SystemUI ומנהל קבצים', t: 14.9 },
            { icon: 'folder', title: 'החלפה מתוך אחסון המכשיר', t: 66.1 },
            { icon: 'bluetooth', title: 'שינוי כתובת בלוטוס', text: 'כולל הגרלת כתובת חדשה', t: 85.3 },
            { icon: 'archive', title: 'מחיקה, גיבוי ושחזור', text: 'של אפליקציות מערכת', t: 105.6 },
            { icon: 'image', title: 'שינוי אנימציית אתחול', text: 'התאמה אוטומטית למכשיר', t: 129.1 },
            { icon: 'unlock', title: 'מחיקת אזהרת בוטלדר', text: 'בלחיצת כפתור', t: 152.5 },
            { icon: 'broom', title: 'ניקוי מקום בסיסטם', t: 166.4 },
            { icon: 'chip', title: 'המרה לאפליקציית מערכת', t: 186.7 }
        ],
        iconImg: 'icons/droidi.jpg',
        video: 'droidi-demo.mp4',
        videoPoster: 'droidi-demo-poster.jpg',
        videoTitle: 'הדגמה מלאה של דרואידי',
        videoNote: 'ההדגמה הופקה בסביבת הדמיה של נגן M36.',
        intro: 'האפליקציה מיועדת בעיקר לנגני M36, ומאפשרת להחליף אפליקציות מערכת מקוריות לגרסאות כשרות. הכול בתוך האפליקציה.',
        requirements: 'דורש Root',
        notice: { title: 'שימו לב!', text: 'אין כל אחריות על השימוש באפליקציה, השימוש הוא על חשבון המשתמש בלבד.' },
        gallery: [
            { src: 'droidi-shot-1.jpg', alt: 'המסך הראשי עם כל הכלים', w: 720, h: 1278 },
            { src: 'droidi-shot-2.jpg', alt: 'החלפה להגדרות כשרות', w: 720, h: 1278 },
            { src: 'droidi-shot-3.jpg', alt: 'שינוי כתובת בלוטוס והגרלת כתובת חדשה', w: 720, h: 1278 },
            { src: 'droidi-shot-4.jpg', alt: 'שחזור אפליקציית מערכת שנמחקה', w: 720, h: 1278 },
            { src: 'droidi-shot-5.jpg', alt: 'התאמת תמונת אתחול למכשיר', w: 720, h: 1278 },
            { src: 'droidi-shot-6.jpg', alt: 'תיקון קובץ LK להסרת אזהרת הבוטלדר', w: 720, h: 1278 },
            { src: 'droidi-shot-7.jpg', alt: 'מסך ההגדרות במצב כהה', w: 720, h: 1278 }
        ],
        downloads: [
            { label: 'לפרטים ולרכישה', contact: 'דרואידי' }
        ]
    },
    {
        id: 'makhshirut',
        name: 'מכשירוט',
        kind: 'תוכנה ל־Windows',
        tone: 'blue',
        keywords: 'mtk בלוטוס סוללה פאסטבוט אייבלוק קיידרואיד קושחה צריבה',
        type: 'software',
        price: 'free',
        flag: true,
        badge: { text: 'תוכנת דגל' },
        brief: 'ניהול ותחזוקה של מכשירי Android, במקום אחד.',
        lead: 'ניהול ותחזוקה של מכשירי Android, במקום אחד.',
        desc: 'תוכנת Windows מקצועית לניהול ותחזוקת מכשירי Android, שמרכזת במקום אחד מאות פעולות וכלי ADB בממשק נוח ומסודר.',
        tags: ['אנדרואיד', 'ADB', 'Root', 'שיתוף מסך', 'MDM'],
        featuresTitle: 'מה התוכנה עושה?',
        features: [
            { icon: 'terminal', title: '400+ פקודות ADB' },
            { icon: 'key', title: 'כלי Root' },
            { icon: 'apps', title: 'ניהול אפליקציות', text: 'התקנה מרובה והסרה' },
            { icon: 'devices', title: 'זיהוי וסריקת המכשיר', text: 'כולל אבחון סוללה' },
            { icon: 'cast', title: 'שיתוף מסך', text: 'בזמן אמת' },
            { icon: 'policy', title: 'פעולות MDM' },
            { icon: 'bluetooth', title: 'פעולות Bluetooth', text: 'כולל שינוי כתובת' },
            { icon: 'ai', title: 'צ\'אט AI' }
        ],
        iconImg: 'icons/makhshirut.jpg',
        gallery: [
            { src: 'makhshirut-shot-1.png', w: 1907, h: 1032 },
            { src: 'makhshirut-shot-2.png', w: 889, h: 743 },
            { src: 'makhshirut-shot-3.png', w: 1002, h: 762 }
        ],
        video: 'makhshirut-demo.mp4',
        videoPoster: 'makhshirut-demo-poster.jpg',
        videoRatio: '24 / 13',
        guide: [
            { type: 'p', text: 'מכשירוט היא תוכנת Windows מקצועית לניהול ותחזוקת מכשירי Android, שמרכזת במקום אחד מאות פעולות וכלי ADB בממשק נוח ומסודר.' },
            { type: 'p', text: 'בין היתר היא כוללת 400+ פקודות ADB, כלי Root, ניהול ומחיקת אפליקציות מערכת, התקנה מרובה של אפליקציות, מידע ואבחון סוללה, סריקת מכשיר, שיתוף מסך בזמן אמת, פעולות MDM וצ\'אט AI.' },
            { type: 'p', text: 'התוכנה מיועדת במיוחד למפתחים, טכנאים ומשתמשים מתקדמים, ומטרתה להפוך פעולות Android מורכבות לפשוטות ומהירות יותר.' },
            { type: 'p', text: '<strong>הפונקציות המרכזיות:</strong>' },
            { type: 'list', items: ['400+ פקודות ADB', 'כלי Root', 'ניהול והסרת אפליקציות', 'התקנה מרובה של APK-ים', 'זיהוי מכשיר אוטומטי', 'שיתוף מסך בזמן אמת', 'סריקה מתקדמת ואבחון סוללה', 'פעולות MDM מתקדמות (אייבלוק וקיידרואיד)', 'פעולות Bluetooth', 'צ\'אט AI', 'הגדרות מתקדמות'] }
        ],
        downloads: [
            { label: 'הורדה חינם', url: 'https://github.com/shlomoraviv/Raviv-Digital/releases/download/makhshirut-v1.2.0/makhshirut-MTK-setup-1.2.0.exe', file: 'makhshirut-MTK-setup-1.2.0.exe', ext: 'EXE', size: '81MB' }
        ]
    },
    {
        id: 'rofesd',
        name: 'RofeSD',
        kind: 'אפליקציה לאנדרואיד',
        tone: 'green',
        keywords: 'רופא sd micro כרטיס זכרון שחזור קבצים תמונות',
        type: 'app',
        price: 'free',
        flag: true,
        badge: { text: 'חדש!' },
        brief: 'שחזור קבצים מכרטיסי זיכרון שלא נפתחים.',
        lead: 'שחזור קבצים מכרטיסי זיכרון שלא נפתחים.',
        desc: 'אפליקציה פשוטה וחינמית לשחזור מידע מכרטיסי זיכרון שדורשים פרמוט או שאינם נפתחים.',
        tags: ['אנדרואיד', 'שחזור מידע', 'כרטיס זיכרון', 'אופליין'],
        featuresTitle: 'מה האפליקציה עושה?',
        features: [
            { icon: 'sd', title: 'סריקת כרטיסים שדורשים פרמוט' },
            { icon: 'unarchive', title: 'חילוץ הקבצים', text: 'בחינם: עד 3GB' },
            { icon: 'restart', title: 'גם אחרי איפוס הכרטיס' },
            { icon: 'nowifi', title: 'ללא חיבור לאינטרנט' },
            { icon: 'key', title: 'עם ובלי Root', text: 'בלי Root: קורא כרטיסים' },
            { icon: 'bolt', title: 'פחות מ־1MB' }
        ],
        iconImg: 'icons/rofesd.jpg',
        gallery: [
            { src: 'rofesd-shot-1.png', w: 334, h: 593 },
            { src: 'rofesd-shot-2.png', w: 332, h: 591 },
            { src: 'rofesd-shot-3.png', w: 328, h: 588 },
            { src: 'rofesd-shot-4.png', w: 340, h: 592 }
        ],
        guide: [
            { type: 'p', text: '<strong>כרטיס הזיכרון דורש פרמוט? לא נפתח?</strong><br>לפני שמוותרים על הקבצים, כדאי לנסות לשחזר אותם.' },
            { type: 'p', text: 'כלים כמו R-Studio מאפשרים שחזור מידע, אך הגרסה החינמית מוגבלת מאוד. קיימים גם מדריכים לשחזור, אך התהליך עלול להיות ארוך ומורכב, ובפרט באנדרואיד.' },
            { type: 'p', text: 'לכן בניתי את RofeSD — אפליקציה פשוטה וחינמית לשחזור מידע מכרטיסי זיכרון.' },
            { type: 'p', text: '<strong>מה האפליקציה מאפשרת?</strong>' },
            { type: 'steps', steps: [
                { n: '◆', title: 'סריקת כרטיסים הדורשים פרמוט', lines: [] },
                { n: '◆', title: 'חילוץ הקבצים לאחר הסריקה', lines: [] },
                { n: '◆', title: 'עבודה מלאה ללא חיבור לאינטרנט', lines: [] },
                { n: '◆', title: 'תמיכה במכשירים עם ובלי Root', lines: [] },
                { n: '◆', title: 'גודל של פחות מ־1MB', lines: [] }
            ] },
            { type: 'p', text: 'במכשיר ללא Root יש להשתמש בקורא כרטיסים או במתאם מתאים. במכשיר עם Root ניתן לחבר את הכרטיס ישירות.' },
            { type: 'p', text: 'האפליקציה מיועדת גם למקרים שבהם הכרטיס אינו נפתח במחשב או לאחר איפוס הכרטיס.' },
            { type: 'p', text: 'הגרסה החינמית מוגבלת לחילוץ של עד 3GB. ניתן לרכוש אצלי גרסה מלאה ללא מגבלת חילוץ.' }
        ],
        downloads: [
            { label: 'הורדה חינם', url: 'RofeSD-1.2.0.apk', file: 'RofeSD-1.2.0.apk', ext: 'APK', size: '0.8MB' }
        ],
        paidEdition: {
            name: 'RofeSD, הגרסה המלאה',
            badge: { text: 'הגרסה המלאה' },
            brief: 'שחזור קבצים, ללא מגבלת חילוץ.',
            desc: 'שחזור מידע מכרטיסי זיכרון שדורשים פרמוט או שאינם נפתחים, ללא מגבלת חילוץ.',
            features: [
                { icon: 'unarchive', title: 'חילוץ ללא מגבלה', text: 'במקום 3GB בחינם' },
                { icon: 'nowifi', title: 'ללא חיבור לאינטרנט' },
                { icon: 'key', title: 'עם ובלי Root' }
            ],
            cta: { label: 'לרכישת הגרסה המלאה', contact: 'רכישת הגרסה המלאה של RofeSD' }
        }
    },
    {
        id: 'business-guide',
        name: 'מדריך העסקים - נקודות עניין ללא אינטרנט!',
        kind: 'אפליקציה לאנדרואיד',
        tone: 'green',
        type: 'app',
        price: 'free',
        brief: 'מעל 40,000 עסקים ומוסדות, ללא אינטרנט.',
        lead: 'עסקים ונקודות עניין, לגמרי ללא אינטרנט.',
        desc: 'מדריך עסקים ונקודות עניין חכם הפועל אופליין באופן מלא וללא חיבור לאינטרנט. האפליקציה כוללת מאגר מסונן ומותאם לציבור החרדי של מעל 40,000 עסקים ומוסדות ב-20 ערים, עם מנוע חיפוש מהיר המבין שגיאות כתיב וניסוחים חופשיים, מפה מקומית, וממשק נוח בעברית (RTL) במצב בהיר וכהה! חינם לגמרי!',
        tags: ['אופליין', 'עסקים', 'נקודות עניין', 'מפה מקומית', 'חיפוש חכם', 'חינם'],
        featuresTitle: 'מה יש באפליקציה?',
        features: [
            { icon: 'store', title: 'מעל 40,000 עסקים ומוסדות' },
            { icon: 'city', title: '20 ערים' },
            { icon: 'verified', title: 'מאגר מסונן לציבור החרדי' },
            { icon: 'find', title: 'חיפוש שמבין שגיאות כתיב' },
            { icon: 'map', title: 'מפה מקומית' },
            { icon: 'night', title: 'מצב בהיר וכהה' }
        ],
        iconImg: 'icons/business-guide.jpg',
        downloads: [
            { label: 'הורדת האפליקציה', url: 'nekudot-iniyan.apk', file: 'nekudot-iniyan.apk', ext: 'APK', size: '12MB' }
        ]
    },
    {
        id: 'android-tool-pro',
        name: 'Android Tool Pro',
        kind: 'תוכנה למפתחים',
        tone: 'sky',
        keywords: 'firmware extraction אנדרואיד',
        type: 'software',
        price: 'paid',
        brief: 'שאיבת גרסה מלאה, גיבויים וניהול קבצי מערכת.',
        lead: 'כלי למפתחי אנדרואיד.',
        desc: 'כלי למפתחים לשאיבת גרסה מלאה (Firmware Extraction), גיבויים וניהול קבצי מערכת ברמה הגבוהה ביותר.',
        tags: ['שאיבת קושחה', 'גיבויים', 'מפתחים'],
        featuresTitle: 'מה התוכנה עושה?',
        features: [
            { icon: 'download', title: 'שאיבת גרסה מלאה', text: 'בלחיצת כפתור' },
            { icon: 'archive', title: 'גיבויים' },
            { icon: 'files', title: 'ניהול קבצי מערכת' }
        ],
        iconImg: 'icons/android-tool-pro.jpg',
        guide: [
            { type: 'p', text: 'שלום חברים, במשך הרבה זמן פיתחתי תוכנה שתעזור לנו בתור מפתחי אנדרואיד במקום לשאוב ידני בלחיצת כפתור.' },
            { type: 'p', text: 'כל הפרויקטים שלי היו חינמיים לגמרי אבל בגלל שזה ברמה אחרת אני צריך לכסות את העלויות הגבוהות אז אני לוקח תשלום סמלי.' }
        ],
        downloads: [
            { label: 'לפרטים נוספים והצעת מחיר', contact: 'Android Tool Pro' }
        ]
    },
    {
        id: 'google-translate-offline',
        name: 'גוגל טרנסלייט ללא אינטרנט',
        kind: 'אפליקציה לאנדרואיד',
        tone: 'sky',
        keywords: 'google translate תרגום תירגום גוגל תרגם',
        type: 'app',
        price: 'free',
        brief: 'תרגום תמונות וטקסט, בלי אינטרנט.',
        lead: 'תרגום תמונות וטקסט, בלי אינטרנט.',
        desc: 'תרגום תמונות אופליין — ערכת מדריך מלא עם קבצי שפה: אידיש, ערבית ואנגלית ← עברית.',
        tags: ['תרגום תמונות', 'אופליין', 'אידיש', 'ערבית', 'אנגלית'],
        featuresTitle: 'מה האפליקציה עושה?',
        features: [
            { icon: 'translate', title: 'אידיש, ערבית ואנגלית', text: 'לעברית' },
            { icon: 'image', title: 'תרגום תמונות', text: 'משפה זרה לעברית' },
            { icon: 'text', title: 'תרגום טקסט', text: 'לשני הכיוונים' },
            { icon: 'nowifi', title: 'בלי אינטרנט' }
        ],
        iconImg: 'icons/google-translate-offline.jpg',
        gallery: [
            { src: 'translate-shot-1.png', w: 640, h: 1136 },
            { src: 'translate-shot-2.png', w: 640, h: 1136 }
        ],
        guide: [
            { type: 'p', text: '<strong>הרבה משתמשים בקשו גוגל טרנסלייט ללא אינטרנט — ערכתי כמה קבצים, והנה המדריך המלא:</strong>' },
            { type: 'p', text: '<strong>שפות נתמכות:</strong>' },
            { type: 'list', items: ['אידיש ← עברית', 'ערבית ← עברית', 'אנגלית ← עברית'] },
            { type: 'p', text: 'בטקסט ניתן לתרגם גם מעברית לשפות האחרות.<br>בתמונות ניתן לתרגם משפה זרה לעברית בלבד.' },
            { type: 'steps', steps: [
                {
                    n: 1,
                    title: 'התקנת האפליקציה',
                    lines: ['מורידים את קובץ ההתקנה, מחלצים ומתקינים את האפליקציה.', 'לאחר מכן נותנים לה הרשאת גישה לקבצים דרך הגדרות המכשיר.']
                },
                {
                    n: 2,
                    title: 'העתקת התיקייה',
                    lines: ['מחלצים את תיקיית השפות המצורפת ומעתיקים את כל התיקייה לאחסון הפנימי של המכשיר.', 'התיקייה זמינה בכפתור «תיקיית השפות».']
                },
                {
                    n: 3,
                    title: 'הפעלת הקבצים',
                    lines: ['פותחים את האפליקציה שהתקנו בשלב הראשון ולוחצים על Copy.', 'ממתינים עד שמופיעה הודעת הצלחה — התהליך אורך בדרך כלל כ־20 שניות.']
                },
                {
                    n: 4,
                    title: 'התקנת Google Translate',
                    lines: ['חוזרים למנהל הקבצים ומתקינים את Google Translate מהכפתור «הורדת Google Translate».', 'לאחר סיום התהליך יהיה לכם תרגום תמונות באמצעות Google Translate — גם בלי אינטרנט!']
                }
            ] }
        ],
        steps: [
            { title: 'התקנת האפליקציה', text: 'מחלצים, מתקינים ומאשרים גישה לקבצים.', dl: 0 },
            { title: 'העתקת תיקיית השפות', text: 'מחלצים ומעתיקים לאחסון הפנימי.', dl: 1 },
            { title: 'הפעלת הקבצים', text: 'פותחים את האפליקציה, לוחצים Copy וממתינים כ־20 שניות.' },
            { title: 'התקנת Google Translate', text: 'מתקינים, והתרגום עובד בלי אינטרנט.', dl: 2 }
        ],
        downloads: [
            { label: 'הורדה', url: 'https://mitmachim.top/assets/uploads/files/1754813545237-0d6b2b0b-d873-44e8-a66f-63ad115c0724-%D7%94%D7%A2%D7%AA%D7%A7.rar', external: true, ext: 'RAR' },
            { label: 'תיקיית השפות', url: 'https://drive.google.com/file/d/1uXn46XVvK7Uq2Np_Ked9DYuUvA5kezKe/view', external: true, icon: 'folder' },
            { label: 'הורדה', url: 'translate_6.49.0.485157701.1-release.apk', file: 'translate_6.49.0.485157701.1-release.apk', ext: 'APK', size: '39MB' }
        ]
    },
    {
        id: 'dislike-alert',
        name: 'מזהיר דיסלייק',
        kind: 'תוסף לדפדפן',
        tone: 'rose',
        keywords: 'dislike דיסלייקים מתמחים',
        type: 'extension',
        price: 'free',
        brief: 'מבקש אישור לפני "דיס" בפורומים.',
        lead: 'מונע "דיס" בטעות בפורומים.',
        desc: 'תוסף שמונע סימוני "דיס" בטעות בפורומים — מציג חלונית אזהרה ומבקש אישור לפני שליחת הדיס.',
        tags: ['אזהרה לפני דיס', 'פורומים', 'מניעת לחיצות בטעות'],
        featuresTitle: 'מה התוסף עושה?',
        features: [
            { icon: 'tap', title: 'חלונית אישור', text: 'לפני כל דיס' },
            { icon: 'block', title: 'מונע לחיצה בטעות' },
            { icon: 'balance', title: 'לא משנה את הדירוג' },
            { icon: 'bolt', title: 'פשוט וקליל' }
        ],
        iconImg: 'icons/dislike-alert.jpg',
        gallery: [
            { src: 'dislike-shot-1.png', w: 648, h: 574 }
        ],
        guide: [
            { type: 'p', text: 'התוסף נועד למנוע סימוני "דיס" שנלחצו בטעות בפורום. בעת לחיצה על כפתור הדיס, התוסף מציג חלונית אזהרה קצרה ומבקש לאשר את הפעולה לפני שהיא מתבצעת.' },
            { type: 'p', text: 'הרעיון נולד בעקבות מקרים שבהם לחיצה על הדיס התבצעה בטעות, במיוחד במכשירי Android שבהם כפתורי הפעולות קרובים יחסית זה לזה.' },
            { type: 'p', text: 'התוסף פשוט, קליל ואינו משנה את אופן הפעולה של מערכת הדירוג — הוא רק מוסיף שלב אישור קטן לפני שליחת הדיס, כדי לצמצם לחיצות שגויות.' }
        ],
        downloads: [
            { label: 'הורדת התוסף', url: 'https://mitmachim.top/assets/uploads/files/1775515245844-matmachim-dislike-extension-1.zip', external: true, ext: 'ZIP' }
        ]
    },
    {
        id: 'quicknote-genius',
        name: 'QuickNote Genius',
        kind: 'תוכנה ל־Windows',
        tone: 'violet',
        keywords: 'קוויק נוט פתק',
        type: 'software',
        price: 'free',
        brief: 'פתקים ותזכורות בסגנון מחברת.',
        lead: 'פתקים ותזכורות בסגנון מחברת.',
        desc: 'תוכנה קטנה ומהירה לפתקים ותזכורות בסגנון מחברת — נפתחת בצד המסך בלי להפריע לעבודה.',
        tags: ['פתקים', 'תזכורות', 'מחברת דיגיטלית', 'Windows'],
        featuresTitle: 'מה התוכנה עושה?',
        features: [
            { icon: 'side', title: 'חלון צר בצד המסך' },
            { icon: 'note', title: 'שורות כמו במחברת' },
            { icon: 'alarm', title: 'תזכורות', text: 'גם כשהתוכנה סגורה' },
            { icon: 'music', title: 'צליל או שיר לבחירה' },
            { icon: 'keyboard', title: 'Ctrl + Shift + Q', text: 'פתיחה מכל מקום' },
            { icon: 'checklist', title: 'רשימת מטלות או פנקס' },
            { icon: 'night', title: 'מצב כהה ובהיר' },
            { icon: 'folder', title: 'כל הפתקים בתיקייה אחת' }
        ],
        iconImg: 'icons/quicknote-genius.jpg',
        gallery: [
            { src: 'quicknote-shot-2.png', w: 374, h: 697 },
            { src: 'quicknote-shot-1.png', w: 367, h: 690 }
        ],
        guide: [
            { type: 'p', text: 'אחרי הרבה זמן שחיפשתי תוכנה פשוטה לכתיבה מהירה, שלא תפריע לי באמצע העבודה, החלטתי לפתח אחת בעצמי. ככה נולדה <strong>QuickNote Genius</strong> — תוכנה קטנה, מהירה ונוחה לפתקים ותזכורות.' },
            { type: 'p', text: '<strong>אז מה מיוחד בה?</strong>' },
            { type: 'steps', steps: [
                {
                    n: '◆',
                    title: 'עיצוב של "רבע מסך"',
                    lines: ['החלון צר וגבוה ונפתח בצד המסך, כך שאפשר להשאיר אותו פתוח בלי שיסתיר את מה שעובדים עליו.']
                },
                {
                    n: '◆',
                    title: 'כתיבה כמו במחברת',
                    lines: ['הפתקים מוצגים עם שורות, כך שהתחושה יותר דומה לכתיבה במחברת ופחות למסמך Word.']
                },
                {
                    n: '◆',
                    title: 'תזכורות',
                    lines: ['אפשר להגדיר לכל פתק תזכורת, כולל צליל או שיר לבחירה ומשך זמן הצלצול.', 'התזכורת יכולה להופיע גם כשהתוכנה סגורה, והתוכנה תיפתח אוטומטית בזמן שנקבע.']
                },
                {
                    n: '◆',
                    title: 'קיצור מקשים',
                    lines: ['לחיצה על <strong dir="ltr">Ctrl + Shift + Q</strong> פותחת את התוכנה מכל מקום, גם כשהיא סגורה.']
                }
            ] },
            { type: 'p', text: '<strong>למה לא פשוט להשתמש ב-Word?</strong>' },
            { type: 'p', text: 'Word מיועד למסמכים, ולכן כשפותחים אותו מקבלים סביבת עבודה גדולה שתופסת את המסך. QuickNote Genius נועדה לדברים הקטנים — לרשום משהו תוך כדי עבודה, לימודים או אפילו משחק, בלי לצאת ממה שעושים. פותחים, כותבים, סוגרים וממשיכים.' },
            { type: 'p', text: '<strong>פונקציות מיוחדות:</strong>' },
            { type: 'list', items: ['עיצוב חדש בסגנון מחברת דיגיטלית', 'אפשרות לבחור צליל אישי מתוך המחשב', 'בחירת משך הצלצול של התזכורת', 'תזכורות שעובדות גם כשהתוכנה סגורה', 'פתיחה אוטומטית של התוכנה בזמן התזכורת', 'מצב כהה ובהיר', 'הסברים על הפונקציות השונות', 'כפתור לפתיחת התיקייה שבה נשמרים כל הפתקים', 'שני סוגי פתקים: רשימת מטלות ופנקס רגיל'] }
        ],
        downloads: [
            { label: 'הורדת QuickNote Genius', url: 'quicknote-genius-setup-v14.exe', file: 'QuickNote-Genius-Setup-v14.exe', ext: 'EXE', size: '1.9MB' }
        ]
    },
    {
        id: 'adb-fastboot-pro',
        name: 'ADB & Fastboot Pro — צריבת לוגו',
        kind: 'תוכנה ל־Windows',
        tone: 'violet',
        keywords: 'תמונת אתחול לוגו פאסטבוט logo.bin',
        type: 'software',
        price: 'free',
        brief: 'צריבת תמונת אתחול לאנדרואיד מהמחשב.',
        lead: 'החלפת תמונת האתחול מהמחשב.',
        desc: 'כלי פשוט לצריבת תמונת אתחול (logo.bin) לאנדרואיד מהמחשב, במספר פעולות בלבד.',
        tags: ['צריבת לוגו', 'Fastboot', 'Bootloader', 'MTK'],
        featuresTitle: 'מה התוכנה עושה?',
        features: [
            { icon: 'usb', title: 'התקנת ובדיקת דרייברים' },
            { icon: 'bolt', title: 'מעבר למצב Fastboot' },
            { icon: 'unlock', title: 'פתיחת Bootloader' },
            { icon: 'upload', title: 'טעינת קובץ logo.bin' },
            { icon: 'image', title: 'צריבת תמונת האתחול' },
            { icon: 'restart', title: 'הפעלה מחדש' }
        ],
        iconImg: 'icons/adb-fastboot-pro.jpg',
        gallery: [
            { src: 'adbfastboot-shot-1.png', w: 480, h: 972 }
        ],
        notice: { title: 'חשוב:', text: 'נדרש Bootloader פתוח. הפתיחה עלולה לאפס את המכשיר לחלוטין.' },
        guide: [
            { type: 'p', text: 'בניתי תוכנה קטנה ופשוטה שמאפשרת להחליף את תמונת האתחול במכשיר באמצעות מספר פעולות בלבד, ללא צורך במדריכים מורכבים.' },
            { type: 'p', text: '<strong>התוכנה כוללת:</strong>' },
            { type: 'list', items: ['התקנת ובדיקת דרייברים', 'מעבר למצב Fastboot', 'פתיחת Bootloader', 'טעינת קובץ logo.bin', 'צריבת תמונת האתחול', 'הפעלה מחדש'] },
            { type: 'p', text: 'התוכנה שוקלת כ־14MB ומתאימה למי שמחפש דרך פשוטה ונוחה לבצע את התהליך מהמחשב.' },
            { type: 'p', text: '<span class="notice-box notice-box--alert"><strong>חשוב:</strong> נדרש Bootloader פתוח לצורך הצריבה. שימו לב: פתיחת Bootloader עלולה לאפס את המכשיר לחלוטין.</span>' }
        ],
        downloads: [
            { label: 'הורדת התוכנה', url: 'shlomo-tool-setup.exe', file: 'shlomo_tool_setup.exe', ext: 'EXE', size: '14MB' }
        ]
    },
    {
        id: 'yad2-highlighter',
        name: 'הדגשת מודעות יד 2',
        kind: 'תוסף ל־Chrome',
        tone: 'gold',
        keywords: 'yad2 יד2 היילייטר דירות',
        type: 'extension',
        price: 'free',
        brief: 'מדגיש מודעות שכבר נקראו ביד 2.',
        lead: 'מדגיש מודעות שכבר נקראו ביד 2.',
        desc: 'תוסף שמדגיש מודעות שכבר נקראו ביד 2, מסיר ממומנים ושולח למייל מודעות שתואמות לקריטריונים.',
        tags: ['הדגשת נקראו', 'הסרת ממומנים', 'התראות מייל', 'יד 2'],
        featuresTitle: 'מה התוסף עושה?',
        features: [
            { icon: 'marker', title: 'הדגשת מודעות שנקראו' },
            { icon: 'palette', title: 'צבע אישי או סימון V' },
            { icon: 'block', title: 'הסרת מודעות ממומנות' },
            { icon: 'mail', title: 'מודעות מתאימות למייל' }
        ],
        iconImg: 'icons/yad2-highlighter.jpg',
        gallery: [
            { src: 'yad2-shot-4.png', w: 825, h: 861 },
            { src: 'yad2-shot-2.png', w: 346, h: 562 },
            { src: 'yad2-shot-1.png', w: 706, h: 919 },
            { src: 'yad2-shot-3.png', w: 841, h: 926 }
        ],
        guide: [
            { type: 'p', text: 'מכירים את זה בחיפוש ביד 2 — נכנסים כמה וכמה פעמים אחרי אותה מודעה? בשביל זה בניתי תוסף להצגת מודעות שנקראו בהדגשה.' },
            { type: 'p', text: 'אפשר להדגיש בצבע מותאם אישית את המודעה, או לסמן V ליד מודעות שנקראו. בנוסף התוסף מוחק פרסומות ממומנות, וקיימת גם אפשרות לשליחת מודעות התואמות לקריטריונים שנבחרו למייל.' },
            { type: 'p', text: '<strong>התקנה:</strong>' },
            { type: 'steps', steps: [
                { n: 1, title: 'חילוץ', lines: ['חלצו את קובץ ה־ZIP לתיקייה.'] },
                { n: 2, title: 'פתיחת עמוד התוספים', lines: ['פתחו בדפדפן את <strong dir="ltr">chrome://extensions</strong>.'] },
                { n: 3, title: 'מצב מפתח', lines: ['הפעילו מצב מפתח (Developer mode).'] },
                { n: 4, title: 'טעינת התוסף', lines: ['לחצו על טען תוסף שנפרס (Load unpacked) ובחרו את התיקייה שחילצתם.'] },
                { n: 5, title: 'סיום', lines: ['התוסף יתווסף לרשימת התוספים ויהיה זמין מסרגל הכלים.'] }
            ] }
        ],
        steps: [
            { title: 'חילוץ', text: 'מחלצים את קובץ ה־ZIP.' },
            { title: 'עמוד התוספים', text: 'פותחים <strong dir="ltr">chrome://extensions</strong>' },
            { title: 'מצב מפתח', text: 'מפעילים Developer mode.' },
            { title: 'טעינה', text: 'לוחצים Load unpacked ובוחרים את התיקייה.' },
            { title: 'מוכן', text: 'התוסף בסרגל הכלים.' }
        ],
        downloads: [
            { label: 'הורדת התוסף', url: 'yad2-highlighter-v1.5.2.zip', file: 'yad2-highlighter-v1.5.2.zip', ext: 'ZIP', size: '0.1MB' }
        ]
    },
    {
        id: 'spellcheck',
        name: 'תיקון שגיאות כתיב',
        kind: 'תוסף ל־Chrome',
        tone: 'rose',
        keywords: 'איות מתמחים טופ gmail הגהה',
        type: 'extension',
        price: 'free',
        brief: 'בודק שגיאות כתיב לפני השליחה, בעזרת AI.',
        lead: 'בודק שגיאות כתיב לפני השליחה, בעזרת AI.',
        desc: 'תוסף לבדיקת שגיאות כתיב בעזרת AI במייל/פורומים — בודק אוטומטית את ההודעה לפני שליחה ומציע תיקונים.',
        tags: ['בדיקת כתיב', 'AI', 'מייל', 'פורומים', 'Gemini'],
        featuresTitle: 'מה התוסף עושה?',
        features: [
            { icon: 'spell', title: 'בדיקה אוטומטית לפני שליחה' },
            { icon: 'idea', title: 'מציע תיקון בחלונית' },
            { icon: 'rule', title: 'מתקנים, שולחים או מבטלים' },
            { icon: 'forum', title: 'במייל ובפורומים' }
        ],
        iconImg: 'icons/spellcheck.jpg',
        gallery: [
            { src: 'spellcheck-shot-1.png', w: 657, h: 919 },
            { src: 'spellcheck-shot-2.png', w: 622, h: 468 }
        ],
        guide: [
            { type: 'p', text: 'פיתחתי תוסף Chrome פשוט ונוח לבדיקת שגיאות כתיב לפני שליחת הודעות.' },
            { type: 'p', text: 'התוסף פועל באופן אוטומטי בעת לחיצה על כפתור השליחה ובודק את תוכן ההודעה:' },
            { type: 'list', items: ['כאשר לא נמצאו שגיאות כתיב, ההודעה נשלחת באופן מיידי.', 'כאשר נמצאו שגיאות, מוצגת חלונית ובה המילה השגויה והתיקון המוצע.', 'המשתמש יכול לבחור בין תיקון ושליחה, שליחה ללא שינוי או ביטול השליחה.'] },
            { type: 'p', text: 'התוסף עובד גם במייל וגם בפורומים כמו מתמחים טופ, ניתן להוסיף בהגדרות אתרים חדשים.' },
            { type: 'steps', steps: [
                {
                    n: 1,
                    title: 'הורדת התוסף',
                    lines: ['לוחצים על כפתור «הורדת התוסף» ומחלצים את קובץ ה־ZIP לתיקייה.']
                },
                {
                    n: 2,
                    title: 'פתיחת עמוד התוספים',
                    lines: ['פותחים בדפדפן את <strong dir="ltr">chrome://extensions</strong>.']
                },
                {
                    n: 3,
                    title: 'מצב מפתח',
                    lines: ['מפעילים את המתג «מצב מפתח» (Developer mode) בפינה העליונה.']
                },
                {
                    n: 4,
                    title: 'טעינת התוסף',
                    lines: ['לוחצים «טעינת תוסף לא ארוז» (Load unpacked) ובוחרים את התיקייה שחילצו.']
                },
                {
                    n: 5,
                    title: 'הגדרת מפתח AI',
                    lines: ['פותחים את הגדרות התוסף, מזינים מפתח Gemini API חינמי מ־Google AI Studio ולוחצים שמירה.', 'מפעילים את האתרים הרצויים (Gmail, מתמחים טופ) או מוסיפים אתרים חדשים.']
                }
            ] }
        ],
        steps: [
            { title: 'הורדה וחילוץ', text: 'מחלצים את קובץ ה־ZIP.' },
            { title: 'עמוד התוספים', text: 'פותחים <strong dir="ltr">chrome://extensions</strong>' },
            { title: 'מצב מפתח', text: 'מפעילים Developer mode.' },
            { title: 'טעינה', text: 'לוחצים Load unpacked ובוחרים את התיקייה.' },
            { title: 'מפתח AI', text: 'מזינים מפתח Gemini חינמי מ־Google AI Studio.' }
        ],
        downloads: [
            { label: 'הורדת התוסף', url: 'raviv-spellcheck-extension-3.zip', file: 'raviv-spellcheck-extension-3.zip', ext: 'ZIP', size: '36KB' }
        ]
    },
    {
        id: 'mitmachim-offline',
        name: 'מתמחים טופ אופליין',
        kind: 'אפליקציה',
        tone: 'sky',
        keywords: 'mitmachim top offline',
        type: 'app',
        price: 'free',
        brief: 'פורום מתמחים טופ, בלי אינטרנט.',
        lead: 'פורום מתמחים טופ, בלי אינטרנט.',
        desc: 'אפליקציה לצפייה בתוכן פורום מתמחים טופ באופן אופליין לחלוטין — קריאת דיונים, מאמרים והודעות בלי חיבור לאינטרנט.',
        tags: ['אופליין', 'פורום', 'מתמחים טופ', 'קריאה'],
        featuresTitle: 'מה יש באפליקציה?',
        features: [
            { icon: 'article', title: 'דיונים ומאמרים' },
            { icon: 'campaign', title: 'הודעות מערכת' },
            { icon: 'find', title: 'קטגוריות וחיפוש' },
            { icon: 'nowifi', title: 'בלי אינטרנט' }
        ],
        iconImg: 'icons/mitmachim-offline.jpg',
        gallery: [
            { src: 'mitmachim-shot-main.jpg', w: 658, h: 1190 },
            { src: 'mitmachim-shot-2.png', w: 1102, h: 1960 }
        ],
        guide: [
            { type: 'p', text: 'אפליקציה לצפייה בתוכן פורום מתמחים טופ באופן אופליין לחלוטין — חינמית.' },
            { type: 'p', text: 'ניתן לקרוא דיונים, מאמרים והודעות מערכת בלי חיבור לאינטרנט, עם ניווט נוח לפי קטגוריות וחיפוש.' }
        ]
    },
    {
        id: 'flashlight',
        name: 'הפנס',
        kind: 'אפליקציה לאנדרואיד',
        tone: 'blue',
        keywords: 'flashlight פלאש תאורה',
        type: 'app',
        price: 'free',
        brief: 'פנס פשוט ונוח, במיוחד ל־M36.',
        lead: 'פנס פשוט ונוח, במיוחד ל־M36.',
        desc: 'אפליקציית פנס פשוטה ונוחה, שפותחה במיוחד עבור M36, עם הפעלה באמצעות ניעור, כפתור המצלמה, אריח מהיר, טיימר, SOS ועוד — ללא Root.',
        tags: ['ניעור', 'כפתור המצלמה', 'אריח מהיר', 'טיימר', 'SOS'],
        featuresTitle: 'מה האפליקציה עושה?',
        features: [
            { icon: 'shake', title: 'הדלקה בניעור', text: 'עם רגישות מתכווננת' },
            { icon: 'camera', title: 'כפתור המצלמה ב־M36' },
            { icon: 'tiles', title: 'אריח מהיר' },
            { icon: 'timer', title: 'טיימר לכיבוי אוטומטי' },
            { icon: 'sos', title: 'מצב SOS' },
            { icon: 'nokey', title: 'ללא Root' }
        ],
        iconImg: 'icons/flashlight.jpg',
        gallery: [
            { src: 'flashlight-shot-1.png', w: 366, h: 643 }
        ],
        notice: { title: 'חשוב לדעת:', text: 'להפעלה בכפתור המצלמה צריך לאשר הרשאת נגישות.' },
        guide: [
            { type: 'p', text: '<span class="notice-box">פיתחתי, במיוחד עבור מכשיר <strong>M36</strong>, אפליקציית פנס פשוטה, נוחה ויעילה, הכוללת מגוון פונקציות שימושיות — <strong>ללא צורך בהרשאות Root</strong>.</span>' },
            { type: 'p', text: '<strong>ממשק נקי ונוח</strong>, עם אפשרות להדליק את הפנס במהירות בלחיצה על כפתור המצלמה.' },
            { type: 'p', text: '<strong>מה האפליקציה כוללת?</strong>' },
            { type: 'steps', steps: [
                { n: '◆', title: 'הפעלה וכיבוי באמצעות ניעור', lines: ['ניעור המכשיר מדליק ומכבה את הפנס — עם אפשרות להתאים את רגישות הניעור.'] },
                { n: '◆', title: 'כפתור המצלמה ב-M36', lines: ['הפעלה וכיבוי של הפנס בלחיצה על כפתור המצלמה — ללא Root.'] },
                { n: '◆', title: 'אריח מהיר', lines: ['הוספת הפנס לאריחים המהירים של מערכת Android.'] },
                { n: '◆', title: 'טיימר לכיבוי אוטומטי', lines: ['קביעת משך זמן שהפנס יישאר דלוק — וכיבוי אוטומטי בסיומו.'] },
                { n: '◆', title: 'מצב SOS', lines: ['מצב חירום מהבהב, לזיהוי מהיר בשעת הצורך.'] },
                { n: '◆', title: 'פונקציות שימושיות נוספות', lines: [] },
                { n: '◆', title: 'ממשק פשוט, נקי ונוח לשימוש', lines: [] }
            ] },
            { type: 'p', text: '<span class="notice-box notice-box--gold"><strong>הפונקציה השימושית ביותר מבחינתי:</strong><br>היכולת להפעיל את הפנס בלחיצה על כפתור המצלמה — פתרון מהיר ונוח במיוחד, שמאפשר להדליק את הפנס בלי לפתוח את האפליקציה או לחפש את הפנס בתפריטים.</span>' },
            { type: 'p', text: '<span class="notice-box notice-box--alert"><strong>חשוב לדעת:</strong><br>כדי לאפשר את הפעלת הפנס באמצעות כפתור המצלמה, יש לאשר לאפליקציה הרשאת נגישות. הרשאה זו נדרשת כדי שהאפליקציה תוכל לזהות את הלחיצה על הכפתור ולהפעיל את הפנס בהתאם.</span>' }
        ],
        downloads: [
            { label: 'הורדת האפליקציה', url: 'Flashlight-1.2.apk', file: 'Flashlight-1.2.apk', ext: 'APK', size: '82KB' }
        ]
    }
];
