const FREE_SHIPPING_MIN = 99;
const SHIPPING_FEE = 8;
const DISCOUNT_STEPS = [
  { min: 199, off: 20, label: "满199减20" },
  { min: 129, off: 10, label: "满129减10" }
];

function goodsSubtotal(lines) {
  return lines.reduce((s, x) => s + x.price * x.qty, 0);
}

function computeOrder(lines) {
  const goods = Math.round(goodsSubtotal(lines) * 100) / 100;
  const shipping = goods <= 0 ? 0 : goods >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const shipNote =
    goods <= 0
      ? ""
      : shipping === 0
        ? `已满¥${FREE_SHIPPING_MIN}免邮`
        : `未满¥${FREE_SHIPPING_MIN}，运费¥${SHIPPING_FEE}`;
  let discount = 0;
  let discountLabel = "";
  const tiers = DISCOUNT_STEPS.slice().sort((a, b) => b.min - a.min);
  for (const r of tiers) {
    if (goods >= r.min) {
      discount = r.off;
      discountLabel = r.label;
      break;
    }
  }
  const pay = Math.max(0, Math.round((goods + shipping - discount) * 100) / 100);
  return {
    goods,
    shipping,
    shipNote,
    discount,
    discountLabel,
    pay
  };
}

module.exports = {
  computeOrder,
  FREE_SHIPPING_MIN,
  SHIPPING_FEE,
  DISCOUNT_STEPS
};
