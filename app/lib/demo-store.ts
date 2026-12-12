/**
 * Portfolio demo data adapter.
 * This intentionally implements the small repository query API used by this project,
 * backed only by in-memory sample data. No database or external service required.
 * Data survives requests/page refreshes while the Next.js server process runs;
 * restarting the server restores the original demo fixtures.
 */

type Row = Record<string, any>;

type ModelName =
  | "user"
  | "session"
  | "cart"
  | "cartItem"
  | "favorite"
  | "category"
  | "product"
  | "productVariant"
  | "order"
  | "orderItem"
  | "payment"
  | "banner";

const now = new Date();
const ago = (days: number) => new Date(now.getTime() - days * 86400000);

/**
 * All images use the files inside storage/products.
 * Banners are intentionally kept separate from product images.
 */
const storagePath = "/api/uploads/products";

const bannerImages = [
  `${storagePath}/banner-1.webp`,
  `${storagePath}/banner-2.webp`,
  `${storagePath}/banner-3.webp`,
];

const phoneImages = Array.from(
  { length: 9 },
  (_, index) => `${storagePath}/phone-${index + 1}.jpg`
);

const laptopImages = Array.from(
  { length: 9 },
  (_, index) => `${storagePath}/laptop-${index + 1}.jpg`
);

const keyboardImages = [
  `${storagePath}/keyboard-1.jpg`,
  `${storagePath}/keyboard-2.jpg`,
];

const categories: Row[] = [
  {
    id: 1,
    name: "گوشی موبایل",
    slug: "phones",
    description: "انواع گوشی‌های هوشمند",
    createdAt: ago(90),
    updatedAt: now,
  },
  {
    id: 2,
    name: "لپ‌تاپ",
    slug: "laptops",
    description: "لپ‌تاپ‌های مناسب کار، تحصیل و بازی",
    createdAt: ago(85),
    updatedAt: now,
  },
  {
    id: 3,
    name: "کیبورد",
    slug: "keyboards",
    description: "انواع کیبوردهای معمولی و مکانیکی",
    createdAt: ago(80),
    updatedAt: now,
  },
];

/**
 * Product image assignment:
 * IDs 1-9   => phone-1.jpg ... phone-9.jpg
 * IDs 10-18 => laptop-1.jpg ... laptop-9.jpg
 * IDs 19-20 => keyboard-1.jpg and keyboard-2.jpg
 */
