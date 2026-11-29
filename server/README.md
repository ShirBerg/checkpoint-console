מבנה תיקיות הפרויקט:

checkpoint-console/
├── server/                         # צד השרת (Express)
│   ├── middleware/
│   │   └── auth.js                 # בדיקת תקינות ה-token בבקשות מוגנות
│   ├── routes/
│   │   ├── authRoutes.js           # ניתוב עבור POST /api/login
│   │   ├── statusRoutes.js         # ניתוב עבור GET /api/status
│   │   └── messageRoutes.js        # ניתוב עבור GET ו-POST ל-/api/messages
│   ├── data/
│   │   └── store.js                # אחסון הנתונים בזיכרון (משתמשים, סטטוס מחסום, הודעות)
│   ├── package-lock.json
│   ├── package.json
│   └── server.js                   # נקודת הכניסה של השרת, הגדרת CORS, JSON וחיבור ה-routes
│
└── client/                         # צד הלקוח (React + Vite)
    ├── src/
    │   ├── context/
    │   │   └── AppContext.jsx      # ניהול המצב הגלובלי (operator, token, theme + toggleTheme)
    │   ├── components/
    │   │   ├── LoginPanel/
    │   │   │   ├── LoginPanel.jsx
    │   │   │   └── LoginPanel.module.css
    │   │   ├── TopBar/
    │   │   │   ├── TopBar.jsx
    │   │   │   └── TopBar.module.css
    │   │   ├── StatusCard/
    │   │   │   ├── StatusCard.jsx
    │   │   │   └── StatusCard.module.css
    │   │   └── CommsPanel/
    │   │       ├── CommsPanel.jsx
    │   │       └── CommsPanel.module.css
    │   ├── services/
    │   │   └── api.js              # פונקציות עזר לשליחת בקשות fetch לשרת עם ה-token
    │   ├── App.jsx                 # פריסת המסך הראשית ובדיקה אם המשתמש מחובר
    │   ├── App.module.css
    │   ├── main.jsx                # עטיפת האפליקציה ב-AppProvider
    │   └── index.css               # משתני CSS גלובליים עבור מצב light / dark
    ├── index.html
    ├── package-lock.json
    └── package.json




    תרגיל: קונסולת מחסום (React + Express)

סיפור רקע

אתם בונים קונסולת מחסום.
מפעילים מתחברים למערכת, רואים את סטטוס המחסום ושולחים הודעות ליחידות סיור.
חלק מהמידע חייב להיות:

גלובלי (משותף בכל מקום, כמו המפעיל המחובר וערכת הנושא / theme).

מצב UI מקומי (דברים שמציגים על המסך, כמו שניות או רשימות).

פנימי בלבד (דברים שאף פעם לא מציגים, כמו מזהה של interval או מצביע / handle לשדה קלט).

עליכם להשתמש ב:

useState עבור מה שהמשתמש רואה.

useRef עבור ערכים מוסתרים שאינכם רוצים שיגרמו לרינדור מחדש (re-render) בעת שינוי.

useContext עבור מידע גלובלי (משותף לרכיבים רבים).

Backend (Express)

צרו שרת קטן עם ה-endpoints הבאים:

POST /api/login

Body: { username, password }

מחזיר: { token, operator: { id, name, role } }

GET /api/status

דורש token

מחזיר: { checkpoint, isOpen, trafficLevel, lastUpdated }

GET /api/messages

דורש token

מחזיר: רשימה של הודעות

POST /api/messages

דורש token

Body: { text }

מחזיר: הודעה חדשה

אין צורך בבסיס נתונים. שמרו בזיכרון (in memory). השהיה מדומה (Fake delay) היא תקינה.

Frontend (React)

Global Context (useContext)

שמרו ב-context:

operator ו-token מתוך ההתחברות (login)

theme (בהיר/כהה - light/dark) + toggleTheme()

ללא prop drilling. רכיבים קוראים מתוך ה-context.

מסכים (Screens)

פאנל התחברות (Login Panel)

שדות קלט: username + password

כפתור: התחברות שומרת את ה-token ואת ה-operator ב-context

סרגל עליון (Top Bar)

מציג את שם המפעיל (operator name) מתוך ה-context

כפתור החלפת ערכת נושא (light/dark)

כרטיס סטטוס (Status Card)

מציג מידע על המחסום מתוך /api/status

כפתור רענון (Refresh)

פאנל תקשורת (Comms Panel)

מציג הודעות מתוך /api/messages

תיבת קלט להודעה חדשה

כפתור שליחה (Send) שולח הודעה ומוסיף אותה לראש הרשימה

הקלט אינו מנוהל (uncontrolled) — השתמשו ב-ref כדי לקרוא ולנקות את .value.

כללי Hooks

useState

עבור דברים שמציגים (סטטוס, הודעות, ערך של theme)

useRef

עבור דברים שלא מציגים (מצביע / handle לתיבת הקלט, מזהה של interval אם מוסיפים רענון אוטומטי)

useContext

עבור operator, token ו-theme (משותף בכל מקום)

מה חייב לעבוד

התחברות שומרת את ה-operator וה-token ב-context

כרטיס הסטטוס מציג נתוני מחסום והרענון עובד

הודעות נטענות מהשרת ואפשר לשלוח הודעות חדשות

שדה כתיבת ההודעה משתמש ב-ref (לא ב-state) ומתנקה לאחר השליחה

החלפת ערכת הנושא מעדכנת את ה-UI בכל מקום

תוספות (אופציונלי)

רענון אוטומטי עם setInterval — שמרו את מזהה ה-interval ב-ref

שמרו את ה-token וה-theme ב-localStorage כך שיישארו לאחר רענון עמוד

הוסיפו פילטרים להודעות