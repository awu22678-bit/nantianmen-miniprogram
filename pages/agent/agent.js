const { chatCompletion } = require("../../utils/deepseek.js");
const { findKnowledgeAnswer } = require("../../utils/agent-kb.js");
const { resolveKnowledge } = require("../../utils/cloud-kb.js");
const { ipAgent } = require("../../utils/cloud-assets.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");
const { getRecordRecognitionManager } = require("../../utils/wechat-si.js");
const { plainReplyText } = require("../../utils/reply-plain.js");

const faqs = [
  "南天门的线路推荐",
  "南天门的特色美食",
  "如何预订热门景区",
  "南天门的自然美丽风光"
];

function toApiMessages(uiMessages) {
  const list = [];
  for (let i = 0; i < uiMessages.length; i++) {
    const m = uiMessages[i];
    if (m.loading) continue;
    if (m.role === "user") list.push({ role: "user", content: m.text });
    if (m.role === "bot")
      list.push({ role: "assistant", content: plainReplyText(m.text) });
  }
  return list.slice(-12);
}

function scrollBottom(page) {
  page.setData({ scrollId: "" }, () => {
    page.setData({ scrollId: "anchor-bottom" });
  });
}

Page({
  data: {
    ipFigure: ipAgent,
    faqs,
    chips: faqs,
    messages: [],
    scrollId: "",
    sending: false,
    inputText: "",
    inputMode: "text",
    recoActive: false
  },
  onLoad() {
    getUrlMap([ipAgent]).then((m) => {
      this.setData({ ipFigure: mapUrl(m, ipAgent) });
    });
    this._recoBusy = false;
  },
  _bindPluginRecoHandlers(manager) {
    const page = this;
    manager.onStop = (res) => {
      page.setData({ recoActive: false });
      page._recoBusy = false;
      const t = (res && res.result ? res.result : "").trim();
      if (t) page.sendUserText(t);
      else wx.showToast({ title: "未识别到内容", icon: "none" });
    };
    manager.onError = (res) => {
      page.setData({ recoActive: false });
      page._recoBusy = false;
      const msg = res && res.msg ? res.msg : "语音识别失败";
      wx.showToast({ title: String(msg).slice(0, 16), icon: "none" });
    };
  },
  onSpeakTouchStart() {
    if (this.data.sending || this._recoBusy) return;
    wx.authorize({
      scope: "scope.record",
      success: () => {
        const manager = getRecordRecognitionManager();
        if (!manager) {
          wx.showToast({
            title: "请先在后台添加同声传译插件",
            icon: "none"
          });
          return;
        }
        this._bindPluginRecoHandlers(manager);
        this._recoBusy = true;
        this.setData({ recoActive: true });
        try {
          manager.start({ duration: 60000, lang: "zh_CN" });
        } catch (e) {
          this._recoBusy = false;
          this.setData({ recoActive: false });
          wx.showToast({ title: "无法启动识别", icon: "none" });
        }
      },
      fail: () => {
        wx.showModal({
          title: "需要录音权限",
          content: "同声传译需要麦克风，请在设置中开启。",
          confirmText: "去设置",
          success: (r) => {
            if (r.confirm) wx.openSetting();
          }
        });
      }
    });
  },
  onSpeakTouchEnd() {
    const manager = getRecordRecognitionManager();
    if (manager) {
      try {
        manager.stop();
      } catch (e) {
        this.setData({ recoActive: false });
        this._recoBusy = false;
      }
    } else {
      this.setData({ recoActive: false });
      this._recoBusy = false;
    }
  },
  sendUserText(text) {
    if (this.data.sending) return;
    const raw = String(text || "").trim();
    if (!raw) return;
    const userMsgs = this.data.messages.concat([{ role: "user", text: raw }]);
    this.setData({ messages: userMsgs, sending: true }, () => scrollBottom(this));

    resolveKnowledge(raw, findKnowledgeAnswer)
      .then((kb) => {
        if (kb) {
          const out = plainReplyText(kb);
          const messages = userMsgs.concat([{ role: "bot", text: out }]);
          this.setData({ messages, sending: false }, () => scrollBottom(this));
          return;
        }
        const pending = userMsgs.concat([
          { role: "bot", text: "思考中…", loading: true }
        ]);
        this.setData(
          { messages: pending, sending: true },
          () => scrollBottom(this)
        );
        return chatCompletion(toApiMessages(userMsgs))
          .then((reply) => {
            const messages = userMsgs.concat([
              { role: "bot", text: plainReplyText(reply) }
            ]);
            this.setData(
              { messages, sending: false },
              () => scrollBottom(this)
            );
          })
          .catch((err) => {
            console.error("[deepseek]", err);
            const messages = userMsgs.concat([
              {
                role: "bot",
                text: err.message || "暂时无法连接大模型，请稍后重试。"
              }
            ]);
            this.setData(
              { messages, sending: false },
              () => scrollBottom(this)
            );
            wx.showToast({ title: "大模型请求失败", icon: "none" });
          });
      })
      .catch((err) => {
        console.error("[resolveKnowledge]", err);
        this.setData({ sending: false });
        wx.showToast({ title: "问答暂时不可用", icon: "none" });
      });
  },
  onFaqTap(e) {
    const text = e.currentTarget.dataset.text;
    this.sendUserText(text);
  },
  onInput(e) {
    this.setData({ inputText: e.detail.value });
  },
  onSendText() {
    const t = (this.data.inputText || "").trim();
    if (!t) return;
    this.sendUserText(t);
    this.setData({ inputText: "" });
  },
  onToggleInputMode() {
    const next = this.data.inputMode === "text" ? "voice" : "text";
    this.setData({ inputMode: next });
  },
  onRefreshFaq() {
    wx.showToast({ title: "已换一换", icon: "none" });
  }
});
