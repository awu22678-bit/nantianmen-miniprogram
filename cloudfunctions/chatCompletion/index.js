const https = require("https");
const cloud = require("wx-server-sdk");

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 4000;
const TIMEOUT_MS = 25000;
const SYSTEM_PROMPT =
  "你是南天门旅游小程序的布谷仙助手，用简体中文纯文本回答，保持与【资料库】的口径一致。" +
  "路线、营业、票价、交通和入园限制等易变信息以景区公告为准。" +
  "你没有实时天气接口。请明确说明这一点，只给出常见季节特征、出行建议和查询途径，" +
  "不要编造当前气温、逐小时天气或实时预报。";

function normalizeMessages(input) {
  if (!Array.isArray(input) || !input.length || input.length > MAX_MESSAGES) return null;
  const messages = [];
  for (const message of input) {
    if (!message || !["user", "assistant"].includes(message.role)) return null;
    if (typeof message.content !== "string") return null;
    const content = message.content.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH) return null;
    messages.push({ role: message.role, content });
  }
  return messages[messages.length - 1].role === "user" ? messages : null;
}

function requestCompletion(apiKey, messages) {
  const body = JSON.stringify({
    model: process.env.DEEPSEEK_MODEL || "deepseek-chat",
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    max_tokens: 768,
    stream: false
  });
  return new Promise((resolve, reject) => {
    const req = https.request("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(body),
        Authorization: `Bearer ${apiKey}`
      }
    }, (res) => {
      let response = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => {
        response += chunk;
        if (response.length > 512 * 1024) req.destroy(new Error("Response too large"));
      });
      res.on("error", reject);
      res.on("end", () => {
        try {
          if (res.statusCode !== 200) throw new Error(`Upstream HTTP ${res.statusCode}`);
          const payload = JSON.parse(response);
          const reply = payload.choices?.[0]?.message?.content;
          if (typeof reply !== "string" || !reply.trim()) throw new Error("Empty reply");
          resolve(reply.trim());
        } catch (error) {
          reject(error);
        }
      });
    });
    const timer = setTimeout(() => req.destroy(new Error("Upstream timeout")), TIMEOUT_MS);
    req.once("close", () => clearTimeout(timer));
    req.on("error", reject);
    req.end(body);
  });
}

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const allowed = new Set((process.env.CHAT_ALLOWED_OPENIDS || "")
    .split(",").map((openid) => openid.trim()).filter(Boolean));
  if (!OPENID || !allowed.has(OPENID)) {
    return { ok: false, error: "当前账号未获大模型体验权限，可以继续使用常见问题。" };
  }
  const apiKey = (process.env.DEEPSEEK_API_KEY || "").trim();
  if (!apiKey) return { ok: false, error: "大模型服务尚未配置。" };
  const messages = normalizeMessages(event && event.messages);
  if (!messages) return { ok: false, error: "消息格式有误或内容过长。" };
  try {
    return { ok: true, reply: await requestCompletion(apiKey, messages) };
  } catch (error) {
    console.warn("[chatCompletion]", error.code || error.name);
    return { ok: false, error: "大模型服务暂不可用，请稍后重试。" };
  }
};