const productData = [
  // Phones
  {
    id: 1,
    title: "گوشی موبایل شماره ۱",
    slug: "phone-1",
    price: 28900000,
    offer: 0,
    image: phoneImages[0],
    categoryId: 1,
    isFeatured: true,
    count: 42,
  },
  {
    id: 2,
    title: "گوشی موبایل شماره ۲",
    slug: "phone-2",
    price: 31500000,
    offer: 5,
    image: phoneImages[1],
    categoryId: 1,
    isFeatured: true,
    count: 28,
  },
  {
    id: 3,
    title: "گوشی موبایل شماره ۳",
    slug: "phone-3",
    price: 18900000,
    offer: 0,
    image: phoneImages[2],
    categoryId: 1,
    isFeatured: true,
    count: 35,
  },
  {
    id: 4,
    title: "گوشی موبایل شماره ۴",
    slug: "phone-4",
    price: 42500000,
    offer: 0,
    image: phoneImages[3],
    categoryId: 1,
    isFeatured: true,
    count: 75,
  },
  {
    id: 5,
    title: "گوشی موبایل شماره ۵",
    slug: "phone-5",
    price: 39500000,
    offer: 0,
    image: phoneImages[4],
    categoryId: 1,
    isFeatured: false,
    count: 60,
  },
  {
    id: 6,
    title: "گوشی موبایل شماره ۶",
    slug: "phone-6",
    price: 12800000,
    offer: 8,
    image: phoneImages[5],
    categoryId: 1,
    isFeatured: true,
    count: 17,
  },
  {
    id: 7,
    title: "گوشی موبایل شماره ۷",
    slug: "phone-7",
    price: 28500000,
    offer: 0,
    image: phoneImages[6],
    categoryId: 1,
    isFeatured: true,
    count: 90,
  },
  {
    id: 8,
    title: "گوشی موبایل شماره ۸",
    slug: "phone-8",
    price: 31900000,
    offer: 0,
    image: phoneImages[7],
    categoryId: 1,
    isFeatured: false,
    count: 48,
  },
  {
    id: 9,
    title: "گوشی موبایل شماره ۹",
    slug: "phone-9",
    price: 46500000,
    offer: 0,
    image: phoneImages[8],
    categoryId: 1,
    isFeatured: true,
    count: 110,
  },

  // Laptops
  {
    id: 10,
    title: "لپ‌تاپ شماره ۱",
    slug: "laptop-1",
    price: 68500000,
    offer: 0,
    image: laptopImages[0],
    categoryId: 2,
    isFeatured: true,
    count: 32,
  },
  {
    id: 11,
    title: "لپ‌تاپ شماره ۲",
    slug: "laptop-2",
    price: 72900000,
    offer: 5,
    image: laptopImages[1],
    categoryId: 2,
    isFeatured: true,
    count: 24,
  },
  {
    id: 12,
    title: "لپ‌تاپ شماره ۳",
    slug: "laptop-3",
    price: 51000000,
    offer: 0,
    image: laptopImages[2],
    categoryId: 2,
    isFeatured: true,
    count: 21,
  },
  {
    id: 13,
    title: "لپ‌تاپ شماره ۴",
    slug: "laptop-4",
    price: 84500000,
    offer: 0,
    image: laptopImages[3],
    categoryId: 2,
    isFeatured: false,
    count: 18,
  },
  {
    id: 14,
    title: "لپ‌تاپ شماره ۵",
    slug: "laptop-5",
    price: 59900000,
    offer: 10,
    image: laptopImages[4],
    categoryId: 2,
    isFeatured: true,
    count: 27,
  },
  {
    id: 15,
    title: "لپ‌تاپ شماره ۶",
    slug: "laptop-6",
    price: 92500000,
    offer: 0,
    image: laptopImages[5],
    categoryId: 2,
    isFeatured: true,
    count: 12,
  },
  {
    id: 16,
    title: "لپ‌تاپ شماره ۷",
    slug: "laptop-7",
    price: 47900000,
    offer: 0,
    image: laptopImages[6],
    categoryId: 2,
    isFeatured: false,
    count: 36,
  },
  {
    id: 17,
    title: "لپ‌تاپ شماره ۸",
    slug: "laptop-8",
    price: 78900000,
    offer: 5,
    image: laptopImages[7],
    categoryId: 2,
    isFeatured: true,
    count: 15,
  },
  {
    id: 18,
    title: "لپ‌تاپ شماره ۹",
    slug: "laptop-9",
    price: 109000000,
    offer: 0,
    image: laptopImages[8],
    categoryId: 2,
    isFeatured: true,
    count: 9,
  },

  // Keyboards
  {
    id: 19,
    title: "کیبورد شماره ۱",
    slug: "keyboard-1",
    price: 5100000,
    offer: 0,
    image: keyboardImages[0],
    categoryId: 3,
    isFeatured: true,
    count: 24,
  },
  {
    id: 20,
    title: "کیبورد شماره ۲",
    slug: "keyboard-2",
    price: 2750000,
    offer: 0,
    image: keyboardImages[1],
    categoryId: 3,
    isFeatured: false,
    count: 80,
  },
];

const products: Row[] = productData.map((item) => ({
  id: item.id,
  title: item.title,
  slug: item.slug,
  price: item.price,
  offer: item.offer || null,
  images: [item.image],
  description: `${item.title} با کیفیت ساخت عالی و مناسب برای استفاده روزمره. این محصول به‌صورت نمونه در فروشگاه نمایشی قرار گرفته است.`,
  count: item.count,
  purchaseCount: Math.floor(item.id * 7.4),
  isFeatured: item.isFeatured,
  isActive: true,
  categoryId: item.categoryId,
  createdAt: ago(item.id * 3),
  updatedAt: now,
}));

