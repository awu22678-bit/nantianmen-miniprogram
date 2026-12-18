const { cloudEnvId } = require("./project-env.js");

async function chatCompletion(messages) {
  if (!cloudEnvId || !wx.cloud || typeof wx.cloud.callFunction !== "function") {
    throw new Error("当前为本地展示模式。可以点击上方的常见问题体验问答。");
  }
  let result;
  try {
    const response = await wx.cloud.callFunction({
      name: "chatCompletion",
      data: { messages }
    });
    result = response.result;
  } catch (err) {
    throw new Error("大模型云函数暂不可用，可以继续浏览常见问题。");
  }
  if (!result || !result.ok || !result.reply) {
    throw new Error((result && result.error) || "暂时无法获取大模型回复。");
  }
  return result.reply;
}

module.exports = { chatCompletion };
