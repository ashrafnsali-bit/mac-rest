// ============================================================
// MAC rest — بيانات القائمة والعروض والفروع (تجريبية)
// ============================================================

const MENU_ITEMS = [
  {
    id: 1,
    name: "وجبة 맥スペシャル",
    nameEn: "MAC Special Meal",
    category: "الرئيسية",
    price: 42,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    badge: "الأكثر مبيعاً",
    desc: "برجر لحم بقري ممتاز مع جبنة تشيدر، خس، طماطم، وصلصة MAC السرية، مع بطاطس مقلية ومشروب."
  },
  {
    id: 2,
    name: "سندويش الدجاج المقرمش",
    nameEn: "Crispy Chicken Sandwich",
    category: "الرئيسية",
    price: 35,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop",
    badge: "جديد",
    desc: "فخذ دجاج مغطى بطبق المقرمشات الذهبية مع خضروات طازجة وصلصة ثوم منزلي."
  },
  {
    id: 3,
    name: "أجنحة دجاج مشوية",
    nameEn: "Grilled Chicken Wings",
    category: "المقبلات",
    price: 38,
    image: "https://images.unsplash.com/photo-1602804985779-c7bb8ba29532?q=80&w=800&auto=format&fit=crop",
    badge: "مشوي",
    desc: "أجنحة دجاج مشوية على الفحم مع صلصة باربيكيو الدخانية وقطع الكرفس الطازج."
  },
  {
    id: 4,
    name: "سلطة سيزر بالدجاج",
    nameEn: "Caesar Salad with Chicken",
    category: "السلطات",
    price: 28,
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=800&auto=format&fit=crop",
    badge: "خفيف",
    desc: "خس روميني طازج مع دجاج مشوي، جبنة بارميزان، كراكوتس، وصلصة سيزر التقليدية."
  },
  {
    id: 5,
    name: "بطاطس مقلية فاخرة",
    nameEn: "Truffle Fries",
    category: "المقبلات",
    price: 22,
    image: "https://images.unsplash.com/photo-1573080407293-x392934ba05cc?q=80&w=800&auto=format&fit=crop",
    badge: "مقترح",
    desc: "بطاطس مقلية مغطاة بزيت الترUFFL، جبنة بارميزان، وبقدونس مفروم."
  },
  {
    id: 6,
    name: "ماكroni بالجبن",
    nameEn: "Mac & Cheese",
    category: "الأطباق الجانبية",
    price: 26,
    image: "https://images.unsplash.com/photo-1612874742237-6526222137e3?q=80&w=800&auto=format&fit=crop",
    badge: "محلي",
    desc: "معكرونة بماكroni مع خليط من أربع أنواع جبنة مخبوزة حتى تصبح ذهبية."
  },
  {
    id: 7,
    name: "أيس كريم فانيليا",
    nameEn: "Vanilla Ice Cream",
    category: "الحلويات",
    price: 14,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=800&auto=format&fit=crop",
    badge: "منعش",
    desc: "آيس كريم فانيليا كريمي مع صلصة شوكولاتة وسكر ملون."
  },
  {
    id: 8,
    name: "براونيز شوكولاتة",
    nameEn: "Chocolate Brownie",
    category: "الحلويات",
    price: 18,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop",
    badge: "شوكولاتة",
    desc: "براونيز شوكولاتة داكس مع كريمة فانيليا وجوز أمريكي."
  },
  {
    id: 9,
    name: "مكتيل فواكه",
    nameEn: "Fresh Fruit Juice",
    category: "المشروبات",
    price: 12,
    image: "https://images.unsplash.com/photo-1601051712177-31999979073e?q=80&w=800&auto=format&fit=crop",
    badge: "طبيعي",
    desc: "عصير فواكه طازجة معدة من ثمار الموسم بدون مواد حافظة."
  },
  {
    id: 10,
    name: "قهوة स्पेशالتى",
    nameEn: "Specialty Coffee",
    category: "المشروبات",
    price: 16,
    image: "https://images.unsplash.com/photo-1510557880184-3d46e7179392?q=80&w=800&auto=format&fit=crop",
    badge: "ساخن",
    desc: "قهوة Especialty محمصة محلياً مع حليب طازج."
  },
  {
    id: 11,
    name: "وجبة famille الكبيرة",
    nameEn: "Family Bucket",
    category: "العائلات",
    price: 110,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
    badge: "عائلي",
    desc: "سلة عائلية تشمل 8 قطع دجاج، بطاطس مقلية كبيرة، 2 صلصة، و4 مشروبات."
  },
  {
    id: 12,
    name: "برجر نباتي",
    nameEn: "Veggie Burger",
    category: "النباتي",
    price: 30,
    image: "https://images.unsplash.com/photo-1553979459-d22d9ba7423b?q=80&w=800&auto=format&fit=crop",
    badge: "نباتي",
    desc: "برجر من فطر مشوي וחומص مع أفوكادو، طماطم، وقطع خس في خبز حبوب كاملة."
  }
];

const OFFERS = [
  {
    title: "عائلة الجمعة",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
    tag: "كل جمعة",
    desc: "سلة عائلية كاملة بخصم 25% مع مشروبات مجانية."
  },
  {
    title: "وجبة الغداء السريعة",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    tag: "12–4 م",
    desc: "برجر + بطاطس + مشروب بسعر تنافسي فقط في أيام العمل."
  },
  {
    title: "عشاء الرومانسي",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
    tag: " koniec الأسبوع",
    desc: "وجبة ثنائية مع حلويات ومشروب فاخر بإضاءة هادئة."
  }
];

const BRANCHES = [
  {
    name: "الفرع الرئيسي — التحلية",
    area: "شمال جدة",
    address: "شارع التحلية، север، جدة 23456",
    phone: "9200-00000",
    hours: "يومياً 12 م – 12 ص",
    icon: "fa-store"
  },
  {
    name: "فرع_red sea mall",
    area: "غرب جدة",
    address: "مول البحر الأحمر، الدور الأول، جدة",
    phone: "9200-00001",
    hours: "يومياً 10 ص – 12 ص",
    icon: "fa-shopping-mall"
  },
  {
    name: "فرع الكورنيش",
    area: "الواجهة البحرية",
    address: "كورنيش جدة الشمالي، جدة",
    phone: "9200-00002",
    hours: "يومياً 1 م – 2 ص",
    icon: "fa-sea"
  }
];
