const { cloudEnvId } = require("./project-env.js");

const COLLECTION_PRIMARY = "Agent-database";
const COLLECTION_LEGACY = "agent_kb";

const WEATHER_USER_RE =
  /天气|气温|温度|降雨|下雨|下雪|多云|晴天|阴天|气象|预报|风力|高低温|降温|升温/;

function rowMatchesWeatherIntent(row) {
  const trig = row.triggers || [];
  for (let i = 0; i < trig.length; i++) {
    if (/天气|气象|气温|预报/.test(String(trig[i]))) return true;
  }
  return false;
}

function matchRows(rows, q) {
  const sorted = rows.slice().sort((a, b) => (b.priority || 0) - (a.priority || 0));
  const weatherAsk = WEATHER_USER_RE.test(q);
  for (let i = 0; i < sorted.length; i++) {
    const row = sorted[i];
    if (row.exact && row.exact === q && row.answer) return row.answer;
  }
  for (let j = 0; j < sorted.length; j++) {
    const row = sorted[j];
    if (!row.triggers || !row.triggers.length) continue;
    if (weatherAsk && !rowMatchesWeatherIntent(row)) continue;
    const needAll = row.needAll !== false;
    const ok = needAll
      ? row.triggers.every((t) => q.indexOf(t) !== -1)
      : row.triggers.some((t) => q.indexOf(t) !== -1);
    if (ok && row.answer) return row.answer;
  }
  return null;
}

function docsToRows(docs) {
  const rows = [];
  if (!docs || !docs.length) return rows;
  for (let i = 0; i < docs.length; i++) {
    const doc = docs[i];
    if (doc.records && Array.isArray(doc.records)) {
      for (let k = 0; k < doc.records.length; k++) {
        const r = doc.records[k];
        if (r && typeof r === "object" && r.answer) rows.push(r);
      }
    } else if (doc.answer && (doc.exact || (doc.triggers && doc.triggers.length))) {
      rows.push({
        exact: doc.exact,
        triggers: doc.triggers,
        needAll: doc.needAll,
        priority: doc.priority,
        answer: doc.answer
      });
    }
  }
  return rows;
}

function findKnowledgeInCloud(question) {
  const q = String(question || "").trim();
  if (!q) return Promise.resolve(null);
  if (!cloudEnvId || !wx.cloud || typeof wx.cloud.database !== "function") {
    return Promise.resolve(null);
  }
  const db = wx.cloud.database();
  async function findInCollections() {
    for (const name of [COLLECTION_PRIMARY, COLLECTION_LEGACY]) {
      try {
        const response = await db.collection(name).get();
        const answer = matchRows(docsToRows(response.data), q);
        if (answer) return answer;
      } catch (err) {
        console.warn("[cloud-kb]", name, err.errMsg || err.message);
      }
    }
    return null;
  }
  return findInCollections();
}

function resolveKnowledge(text, localFallback) {
  return findKnowledgeInCloud(text).then((cloudAns) => {
    if (cloudAns) return cloudAns;
    return localFallback ? localFallback(text) : null;
  });
}

module.exports = {
  COLLECTION_PRIMARY,
  COLLECTION_LEGACY,
  findKnowledgeInCloud,
  resolveKnowledge
};
