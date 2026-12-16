// إعدادات Firebase وبيانات المتجر — NEXUS STORE
// اترك رمز المطور فارغاً أو ضع الرمز الخاص بك هنا:
const DEV_PIN = "";

const FIREBASE_CONFIG = {
    apiKey: "AIzaSyDXIwCV6By_mv3DQXbEJnWgbf1PzLQyZio",
    authDomain: "nexus-store-88b2e.firebaseapp.com",
    projectId: "nexus-store-88b2e",
    storageBucket: "nexus-store-88b2e.firebasestorage.app",
    messagingSenderId: "605027000477",
    appId: "1:605027000477:web:3ac8b9426a70571568f474",
    measurementId: "G-3BW7D9KTNM"
};

const GAMES_DATA = [
    {
        id: "pubg",
        name: "PUBG Mobile",
        currency: "UC",
        inputLabel: "Player ID (معرف اللاعب)",
        inputPlaceholder: "مثال: 5123456789",
        image: "https://cdnb.artstation.com/p/assets/images/images/054/861/813/large/share-creators-pubgset3-8.jpg?1665542859",
        badge: "الأكثر طلباً",
        packages: [
            { id: "pubg-60", amount: "60 UC", usd: 0.99, price: 55 },
            { id: "pubg-325", amount: "325 UC", usd: 4.99, price: 270 },
            { id: "pubg-660", amount: "660 UC", usd: 9.99, price: 530 },
            { id: "pubg-1800", amount: "1,800 UC", usd: 24.99, price: 1420 }
        ]
    },
    {
        id: "roblox",
        name: "Roblox",
        currency: "Robux",
        inputLabel: "اسم الحساب (Username)",
        inputPlaceholder: "مثال: MahmoudVx_Play",
        image: "https://4kwallpapers.com/images/wallpapers/roblox-8k-character-3840x2160-23593.jpg",
        badge: "شحن فوري",
        packages: [
            { id: "rbx-80", amount: "80 Robux", usd: 0.99, price: 70 },
            { id: "rbx-400", amount: "400 Robux", usd: 4.99, price: 310 },
            { id: "rbx-800", amount: "800 Robux", usd: 9.99, price: 590 },
            { id: "rbx-1700", amount: "1,700 Robux", usd: 19.99, price: 1180 }
        ]
    },
    {
        id: "freefire",
        name: "Free Fire",
        currency: "Diamonds",
        inputLabel: "Player UID",
        inputPlaceholder: "مثال: 198472615",
        image: "https://images.hdqwalls.com/wallpapers/garena-free-fire-key-art-5k-f2.jpg",
        badge: "جواهر",
        packages: [
            { id: "ff-110", amount: "110 Diamonds", usd: 1.0, price: 60 },
            { id: "ff-231", amount: "231 Diamonds", usd: 2.0, price: 120 },
            { id: "ff-583", amount: "583 Diamonds", usd: 5.0, price: 295 },
            { id: "ff-1188", amount: "1,188 Diamonds", usd: 10.0, price: 580 }
        ]
    },
    {
        id: "efootball",
        name: "eFootball",
        currency: "Coins",
        inputLabel: "Konami ID / البريد أو المعرف",
        inputPlaceholder: "مثال: efootball_user123",
        image: "https://4kwallpapers.com/images/wallpapers/efootball-2026-key-3840x2160-26591.jpg",
        badge: "كوينز",
        packages: [
            { id: "ef-130", amount: "130 Coins", usd: 1.1, price: 65 },
            { id: "ef-300", amount: "300 Coins", usd: 2.5, price: 145 },
            { id: "ef-1040", amount: "1,040 Coins", usd: 8.5, price: 470 },
            { id: "ef-2130", amount: "2,130 Coins", usd: 17.0, price: 920 }
        ]
    },
    {
        id: "codm",
        name: "Call of Duty Mobile",
        currency: "CP",
        inputLabel: "Player ID / UID",
        inputPlaceholder: "مثال: 67482910482716",
        image: "https://cdna.artstation.com/p/assets/images/images/042/383/012/4k/kai-key-art-batch-4-final-holding-phone.jpg?1634343056",
        badge: "CP",
        packages: [
            { id: "cod-80", amount: "80 CP", usd: 0.99, price: 60 },
            { id: "cod-420", amount: "420 CP", usd: 4.99, price: 285 },
            { id: "cod-880", amount: "880 CP", usd: 9.99, price: 560 },
            { id: "cod-2400", amount: "2,400 CP", usd: 24.99, price: 1450 }
        ]
    },
    {
        id: "valorant",
        name: "Valorant",
        currency: "VP",
        inputLabel: "Riot ID (#Tag)",
        inputPlaceholder: "مثال: Nexus#EG1",
        image: "https://cdna.artstation.com/p/assets/images/images/100/857/392/large/john-stone-hz-kv-demo-3-4-2.jpg?1784287189",
        badge: "VP",
        packages: [
            { id: "val-475", amount: "475 VP", usd: 4.99, price: 260 },
            { id: "val-1000", amount: "1,000 VP", usd: 9.99, price: 520 },
            { id: "val-2050", amount: "2,050 VP", usd: 19.99, price: 1020 },
            { id: "val-3650", amount: "3,650 VP", usd: 34.99, price: 1780 }
        ]
    }
];