const variants: Row[] = products.map((product, index) => ({
  id: index + 1,
  productId: product.id,
  color: null,
  count: product.count,
  isActive: true,
  createdAt: ago(20),
  updatedAt: now,
}));

const users: Row[] = [
  {
    id: 1,
    phoneNumber: "09120000000",
    phoneVerified: true,
    firstName: "Demo",
    lastName: "Admin",
    address: "تهران، خیابان نمونه",
    ipAddress: "127.0.0.1",
    role: "ADMIN",
    createdAt: ago(120),
    updatedAt: now,
  },
  {
    id: 2,
    phoneNumber: "09121111111",
    phoneVerified: true,
    firstName: "علی",
    lastName: "رضایی",
    address: "تهران، سعادت‌آباد",
    ipAddress: "127.0.0.1",
    role: "CUSTOMER",
    createdAt: ago(45),
    updatedAt: now,
  },
  {
    id: 3,
    phoneNumber: "09122222222",
    phoneVerified: true,
    firstName: "سارا",
    lastName: "محمدی",
    address: "کرج، عظیمیه",
    ipAddress: "127.0.0.1",
    role: "CUSTOMER",
    createdAt: ago(20),
    updatedAt: now,
  },
  {
    id: 4,
    phoneNumber: "09123333333",
    phoneVerified: true,
    firstName: "آرمان",
    lastName: "کریمی",
    address: "اصفهان، چهارباغ",
    ipAddress: "127.0.0.1",
    role: "CUSTOMER",
    createdAt: ago(8),
    updatedAt: now,
  },
];

const orders: Row[] = [
  {
    id: 1001,
    userId: 2,
    firstName: "علی",
    lastName: "رضایی",
    phone: "09121111111",
    address: "تهران، سعادت‌آباد",
    totalPrice: 33150000,
    status: "DELIVERED",
    paymentStatus: "PAID",
    createdAt: ago(18),
    updatedAt: ago(15),
  },
  {
    id: 1002,
    userId: 3,
    firstName: "سارا",
    lastName: "محمدی",
    phone: "09122222222",
    address: "کرج، عظیمیه",
    totalPrice: 46500000,
    status: "PROCESSING",
    paymentStatus: "PAID",
    createdAt: ago(3),
    updatedAt: ago(2),
  },
  {
    id: 1003,
    userId: 4,
    firstName: "آرمان",
    lastName: "کریمی",
    phone: "09123333333",
    address: "اصفهان، چهارباغ",
    totalPrice: 5100000,
    status: "PENDING",
    paymentStatus: "PENDING",
    createdAt: ago(1),
    updatedAt: ago(1),
  },
];

const orderItems: Row[] = [
  {
    id: 1,
    orderId: 1001,
    productId: 1,
    variantId: 1,
    productTitle: products[0].title,
    productPrice: products[0].price,
    productOffer: products[0].offer || 0,
    quantity: 1,
    totalPrice: products[0].price,
    createdAt: ago(18),
  },
  {
    id: 2,
    orderId: 1001,
    productId: 19,
    variantId: 19,
    productTitle: products[18].title,
    productPrice: products[18].price,
    productOffer: products[18].offer || 0,
    quantity: 1,
    totalPrice: products[18].price,
    createdAt: ago(18),
  },
  {
    id: 3,
    orderId: 1002,
    productId: 9,
    variantId: 9,
    productTitle: products[8].title,
    productPrice: products[8].price,
    productOffer: products[8].offer || 0,
    quantity: 1,
    totalPrice: products[8].price,
    createdAt: ago(3),
  },
  {
    id: 4,
    orderId: 1003,
    productId: 20,
    variantId: 20,
    productTitle: products[19].title,
    productPrice: products[19].price,
    productOffer: products[19].offer || 0,
    quantity: 1,
    totalPrice: products[19].price,
    createdAt: ago(1),
  },
];

