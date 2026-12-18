const {
  productGiftbox,
  productMuer,
  productHoney,
  productDuckEgg,
  heavenBlindbox,
  u
} = require("./cloud-assets.js");

const reviews3 = (a, b, c) => [
  { user: "云**", stars: 5, text: a },
  { user: "松**", stars: 5, text: b },
  { user: "溪**", stars: 4, text: c }
];

const catalog = {
  canvas_bag: {
    title: "帆布包",
    price: "29.00",
    img: u("wc-canvas-bag.png"),
    desc: "29元。\n\n比故宫同类（39元+）低25%，对标高校文创25-35元。",
    sold: 278,
    goodRate: "97.6",
    reviewCount: 71,
    reviews: reviews3("能装笔记本。", "肩带略宽不累。", "浅色注意防污。")
  },
  keychain: {
    title: "钥匙扣",
    price: "15.00",
    img: u("wc-keychain.png"),
    desc: "15元。\n\n对标景区钥匙扣19.9元，低20%。",
    sold: 521,
    goodRate: "98.4",
    reviewCount: 132,
    reviews: reviews3("有分量。", "扣环结实。", "朋友问链接。")
  },
  standee: {
    title: "立牌",
    price: "29.00",
    img: u("wc-standee.png"),
    desc: "29元。\n\n比同类IP立牌（39元+）低25%。",
    sold: 412,
    goodRate: "98.1",
    reviewCount: 98,
    reviews: reviews3("图案清楚。", "底座稳。", "包装完好。")
  },
  pillow: {
    title: "抱枕",
    price: "39.00",
    img: u("wc-pillow.png"),
    desc: "39元。\n\n比故宫/景区抱枕（59元+）低30%，对标高校文创35-45元。",
    sold: 195,
    goodRate: "98.0",
    reviewCount: 56,
    reviews: reviews3("抱着软。", "印花清楚。", "拉链顺滑。")
  },
  mug: {
    title: "马克杯",
    price: "25.00",
    img: u("wc-mug.png"),
    desc: "25元。\n\n比故宫马克杯（39元+）低35%，对标高校文创24.5-35元。",
    sold: 256,
    goodRate: "97.8",
    reviewCount: 67,
    reviews: reviews3("握感舒服。", "印花耐看。", "微波前请看说明。")
  },
  silk_mask: {
    title: "真丝眼罩",
    price: "59.00",
    img: u("wc-silk-mask.png"),
    desc: "59元。\n\n比敦煌文创眼罩（129元）低50%+，对标同类真丝眼罩79-99元。",
    sold: 142,
    goodRate: "97.9",
    reviewCount: 41,
    reviews: reviews3("触感滑。", "松紧可调。", "旅行好用。")
  },
  desk_lamp: {
    title: "台灯",
    price: "59.00",
    img: u("wc-lamp.png"),
    desc: "59元。\n\n比故宫同类宫灯（99元+）低40%，对标国潮小夜灯69-99元。",
    sold: 188,
    goodRate: "98.2",
    reviewCount: 52,
    reviews: reviews3("光色柔和。", "造型好搭。", "开关顺手。")
  },
  skateboard: {
    title: "滑板",
    price: "169.00",
    img: u("wc-skateboard.png"),
    desc: "169元。\n\n比同类IP滑板（229元+）低25%，对标入门刷街板159-199元。",
    sold: 74,
    goodRate: "97.5",
    reviewCount: 22,
    reviews: reviews3("板面结实。", "轮子顺滑。", "新手够用。")
  },
  umbrella: {
    title: "雨伞",
    price: "59.00",
    img: u("wc-umbrella.png"),
    desc: "59元。\n\n比故宫雨伞（79元+）低35%，对标同类国风伞59-79元。",
    sold: 163,
    goodRate: "97.7",
    reviewCount: 48,
    reviews: reviews3("伞骨够牢。", "图案好看。", "略重但稳。")
  },
  phone_case: {
    title: "手机壳",
    price: "19.00",
    img: u("wc-phone-case.png"),
    desc: "19元。\n\n比故宫手机壳（29元+）低30%，对标定制手机壳15-25元。",
    sold: 433,
    goodRate: "97.2",
    reviewCount: 118,
    reviews: reviews3("孔位准。", "手感不滑。", "图案耐看。")
  },
  calendar: {
    title: "台历",
    price: "35.00",
    img: u("wc-calendar.png"),
    desc: "35元。\n\n对标高校文创台历39元。",
    sold: 201,
    goodRate: "98.0",
    reviewCount: 61,
    reviews: reviews3("纸质厚实。", "月历清晰。", "摆在桌上刚好。")
  },
  blindbox: {
    title: "盲盒",
    price: "45.00",
    img: heavenBlindbox,
    desc: "45元。\n\n比一线IP盲盒（69元）低，对标景区盲盒49元。",
    sold: 612,
    goodRate: "97.1",
    reviewCount: 201,
    reviews: reviews3("抽中隐藏款开心。", "做工不错。", "重复了想换。")
  },
  notebook: {
    title: "笔记本",
    price: "25.00",
    img: u("wc-notebook.png"),
    desc: "25元。\n\n比故宫同类（39元）低33%，对标高校笔记本25-35元。",
    sold: 329,
    goodRate: "97.9",
    reviewCount: 88,
    reviews: reviews3("书写顺滑。", "封面有质感。", "通勤够用。")
  },
  wood_bird: {
    title: "木质小鸟雕塑",
    price: "55.00",
    img: u("wc-wood-bird.png"),
    desc: "55元。\n\n比故宫同类（69元）低，对标景区木雕59元。",
    sold: 91,
    goodRate: "97.4",
    reviewCount: 27,
    reviews: reviews3("可爱。", "当摆件刚好。", "注意防潮。")
  },
  sticker_pack: {
    title: "贴纸包",
    price: "9.00",
    img: u("wc-sticker-pack.png"),
    desc: "9元。\n\n比故宫贴纸（19.9元）低50%，对标高校贴纸9.9元。",
    sold: 445,
    goodRate: "98.3",
    reviewCount: 129,
    reviews: reviews3("粘性够。", "图案多。", "贴手账刚好。")
  },
  giftbox_std: {
    title: "南天门 | 农产礼盒·标准装",
    price: "98.00",
    img: productGiftbox,
    desc: "蜂蜜小样 + 木耳便携装 + 咸鸭蛋各一，村民分拣打包。适合自留与走访。",
    sold: 428,
    goodRate: "98.8",
    reviewCount: 156,
    reviews: reviews3("一盒尝三种，省事。", "分量刚好不浪费。", "礼盒绳结结实。")
  },
  muer: {
    title: "南天门高山木耳 便携装",
    price: "68.00",
    img: productMuer,
    desc: "南天门产区优质木耳，肉厚爽脆。村民选拣日晒。",
    sold: 356,
    goodRate: "98.5",
    reviewCount: 124,
    reviews: reviews3("泡发后很肥厚。", "炒菜凉拌都行。", "包装密封好。")
  },
  honey: {
    title: "野生百花蜜 500g 玻璃瓶装",
    price: "128.00",
    img: productHoney,
    desc: "自然成熟百花蜜，清透甘甜。小批灌装。",
    sold: 512,
    goodRate: "99.0",
    reviewCount: 198,
    reviews: reviews3("冲水花香很明显。", "玻璃瓶装安心。", "略结晶正常。")
  },
  yadan: {
    title: "古法咸鸭蛋 礼盒装",
    price: "72.00",
    img: productDuckEgg,
    desc: "传统腌制，沙糯流油。礼盒海绵衬垫防碎。",
    sold: 230,
    goodRate: "97.6",
    reviewCount: 88,
    reviews: reviews3("蛋黄起沙，配粥绝。", "礼盒送长辈合适。", "偏咸口，口淡少蘸。")
  }
};