const OFFERS_DATA = [
    {
        id: "offer-pubg-660",
        gameId: "pubg",
        title: "عرض السيزون — PUBG Mobile",
        amount: "660 + 60 UC بونص",
        oldPrice: 580,
        price: 465,
        discount: "-20%",
        tag: "عرض محدود"
    },
    {
        id: "offer-rbx-800",
        gameId: "roblox",
        title: "باقة التوفير — Roblox",
        amount: "800 Robux فوري",
        oldPrice: 640,
        price: 525,
        discount: "-18%",
        tag: "الأكثر مبيعاً"
    },
    {
        id: "offer-ff-1188",
        gameId: "freefire",
        title: "باقة البرو — Free Fire",
        amount: "1,188 Diamonds",
        oldPrice: 630,
        price: 499,
        discount: "-21%",
        tag: "شحن لحظي"
    },
    {
        id: "offer-val-1000",
        gameId: "valorant",
        title: "عرض الباتل باس — Valorant",
        amount: "1,000 VP",
        oldPrice: 560,
        price: 459,
        discount: "-18%",
        tag: "خصم خاص"
    }
];

const PAYMENT_METHODS = [
    {
        id: "vodafone",
        name: "فودافون كاش / المحافظ الإلكترونية",
        icon: "📱",
        speed: "تأكيد فوري (1 - 3 دقائق)",
        fee: "بدون رسوم إضافية",
        summary: "تحويل مباشر عبر فودافون كاش أو اتصالات أو أورنج كاش.",
        steps: [
            "اختر الباقة وأدخل معرف اللاعب (Player ID) ثم اضغط «توليد الرقم المرجعي».",
            "انسخ الرقم المرجعي والمبلغ المطلوب بدقة.",
            "افتح محفظتك أو اطلب *9*7*رقم التحويل*المبلغ# ثم أدخل الرقم السري.",
            "أرسل صورة التحويل مع الرقم المرجعي أو اضغط تأكيد الدفع ليتم الشحن تلقائياً."
        ]
    },
    {
        id: "instapay",
        name: "إنستا باي (InstaPay)",
        icon: "⚡",
        speed: "تحويل لحظي (ثوانٍ معدودة)",
        fee: "0% رسوم تحويل",
        summary: "أسرع وسيلة دفع بنكية لحظية داخل مصر على مدار 24 ساعة.",
        steps: [
            "اختر «إنستا باي» من نافذة إتمام الشحن وانسخ الرقم المرجعي.",
            "افتح تطبيق InstaPay واختر «إرسال نقود» إلى عنوان الدفع (IPA) أو رقم الهاتف.",
            "أدخل المبلغ المطابق للفاتورة وأضف الرقم المرجعي في خانة الملاحظات.",
            "أكمل التحويل بالرقم السري IPN وسيتم تفعيل طلبك فوراً."
        ]
    },
    {
        id: "card",
        name: "البطاقات البنكية (Visa / Mastercard / Meeza)",
        icon: "💳",
        speed: "تفعيل فوري آلي",
        fee: "رسوم بوابة الدفع القياسية",
        summary: "دفع إلكتروني آمن ببطاقات الخصم المباشر أو الائتمان أو ميزة.",
        steps: [
            "اختر وسيلة الدفع «بطاقة بنكية» عند إنشاء الطلب.",
            "أدخل بيانات البطاقة (الرقم، تاريخ الانتهاء، رمز CVV).",
            "أدخل رمز التحقق البنكي (OTP) المرسل لهاتفك.",
            "يتم تأكيد الطلب وشحن العملات داخل حسابك تلقائياً."
        ]
    },
    {
        id: "fawry",
        name: "فوري / أمان (Fawry / Aman)",
        icon: "🏪",
        speed: "خلال 5 دقائق من السداد",
        fee: "رسوم الخدمة المقررة",
        summary: "ادفع نقداً من أقرب ماكينة فوري أو أمان بالرقم المرجعي.",
        steps: [
            "أنشئ الطلب واحصل على الرقم المرجعي الخاص بفاتورتك.",
            "توجه لأقرب منفذ أو ماكينة فوري / أمان واطلب الدفع بالرقم المرجعي.",
            "احتفظ بالإيصال الورقي واضغط «تأكيد إتمام الدفع» في المتجر.",
            "سيظهر حالة طلبك كـ «مدفوع» ويبدأ الشحن مباشرة."
        ]
    }
];

const THEME_COLORS = [
    { id: "purple", name: "بنفسجي نيوكس", accent: "#a855f7", soft: "rgba(168, 85, 247, 0.18)" },
    { id: "emerald", name: "زمردي", accent: "#22c55e", soft: "rgba(34, 197, 94, 0.16)" },
    { id: "blue", name: "أزرق نيون", accent: "#0a84ff", soft: "rgba(10, 132, 255, 0.16)" },
    { id: "cyan", name: "سماوي سايبر", accent: "#06b6d4", soft: "rgba(6, 182, 212, 0.16)" },
    { id: "orange", name: "برتقالي ناري", accent: "#f97316", soft: "rgba(249, 115, 22, 0.16)" },
    { id: "crimson", name: "أحمر قرمزي", accent: "#ef4444", soft: "rgba(239, 68, 68, 0.16)" }
];