const payments: Row[] = [
  {
    id: 1,
    orderId: 1001,
    amount: 33150000,
    authority: "DEMO-AUTH-1001",
    transactionId: "DEMO-REF-1001",
    status: "PAID",
    paidAt: ago(18),
    createdAt: ago(18),
    updatedAt: ago(18),
  },
  {
    id: 2,
    orderId: 1002,
    amount: 46500000,
    authority: "DEMO-AUTH-1002",
    transactionId: "DEMO-REF-1002",
    status: "PAID",
    paidAt: ago(3),
    createdAt: ago(3),
    updatedAt: ago(3),
  },
  {
    id: 3,
    orderId: 1003,
    amount: 5100000,
    authority: "DEMO-AUTH-1003",
    transactionId: null,
    status: "PENDING",
    paidAt: null,
    createdAt: ago(1),
    updatedAt: ago(1),
  },
];

const banners: Row[] = bannerImages.map((url, index) => ({
  id: index + 1,
  url,
  createdAt: ago(10 - index),
  updatedAt: now,
}));

const state: Record<ModelName, Row[]> = {
  user: users,
  session: [],

  cart: [
    {
      id: 1,
      userId: 2,
      createdAt: ago(10),
      updatedAt: now,
    },
  ],

  cartItem: [
    {
      id: 1,
      cartId: 1,
      productId: 19,
      variantId: 19,
      quantity: 1,
      createdAt: ago(1),
      updatedAt: now,
    },
  ],

  favorite: [
    {
      id: 1,
      userId: 2,
      productId: 1,
      createdAt: ago(4),
    },
    {
      id: 2,
      userId: 2,
      productId: 10,
      createdAt: ago(2),
    },
  ],

  category: categories,
  product: products,
  productVariant: variants,
  order: orders,
  orderItem: orderItems,
  payment: payments,
  banner: banners,
};

const counters: Record<ModelName, number> = Object.fromEntries(
  Object.entries(state).map(([key, rows]) => [
    key,
    Math.max(0, ...rows.map((row) => Number(row.id) || 0)) + 1,
  ])
) as Record<ModelName, number>;

const relation: Record<
  string,
  Record<
    string,
    {
      model: ModelName;
      many: boolean;
      local: string;
      foreign: string;
    }
  >
> = {
  user: {
    cart: {
      model: "cart",
      many: false,
      local: "id",
      foreign: "userId",
    },
    favorites: {
      model: "favorite",
      many: true,
      local: "id",
      foreign: "userId",
    },
    orders: {
      model: "order",
      many: true,
      local: "id",
      foreign: "userId",
    },
    sessions: {
      model: "session",
      many: true,
      local: "id",
      foreign: "userId",
    },
  },

  session: {
    user: {
      model: "user",
      many: false,
      local: "userId",
      foreign: "id",
    },
  },

  cart: {
    items: {
      model: "cartItem",
      many: true,
      local: "id",
      foreign: "cartId",
    },
    user: {
      model: "user",
      many: false,
      local: "userId",
      foreign: "id",
    },
  },

  cartItem: {
    cart: {
      model: "cart",
      many: false,
      local: "cartId",
      foreign: "id",
    },
    product: {
      model: "product",
      many: false,
      local: "productId",
      foreign: "id",
    },
    variant: {
      model: "productVariant",
      many: false,
      local: "variantId",
      foreign: "id",
    },
  },

  favorite: {
    user: {
      model: "user",
      many: false,
      local: "userId",
      foreign: "id",
    },
    product: {
      model: "product",
      many: false,
      local: "productId",
      foreign: "id",
    },
  },

  category: {
    products: {
      model: "product",
      many: true,
      local: "id",
      foreign: "categoryId",
    },
  },

  product: {
    category: {
      model: "category",
      many: false,
      local: "categoryId",
      foreign: "id",
    },
    variants: {
      model: "productVariant",
      many: true,
      local: "id",
      foreign: "productId",
    },
    cartItems: {
      model: "cartItem",
      many: true,
      local: "id",
      foreign: "productId",
    },
    favorites: {
      model: "favorite",
      many: true,
      local: "id",
      foreign: "productId",
    },
    orderItems: {
      model: "orderItem",
      many: true,
      local: "id",
      foreign: "productId",
    },
  },

  productVariant: {
    product: {
      model: "product",
      many: false,
      local: "productId",
      foreign: "id",
    },
    cartItems: {
      model: "cartItem",
      many: true,
      local: "id",
      foreign: "variantId",
    },
    orderItems: {
      model: "orderItem",
      many: true,
      local: "id",
      foreign: "variantId",
    },
  },

  order: {
    user: {
      model: "user",
      many: false,
      local: "userId",
      foreign: "id",
    },
    items: {
      model: "orderItem",
      many: true,
      local: "id",
      foreign: "orderId",
    },
    payments: {
      model: "payment",
      many: true,
      local: "id",
      foreign: "orderId",
    },
  },

  orderItem: {
    order: {
      model: "order",
      many: false,
      local: "orderId",
      foreign: "id",
    },
    product: {
      model: "product",
      many: false,
      local: "productId",
      foreign: "id",
    },
    variant: {
      model: "productVariant",
      many: false,
      local: "variantId",
      foreign: "id",
    },
  },

  payment: {
    order: {
      model: "order",
      many: false,
      local: "orderId",
      foreign: "id",
    },
  },
};

