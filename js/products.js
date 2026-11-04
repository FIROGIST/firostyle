/* ============================================
   FIRO Style - Products Data
   بيانات المنتجات
   ============================================
   
   📌 إزاي تضيف منتج جديد؟
   1. انسخ أي منتج من اللي تحت
   2. غيّر الـ id (لازم يكون رقم جديد مختلف)
   3. غيّر الاسم والسعر والصورة والوصف
   4. حط صورة المنتج في: assets/images/products/
   5. احفظ الملف وارفعه على GitHub
   
   📌 الحقول المتاحة لكل منتج:
   - id: رقم فريد (مهم جداً - متكررش نفس الرقم)
   - name: اسم المنتج
   - category: القسم (macrame / handmade / decor)
   - price: السعر بالجنيه
   - oldPrice: السعر القديم قبل الخصم (اختياري - سيبه null لو مفيش خصم)
   - image: مسار الصورة
   - description: وصف قصير
   - featured: true لو عايزه يظهر في الصفحة الرئيسية
   - inStock: true لو متوفر / false لو خلص
   - badge: شارة زي "جديد" أو "الأكثر مبيعاً" (اختياري)
   ============================================ */

const PRODUCTS = [
    {
        id: 1,
        name: "مكرمية حائط Boho",
        category: "macrame",
        price: 450,
        oldPrice: 550,
        image: "assets/images/products/macrame-1.jpg",
        description: "مكرمية حائط بتصميم بوهيمي راقي، مصنوعة يدوياً من خيوط قطنية عالية الجودة. مقاس 60×80 سم.",
        featured: true,
        inStock: true,
        badge: "الأكثر مبيعاً"
    },
    {
        id: 2,
        name: "مكرمية تعليق نباتات",
        category: "macrame",
        price: 180,
        oldPrice: null,
        image: "assets/images/products/macrame-2.jpg",
        description: "حاملة نباتات معلقة بتصميم أنيق، مناسبة للأصص الصغيرة. طول 90 سم.",
        featured: true,
        inStock: true,
        badge: "جديد"
    },
    {
        id: 3,
        name: "مكرمية مرآة دائرية",
        category: "macrame",
        price: 650,
        oldPrice: 750,
        image: "assets/images/products/macrame-3.jpg",
        description: "مرآة دائرية بإطار مكرمية مصنوع يدوياً، قطر 40 سم. قطعة فنية تزين أي حائط.",
        featured: true,
        inStock: true,
        badge: null
    },
    {
        id: 4,
        name: "شنطة هاند ميد كروشيه",
        category: "handmade",
        price: 320,
        oldPrice: null,
        image: "assets/images/products/handmade-1.jpg",
        description: "شنطة كروشيه يدوية بتصميم عصري، مناسبة للخروج اليومي. مقاس 25×30 سم.",
        featured: true,
        inStock: true,
        badge: "جديد"
    },
    {
        id: 5,
        name: "كوشن كروشيه مزخرف",
        category: "handmade",
        price: 220,
        oldPrice: 280,
        image: "assets/images/products/handmade-2.jpg",
        description: "كوشن كروشيه ناعم بتصميم مزخرف، مثالي للكنب أو السرير. مقاس 40×40 سم.",
        featured: false,
        inStock: true,
        badge: null
    },
    {
        id: 6,
        name: "دمية كروشيه أميجورومي",
        category: "handmade",
        price: 150,
        oldPrice: null,
        image: "assets/images/products/handmade-3.jpg",
        description: "دمية كروشيه لطيفة مصنوعة يدوياً، هدية مثالية للأطفال. طول 20 سم.",
        featured: true,
        inStock: true,
        badge: null
    },
    {
        id: 7,
        name: "مفرش سرير مكرمية",
        category: "decor",
        price: 1200,
        oldPrice: 1500,
        image: "assets/images/products/decor-1.jpg",
        description: "مفرش سرير مكرمية فاخر بتصميم كلاسيكي، مصنوع من خيوط قطنية 100%. مقاس 200×220 سم.",
        featured: false,
        inStock: true,
        badge: "عرض خاص"
    },
    {
        id: 8,
        name: "سجادة كروشيه دائرية",
        category: "decor",
        price: 550,
        oldPrice: null,
        image: "assets/images/products/decor-2.jpg",
        description: "سجادة كروشيه دائرية بألوان ترابية دافئة، قطر 100 سم. تدفي أي ركن في البيت.",
        featured: true,
        inStock: true,
        badge: null
    },
    {
        id: 9,
        name: "مكرمية ستارة مدخل",
        category: "macrame",
        price: 850,
        oldPrice: 1000,
        image: "assets/images/products/macrame-4.jpg",
        description: "ستارة مدخل مكرمية بتصميم فني مميز، عرض 90 سم وطول 180 سم.",
        featured: false,
        inStock: false,
        badge: "خلص الكمية"
    },
    {
        id: 10,
        name: "طقم 3 مكرمية صغيرة",
        category: "decor",
        price: 280,
        oldPrice: null,
        image: "assets/images/products/decor-3.jpg",
        description: "طقم 3 قطع مكرمية صغيرة للديكور، مثالية للحوائط الضيقة أو الأرفف.",
        featured: true,
        inStock: true,
        badge: "جديد"
    }
];

/* ============================================
   أسماء الأقسام (للعرض)
   ============================================ */
const CATEGORY_NAMES = {
    macrame: "مكرميات",
    handmade: "هاند ميد",
    decor: "ديكور"
};

/* ============================================
   ⚠️ لا تعدل تحت هذا السطر
   ============================================ */

/* دالة للحصول على منتج بالـ ID */
function getProductById(id) {
    return PRODUCTS.find(p => p.id === parseInt(id));
}

/* دالة للحصول على المنتجات المميزة */
function getFeaturedProducts() {
    return PRODUCTS.filter(p => p.featured);
}

/* دالة للحصول على منتجات قسم معين */
function getProductsByCategory(category) {
    return PRODUCTS.filter(p => p.category === category);
}

/* دالة لتنسيق السعر */
function formatPrice(price) {
    return price.toLocaleString('ar-EG') + " ج.م";
}