const culturalIds = [
  "canvas_bag",
  "keychain",
  "standee",
  "pillow",
  "mug",
  "silk_mask",
  "desk_lamp",
  "skateboard",
  "umbrella",
  "phone_case",
  "calendar",
  "blindbox",
  "notebook",
  "wood_bird",
  "sticker_pack"
];

const farmIds = ["muer", "honey", "yadan", "giftbox_std"];

function culturalImgUrls() {
  const urls = [];
  culturalIds.forEach((id) => {
    const p = catalog[id];
    (p.imgs || [p.img]).forEach((u) => urls.push(u));
  });
  return urls;
}

function pickList(ids) {
  return ids.map((id) => {
    const p = catalog[id];
    const imgs = p.imgs || [p.img];
    return {
      id,
      title: p.title,
      price: p.price,
      sold: p.sold,
      img: p.img,
      imgs
    };
  });
}

const productCulturalList = pickList(culturalIds);
const productFarmList = pickList(farmIds);
const productList = [...productCulturalList, ...productFarmList];

function getCatalogItem(id) {
  return catalog[id] || catalog.canvas_bag;
}

module.exports = {
  catalog,
  culturalIds,
  farmIds,
  culturalImgUrls,
  productCulturalList,
  productFarmList,
  productList,
  getCatalogItem
};