function matches(row: Row, where: any, model: ModelName): boolean {
  if (!where) return true;
  for (const [key, expected] of Object.entries(where)) {
    if (key === "AND") { if (!(Array.isArray(expected) ? expected : [expected]).every((w: any) => matches(row, w, model))) return false; continue; }
    if (key === "OR") { if (!(expected as any[]).some(w => matches(row, w, model))) return false; continue; }
    if (key === "NOT") { if (matches(row, expected, model)) return false; continue; }
    const rel = relation[model]?.[key];
    if (rel) {
      const related = rel.many ? state[rel.model].filter(x => x[rel.foreign] === row[rel.local]) : state[rel.model].find(x => x[rel.foreign] === row[rel.local]);
      if (rel.many && (expected as any).some !== undefined) { if (!(related as Row[]).some(x => matches(x, (expected as any).some, rel.model))) return false; }
      else if (rel.many && (expected as any).none !== undefined) { if ((related as Row[]).some(x => matches(x, (expected as any).none, rel.model))) return false; }
      else if (rel.many && (expected as any).every !== undefined) { if (!(related as Row[]).every(x => matches(x, (expected as any).every, rel.model))) return false; }
      else if (rel.many) { if (!(related as Row[]).length) return false; }
      else if (!related || !matches(related, expected, rel.model)) return false;
      continue;
    }
    const actual = row[key];
    if (expected && typeof expected === "object" && !(expected instanceof Date) && !Array.isArray(expected)) {
      for (const [op, value] of Object.entries(expected)) {
        const a = actual instanceof Date ? actual.getTime() : actual;
        const b = value instanceof Date ? value.getTime() : value;
        if (op === "equals" && a !== b) return false;
        if (op === "in" && !(value as any[]).includes(actual)) return false;
        if (op === "notIn" && (value as any[]).includes(actual)) return false;
        if (op === "contains" && !(String(actual ?? "").toLowerCase().includes(String(value).toLowerCase()))) return false;
        if (op === "startsWith" && !String(actual ?? "").startsWith(String(value))) return false;
        if (op === "gt" && !(a > (b as any))) return false;
        if (op === "gte" && !(a >= (b as any))) return false;
        if (op === "lt" && !(a < (b as any))) return false;
        if (op === "lte" && !(a <= (b as any))) return false;
        if (op === "not" && (typeof value === "object" ? matches({ [key]: actual }, { [key]: value }, model) : actual === value)) return false;
      }
    } else if (actual !== expected) return false;
  }
  return true;
}

