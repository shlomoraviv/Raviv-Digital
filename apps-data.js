/* נתוני מרכז ההורדות והאפליקציות — מקור משותף לעמוד הבית ולעמוד האפליקציות */
var SOFTWARES = [
    {
        name: 'מכשירוט',
        type: 'software',
        price: 'free',
        flag: true,
        badge: { text: 'תוכנת דגל', class: 'bg-cyan-600' },
        desc: 'תוכנת Windows מקצועית לניהול ותחזוקת מכשירי Android, שמרכזת במקום אחד מאות פעולות וכלי ADB בממשק נוח ומסודר.',
        tags: ['אנדרואיד', 'ADB', 'Root', 'שיתוף מסך', 'MDM'],
        icon: 'fa-gears',
        iconImg: 'icon-makhshirut.png',
        color: 'cyan',
        gallery: ['makhshirut-shot-1.png', 'makhshirut-shot-2.png', 'makhshirut-shot-3.png'],
        video: 'makhshirut-demo.mp4',
        guide: [
            { type: 'p', text: 'מכשירוט היא תוכנת Windows מקצועית לניהול ותחזוקת מכשירי Android, שמרכזת במקום אחד מאות פעולות וכלי ADB בממשק נוח ומסודר.' },
            { type: 'p', text: 'בין היתר היא כוללת 400+ פקודות ADB, כלי Root, ניהול ומחיקת אפליקציות מערכת, התקנה מרובה של אפליקציות, מידע ואבחון סוללה, סריקת מכשיר, שיתוף מסך בזמן אמת, פעולות MDM וצ\'אט AI.' },
            { type: 'p', text: 'התוכנה מיועדת במיוחד למפתחים, טכנאים ומשתמשים מתקדמים, ומטרתה להפוך פעולות Android מורכבות לפשוטות ומהירות יותר.' },
            { type: 'p', text: '<strong>הפונקציות המרכזיות:</strong>' },
            { type: 'p', text: '• 400+ פקודות ADB · כלי Root · ניהול והסרת אפליקציות · התקנה מרובה של APK-ים · זיהוי מכשיר אוטומטי · שיתוף מסך בזמן אמת · סריקה מתקדמת ואבחון סוללה · פעולות MDM מתקדמות (אייבלוק וקיידרואיד) · פעולות Bluetooth · צ\'אט AI · הגדרות מתקדמות' }
        ],
        downloads: [
            { label: 'הורדה חינם', action: 'downloadMakhshirut()', icon: 'fa-download' }
        ]
    },
    {
        name: 'RofeSD',
        type: 'app',
        price: 'partial',
        flag: true,
        badge: { text: 'חדש!', class: 'bg-emerald-600' },
        desc: 'אפליקציה פשוטה וחינמית לשחזור מידע מכרטיסי זיכרון שדורשים פרמוט או שאינם נפתחים.',
        tags: ['אנדרואיד', 'שחזור מידע', 'כרטיס זיכרון', 'אופליין'],
        icon: 'fa-microchip',
        iconImg: 'icon-rofesd.png',
        color: 'emerald',
        gallery: ['rofesd-shot-1.png', 'rofesd-shot-2.png', 'rofesd-shot-3.png', 'rofesd-shot-4.png'],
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
            { label: 'הורדה חינם', action: 'downloadRofeSD()', icon: 'fa-download' },
            { label: 'לרכישת הגרסה המלאה', url: 'https://mail.google.com/mail/u/0/?fs=1&to=0556798858b@gmail.com&tf=cm', icon: 'fa-envelope' }
        ]
    },
    {
        name: 'מדריך העסקים - נקודות עניין ללא אינטרנט!',
        type: 'app',
        price: 'free',
        desc: 'מדריך עסקים ונקודות עניין חכם הפועל אופליין באופן מלא וללא חיבור לאינטרנט. האפליקציה כוללת מאגר מסונן ומותאם לציבור החרדי של מעל 40,000 עסקים ומוסדות ב-20 ערים, עם מנוע חיפוש מהיר המבין שגיאות כתיב וניסוחים חופשיים, מפה מקומית, וממשק נוח בעברית (RTL) במצב בהיר וכהה! חינם לגמרי!',
        tags: ['אופליין', 'עסקים', 'נקודות עניין', 'מפה מקומית', 'חיפוש חכם', 'חינם'],
        icon: 'fa-map-location-dot',
        iconImg: 'icon-business-guide.png',
        color: 'teal',
        downloads: [
            { label: 'הורדת האפליקציה (APK)', url: 'nekudot-iniyan.apk', icon: 'fa-download' }
        ]
    },
    {
        name: 'Android Tool Pro',
        type: 'software',
        price: 'paid',
        desc: 'כלי למפתחים לשאיבת גרסה מלאה (Firmware Extraction), גיבויים וניהול קבצי מערכת ברמה הגבוהה ביותר.',
        tags: ['שאיבת קושחה', 'גיבויים', 'מפתחים'],
        icon: 'fa-toolbox',
        iconImg: 'icon-androidtool.png',
        color: 'blue',
        details: true,
        guide: [
            { type: 'p', text: 'שלום חברים, במשך הרבה זמן פיתחתי תוכנה שתעזור לנו בתור מפתחי אנדרואיד במקום לשאוב ידני בלחיצת כפתור.' },
            { type: 'p', text: 'כל הפרויקטים שלי היו חינמיים לגמרי אבל בגלל שזה ברמה אחרת אני צריך לכסות את העלויות הגבוהות אז אני לוקח תשלום סמלי.' }
        ],
        downloads: [
            { label: 'לפרטים נוספים והצעת מחיר', url: 'https://mail.google.com/mail/?view=cm&fs=1&to=0556798858b@gmail.com', icon: 'fa-envelope' }
        ]
    },
    {
        name: 'גוגל טרנסלייט ללא אינטרנט',
        type: 'app',
        price: 'free',
        desc: 'תרגום תמונות אופליין — ערכת מדריך מלא עם קבצי שפה: אידיש, ערבית ואנגלית → עברית.',
        tags: ['תרגום תמונות', 'אופליין', 'אידיש', 'ערבית', 'אנגלית'],
        icon: 'fa-language',
        iconImg: 'icon-translate.png',
        color: 'violet',
        gallery: ['translate-shot-1.png', 'translate-shot-2.png'],
        guide: [
            { type: 'p', text: '<strong>הרבה משתמשים בקשו גוגל טרנסלייט ללא אינטרנט — ערכתי כמה קבצים, והנה המדריך המלא:</strong>' },
            { type: 'p', text: '<strong>שפות נתמכות:</strong>' },
            { type: 'p', text: 'אידיש → עברית · ערבית → עברית · אנגלית → עברית.<br>בטקסט ניתן לתרגם גם מעברית לשפות האחרות.<br>בתמונות ניתן לתרגם משפה זרה לעברית בלבד.' },
            { type: 'steps', steps: [
                {
                    n: 1,
                    title: 'התקנת האפליקציה',
                    lines: ['מורידים את קובץ ההתקנה מהכפתור למטה, מחלצים ומתקינים את האפליקציה.', 'לאחר מכן נותנים לה הרשאת גישה לקבצים דרך הגדרות המכשיר.']
                },
                {
                    n: 2,
                    title: 'העתקת התיקייה',
                    lines: ['מחלצים את תיקיית השפות המצורפת ומעתיקים את כל התיקייה לאחסון הפנימי של המכשיר.', 'התיקייה זמינה בכפתור «תיקיית השפות» למטה.']
                },
                {
                    n: 3,
                    title: 'הפעלת הקבצים',
                    lines: ['פותחים את האפליקציה שהתקנו בשלב הראשון ולוחצים על Copy.', 'ממתינים עד שמופיעה הודעת הצלחה — התהליך אורך בדרך כלל כ־20 שניות.']
                },
                {
                    n: 4,
                    title: 'התקנת Google Translate',
                    lines: ['חוזרים למנהל הקבצים ומתקינים את Google Translate מהכפתור למטה.', 'לאחר סיום התהליך יהיה לכם תרגום תמונות באמצעות Google Translate — גם בלי אינטרנט!']
                }
            ] }
        ],
        downloads: [
            { label: 'הורדת קובץ ההתקנה', url: 'https://mitmachim.top/assets/uploads/files/1754813545237-0d6b2b0b-d873-44e8-a66f-63ad115c0724-%D7%94%D7%A2%D7%AA%D7%A7.rar', icon: 'fa-download' },
            { label: 'תיקיית השפות (Google Drive)', url: 'https://drive.google.com/file/d/1uXn46XVvK7Uq2Np_Ked9DYuUvA5kezKe/view', icon: 'fa-folder' },
            { label: 'הורדת Google Translate (APK)', action: 'downloadTranslate()', icon: 'fa-download' }
        ]
    },
    {
        name: 'מזהיר דיסלייק',
        type: 'extension',
        price: 'free',
        desc: 'תוסף שמונע סימוני "דיס" בטעות בפורומים — מציג חלונית אזהרה ומבקש אישור לפני שליחת הדיס.',
        tags: ['אזהרה לפני דיס', 'פורומים', 'מניעת לחיצות בטעות'],
        icon: 'fa-hand',
        iconImg: 'icon-dislike.png',
        color: 'rose',
        gallery: ['dislike-shot-1.png'],
        guide: [
            { type: 'p', text: 'התוסף נועד למנוע סימוני "דיס" שנלחצו בטעות בפורום. בעת לחיצה על כפתור הדיס, התוסף מציג חלונית אזהרה קצרה ומבקש לאשר את הפעולה לפני שהיא מתבצעת.' },
            { type: 'p', text: 'הרעיון נולד בעקבות מקרים שבהם לחיצה על הדיס התבצעה בטעות, במיוחד במכשירי Android שבהם כפתורי הפעולות קרובים יחסית זה לזה.' },
            { type: 'p', text: 'התוסף פשוט, קליל ואינו משנה את אופן הפעולה של מערכת הדירוג — הוא רק מוסיף שלב אישור קטן לפני שליחת הדיס, כדי לצמצם לחיצות שגויות.' }
        ],
        downloads: [
            { label: 'הורדת התוסף', url: 'https://mitmachim.top/assets/uploads/files/1775515245844-matmachim-dislike-extension-1.zip', icon: 'fa-download' }
        ]
    },
    {
        name: 'QuickNote Genius',
        type: 'software',
        price: 'free',
        desc: 'תוכנה קטנה ומהירה לפתקים ותזכורות בסגנון מחברת — נפתחת בצד המסך בלי להפריע לעבודה.',
        tags: ['פתקים', 'תזכורות', 'מחברת דיגיטלית', 'Windows'],
        icon: 'fa-note-sticky',
        iconImg: 'icon-quicknote.png',
        color: 'yellow',
        gallery: ['quicknote-shot-2.png', 'quicknote-shot-1.png'],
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
            { type: 'p', text: 'עיצוב חדש בסגנון מחברת דיגיטלית · אפשרות לבחור צליל אישי מתוך המחשב · בחירת משך הצלצול של התזכורת · תזכורות שעובדות גם כשהתוכנה סגורה · פתיחה אוטומטית של התוכנה בזמן התזכורת · מצב כהה ובהיר · הסברים על הפונקציות השונות · כפתור לפתיחת התיקייה שבה נשמרים כל הפתקים · שני סוגי פתקים: רשימת מטלות ופנקס רגיל' }
        ],
        downloads: [
            { label: 'הורדת QuickNote Genius', action: 'downloadQuickNote()', icon: 'fa-download' }
        ]
    },
    {
        name: 'ADB & Fastboot Pro — צריבת לוגו',
        type: 'software',
        price: 'free',
        desc: 'כלי פשוט לצריבת תמונת אתחול (logo.bin) לאנדרואיד מהמחשב, במספר פעולות בלבד.',
        tags: ['צריבת לוגו', 'Fastboot', 'Bootloader', 'MTK'],
        icon: 'fa-fire',
        iconImg: 'icon-adbfastboot.png',
        color: 'rose',
        gallery: ['adbfastboot-shot-1.png'],
        guide: [
            { type: 'p', text: 'בניתי תוכנה קטנה ופשוטה שמאפשרת להחליף את תמונת האתחול במכשיר באמצעות מספר פעולות בלבד, ללא צורך במדריכים מורכבים.' },
            { type: 'p', text: '<strong>התוכנה כוללת:</strong>' },
            { type: 'p', text: 'התקנת ובדיקת דרייברים · מעבר למצב Fastboot · פתיחת Bootloader · טעינת קובץ logo.bin · צריבת תמונת האתחול · הפעלה מחדש' },
            { type: 'p', text: 'התוכנה שוקלת כ־14MB ומתאימה למי שמחפש דרך פשוטה ונוחה לבצע את התהליך מהמחשב.' },
            { type: 'p', text: '<strong class="text-rose-500">חשוב:</strong> נדרש Bootloader פתוח לצורך הצריבה. שימו לב: פתיחת Bootloader עלולה לאפס את המכשיר לחלוטין.' }
        ],
        downloads: [
            { label: 'הורדת התוכנה', action: 'downloadShlomoTool()', icon: 'fa-download' }
        ]
    },
    {
        name: 'הדגשת מודעות יד 2',
        type: 'extension',
        price: 'free',
        desc: 'תוסף שמדגיש מודעות שכבר נקראו ביד 2, מסיר ממומנים ושולח למייל מודעות שתואמות לקריטריונים.',
        tags: ['הדגשת נקראו', 'הסרת ממומנים', 'התראות מייל', 'יד 2'],
        icon: 'fa-highlighter',
        iconImg: 'icon-yad2.png',
        color: 'yellow',
        gallery: ['yad2-shot-4.png', 'yad2-shot-2.png', 'yad2-shot-1.png', 'yad2-shot-3.png'],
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
        downloads: [
            { label: 'הורדת התוסף (ZIP)', url: 'yad2-highlighter-v1.5.2.zip', icon: 'fa-download' }
        ]
    },
    {
        name: 'תיקון שגיאות כתיב',
        type: 'extension',
        price: 'free',
        desc: 'תוסף לבדיקת שגיאות כתיב בעזרת AI במייל/פורומים — בודק אוטומטית את ההודעה לפני שליחה ומציע תיקונים.',
        tags: ['בדיקת כתיב', 'AI', 'מייל', 'פורומים', 'Gemini'],
        icon: 'fa-spell-check',
        iconImg: 'icon-spellcheck.png',
        color: 'rose',
        gallery: ['spellcheck-shot-1.png', 'spellcheck-shot-2.png'],
        guide: [
            { type: 'p', text: 'פיתחתי תוסף Chrome פשוט ונוח לבדיקת שגיאות כתיב לפני שליחת הודעות.' },
            { type: 'p', text: 'התוסף פועל באופן אוטומטי בעת לחיצה על כפתור השליחה ובודק את תוכן ההודעה:' },
            { type: 'p', text: '• כאשר לא נמצאו שגיאות כתיב, ההודעה נשלחת באופן מיידי.<br>• כאשר נמצאו שגיאות, מוצגת חלונית ובה המילה השגויה והתיקון המוצע.<br>• המשתמש יכול לבחור בין תיקון ושליחה, שליחה ללא שינוי או ביטול השליחה.' },
            { type: 'p', text: 'התוסף עובד גם במייל וגם בפורומים כמו מתמחים טופ, ניתן להוסיף בהגדרות אתרים חדשים.' },
            { type: 'steps', steps: [
                {
                    n: 1,
                    title: 'הורדת התוסף',
                    lines: ['לוחצים על כפתור «הורדת התוסף (ZIP)» למטה ומחלצים את קובץ ה־ZIP לתיקייה.']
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
        downloads: [
            { label: 'הורדת התוסף (ZIP)', url: 'raviv-spellcheck-extension-3.zip', icon: 'fa-download' }
        ]
    },
    {
        name: 'מתמחים טופ אופליין',
        type: 'app',
        price: 'free',
        desc: 'אפליקציה לצפייה בתוכן פורום מתמחים טופ באופן אופליין לחלוטין — קריאת דיונים, מאמרים והודעות בלי חיבור לאינטרנט.',
        tags: ['אופליין', 'פורום', 'מתמחים טופ', 'קריאה'],
        icon: 'fa-comments',
        iconImg: 'icon-mitmachim-offline.png',
        color: 'cyan',
        gallery: ['mitmachim-shot-main.jpg', 'mitmachim-shot-2.png'],
        guide: [
            { type: 'p', text: 'אפליקציה לצפייה בתוכן פורום מתמחים טופ באופן אופליין לחלוטין — חינמית.' },
            { type: 'p', text: 'ניתן לקרוא דיונים, מאמרים והודעות מערכת בלי חיבור לאינטרנט, עם ניווט נוח לפי קטגוריות וחיפוש.' }
        ]
    },
    {
        name: 'הפנס',
        type: 'app',
        price: 'free',
        desc: 'אפליקציית פנס פשוטה ונוחה, שפותחה במיוחד עבור M36, עם הפעלה באמצעות ניעור, כפתור המצלמה, אריח מהיר, טיימר, SOS ועוד — ללא Root.',
        tags: ['ניעור', 'כפתור המצלמה', 'אריח מהיר', 'טיימר', 'SOS'],
        icon: 'fa-lightbulb',
        iconImg: 'icon-flashlight.png',
        color: 'blue',
        gallery: ['flashlight-shot-1.png'],
        guide: [
            { type: 'p', text: '<span class="block rounded-2xl border border-blue-500/30 bg-blue-500/5 dark:bg-blue-500/10 p-4">פיתחתי, במיוחד עבור מכשיר <strong>M36</strong>, אפליקציית פנס פשוטה, נוחה ויעילה, הכוללת מגוון פונקציות שימושיות — <strong>ללא צורך בהרשאות Root</strong>.</span>' },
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
            { type: 'p', text: '<span class="block rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4"><strong class="text-amber-600 dark:text-amber-400">הפונקציה השימושית ביותר מבחינתי:</strong><br>היכולת להפעיל את הפנס בלחיצה על כפתור המצלמה — פתרון מהיר ונוח במיוחד, שמאפשר להדליק את הפנס בלי לפתוח את האפליקציה או לחפש את הפנס בתפריטים.</span>' },
            { type: 'p', text: '<span class="block rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4"><strong class="text-rose-600 dark:text-rose-400">חשוב לדעת:</strong><br>כדי לאפשר את הפעלת הפנס באמצעות כפתור המצלמה, יש לאשר לאפליקציה הרשאת נגישות. הרשאה זו נדרשת כדי שהאפליקציה תוכל לזהות את הלחיצה על הכפתור ולהפעיל את הפנס בהתאם.</span>' }
        ],
        downloads: [
            { label: 'הורדת האפליקציה (APK)', action: 'downloadFlashlight()', icon: 'fa-download' }
        ]
    }
];