function project(row: Row, model: ModelName, args: any = {}): Row {
  const result: Row = { ...row };
  const selections = args.include || args.select;
  if (selections) {
    for (const [key, config] of Object.entries(selections)) {
      if (config === false) { delete result[key]; continue; }
      if (key === "_count") {
        const countSelect = (config as any)?.select || {};
        result._count = {};
        for (const [countKey, enabled] of Object.entries(countSelect)) {
          if (!enabled) continue;
          const countRel = relation[model]?.[countKey];
          if (countRel?.many) result._count[countKey] = state[countRel.model].filter(x => x[countRel.foreign] === row[countRel.local]).length;
        }
        continue;
      }
      const rel = relation[model]?.[key];
      if (!rel) { if (args.select && config !== true) delete result[key]; continue; }
      let related: any = rel.many ? state[rel.model].filter(x => x[rel.foreign] === row[rel.local]) : state[rel.model].find(x => x[rel.foreign] === row[rel.local]) || null;
      const opts = config === true ? {} : config as any;
      if (rel.many) {
        related = (related as Row[]).filter(x => matches(x, opts.where, rel.model));
        if (opts.orderBy) related = sortRows(related, opts.orderBy);
        if (opts.cursor) { const idx = related.findIndex((x: Row) => x.id === opts.cursor.id); if (idx >= 0) related = related.slice(idx + (opts.skip || 0)); }
        if (opts.skip && !opts.cursor) related = related.slice(opts.skip);
        if (opts.take !== undefined) related = opts.take < 0 ? related.slice(opts.take) : related.slice(0, opts.take);
        related = related.map((x: Row) => project(x, rel.model, opts));
      } else if (related) related = project(related, rel.model, opts);
      result[key] = related;
    }
  }
  if (args.select) {
    for (const key of Object.keys(result)) if (!(key in args.select)) delete result[key];
  }
  return result;
}
function sortRows(rows: Row[], orderBy: any): Row[] {
  const rules = Array.isArray(orderBy) ? orderBy : [orderBy];
  return [...rows].sort((a,b) => { for (const rule of rules) for (const [key, dir] of Object.entries(rule)) { const av = a[key] instanceof Date ? a[key].getTime() : a[key]; const bv = b[key] instanceof Date ? b[key].getTime() : b[key]; if (av < bv) return dir === "desc" ? 1 : -1; if (av > bv) return dir === "desc" ? -1 : 1; } return 0; });
}
function applyData(row: Row, data: Row) {
  for (const [key, value] of Object.entries(data || {})) {
    if (value && typeof value === "object" && !Array.isArray(value) && !(value instanceof Date)) {
      if ("increment" in value) row[key] = (row[key] || 0) + Number((value as any).increment);
      else if ("decrement" in value) row[key] = (row[key] || 0) - Number((value as any).decrement);
      else if ("set" in value) row[key] = (value as any).set;
      else row[key] = value;
    } else row[key] = value;
  }
  row.updatedAt = now;
}
function makeModel(model: ModelName): any {
  const rows = () => state[model];
  return {
    findMany: async (args: any = {}) => { let found = rows().filter(x => matches(x, args.where, model)); if (args.orderBy) found = sortRows(found, args.orderBy); if (args.cursor) { const i = found.findIndex(x => x.id === args.cursor.id); if (i >= 0) found = found.slice(i + (args.skip || 0)); } else if (args.skip) found = found.slice(args.skip); if (args.take !== undefined) found = args.take < 0 ? found.slice(args.take) : found.slice(0, args.take); return found.map(x => project(x, model, args)); },
    findFirst: async (args: any = {}) => { const found = rows().filter(x => matches(x, args.where, model)); const row = args.orderBy ? sortRows(found, args.orderBy)[0] : found[0]; return row ? project(row, model, args) : null; },
    findUnique: async (args: any = {}) => { const row = rows().find(x => matches(x, args.where, model)); return row ? project(row, model, args) : null; },
    count: async (args: any = {}) => rows().filter(x => matches(x, args.where, model)).length,
    create: async (args: any = {}) => {
      const data = { ...args.data };
      const uniqueFields: Partial<Record<ModelName, string[]>> = {
        user: ["phoneNumber"], category: ["name", "slug"], product: ["slug"],
        payment: ["authority"], favorite: ["userId", "productId"],
      };
      for (const field of uniqueFields[model] || []) {
        if (data[field] !== undefined && rows().some(existing => existing[field] === data[field] && (model !== "favorite" || existing.userId === data.userId && existing.productId === data.productId))) {
          throw new DemoKnownRequestError("P2002", { target: [field] });
        }
      }
      const nestedVariants = data.variants?.create;
      const nestedItems = data.items?.create;
      delete data.variants;
      delete data.items;
      const id = data.id ?? counters[model]++;
      const created: Row = { id, createdAt: now, updatedAt: now, ...data };
      state[model].push(created);
      if (model === "product" && nestedVariants) {
        for (const variant of nestedVariants) state.productVariant.push({ id: counters.productVariant++, productId: id, createdAt: now, updatedAt: now, isActive: true, ...variant });
      }
      if (model === "order" && nestedItems) {
        for (const item of nestedItems) {
          const normalized = { ...item };
          if (normalized.product?.connect) normalized.productId = normalized.product.connect.id;
          if (normalized.variant?.connect) normalized.variantId = normalized.variant.connect.id;
          delete normalized.product; delete normalized.variant;
          state.orderItem.push({ id: counters.orderItem++, orderId: id, createdAt: now, ...normalized });
        }
      }
      if (model === "cart" && nestedItems) {
        for (const item of nestedItems) state.cartItem.push({ id: counters.cartItem++, cartId: id, createdAt: now, updatedAt: now, ...item });
      }
      return project(created, model, args);
    },
    update: async (args: any = {}) => { const row = rows().find(x => matches(x, args.where, model)); if (!row) throw new Error(`${model} record not found`); applyData(row, args.data); return project(row, model, args); },
    updateMany: async (args: any = {}) => { const found = rows().filter(x => matches(x, args.where, model)); found.forEach(x => applyData(x, args.data)); return { count: found.length }; },
    delete: async (args: any = {}) => { const i = rows().findIndex(x => matches(x, args.where, model)); if (i < 0) throw new Error(`${model} record not found`); const [deleted] = rows().splice(i, 1); return project(deleted, model, args); },
    deleteMany: async (args: any = {}) => { const before = rows().length; state[model] = rows().filter(x => !matches(x, args.where, model)); return { count: before - state[model].length }; },
    aggregate: async (args: any = {}) => { const found = rows().filter(x => matches(x, args.where, model)); const result: Row = {}; if (args._sum) { result._sum = {}; for (const key of Object.keys(args._sum)) result._sum[key] = found.reduce((sum, x) => sum + (Number(x[key]) || 0), 0) || null; } if (args._count) result._count = args._count === true ? found.length : Object.fromEntries(Object.keys(args._count).map(k => [k, found.length])); if (args._avg) { result._avg = {}; for (const key of Object.keys(args._avg)) result._avg[key] = found.length ? found.reduce((sum,x)=>sum+(Number(x[key])||0),0)/found.length : null; } return result; },
    groupBy: async (args: any = {}) => { const found = rows().filter(x => matches(x, args.where, model)); const groups = new Map<string, Row[]>(); for (const row of found) { const key = JSON.stringify((args.by || []).map((k: string) => row[k])); groups.set(key, [...(groups.get(key) || []), row]); } return [...groups.values()].map(group => { const out: Row = {}; for (const key of args.by || []) out[key] = group[0][key]; if (args._count) out._count = { id: group.length }; if (args._sum) out._sum = Object.fromEntries(Object.keys(args._sum).map(k => [k, group.reduce((s,x)=>s+(Number(x[k])||0),0)])); return out; }); },
  };
}
const client: any = Object.fromEntries((Object.keys(state) as ModelName[]).map(name => [name, makeModel(name)]));
client.$transaction = async (operation: any) => {
  if (typeof operation !== "function") return Promise.all(operation);
  const snapshot = structuredClone(state);
  const counterSnapshot = { ...counters };
  try {
    return await operation(client);
  } catch (error) {
    for (const key of Object.keys(state) as ModelName[]) state[key] = snapshot[key];
    Object.assign(counters, counterSnapshot);
    throw error;
  }
};
client.$disconnect = async () => undefined;
export const demoStore: { [key: string]: any; $transaction: (operation: (tx: any) => Promise<any>) => Promise<any> } = client;
export class DemoKnownRequestError extends Error { code: string; meta: any; constructor(code: string, meta?: any) { super("Demo data constraint error"); this.code = code; this.meta = meta; } }
