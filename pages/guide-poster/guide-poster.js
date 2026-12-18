const {
  guidePosterFamily,
  guidePosterCouple,
  guidePosterSolo,
  guidePosterPublic
} = require("../../utils/cloud-assets.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");

const POSTERS = {
  family: {
    navTitle: "亲子家庭区",
    posterSrc: guidePosterFamily,
    explainParas: [
      "「南天秘境之旅（家庭版）」面向亲子家庭，以梯田花海为起点：层叠花田舒缓治愈，适合慢走、拍照与亲子共读大自然。沿线可至萌宠互动园，在围栏与工作人员引导下亲近动物，感受山水间的陪伴感。",
      "菜食河浅滩清流浅石，宜赤足亲水、听风歇脚；露营与轻徒步段落鼓励全家迈开脚步，在营地休憩、爬山散步中拉长共处时间。云朵座椅与秋千等打卡点增添童趣；捡蛋等协作小游戏则强化亲子互动，具体开放以当日场次公告为准。"
    ],
    tips: [
      "花海与草坪请勿踩踏花带、攀折植物，拍照时注意脚下与儿童安全。",
      "萌宠互动须家长全程陪同，勿投喂自带食物、勿激怒动物，遵守园区牵引与消毒要求。",
      "浅滩戏水留意水温与防滑，儿童穿戴救生或近身看护，不向河内丢弃垃圾。",
      "徒步与露营关注天气与体力，帐篷与用火仅限指定区域，离场带走垃圾。",
      "打卡点有序排队，设施上勿剧烈摇晃；防晒、补水与驱蚊用品建议随身携带。",
      "捡蛋、研学等活动若限流或需预约，请提前在官方渠道确认并听从现场引导。"
    ]
  },
  couple: {
    navTitle: "情侣疗愈区",
    posterSrc: guidePosterCouple,
    explainParas: [
      "「星河之旅（恋爱版）」主打双人慢行与仪式感：山顶观星台可眺望夜空与山谷，晚风与星河营造浪漫氛围；河畔步道适合牵手漫步，日光与树影下轻松聊天。",
      "冰瀑步道林荫伴水，清风流水贴近自然；河畔露营则可围坐帐篷与野餐，延续白日的松弛与夜晚的静谧。各节点可根据季节与天气组合半日或全日约会线。"
    ],
    tips: [
      "观星、山顶夜游温差大，备外套与薄毯；夜间照明以手电弱光为宜，勿干扰他人。",
      "同心锁、祈福等仪式用品以现场规则为准，勿攀爬栏杆或危险崖边取景。",
      "沿河与林间步道穿防滑舒适鞋，雨季注意泥滑与涨水警示。",
      "冰瀑段临水易滑，勿越护栏，冰面未开放时勿强行进入。",
      "露营需预约指定营位，食品卫生与垃圾分类自理，22:00 后降低音量。",
      "驱蚊与防晒别忽略；贵重首饰在亲水、徒步时建议简装以免遗失。"
    ]
  },
  solo: {
    navTitle: "单人/写生/养生区",
    posterSrc: guidePosterSolo,
    explainParas: [
      "「禅境泉修之旅（单人版）」为独行者、写生与轻养生客群设计：禅艺书院提供书香院落与静坐空间；山林草药区可沿标识认知当归、丹参等乡土草木，独处漫步、拍照记录。",
      "冥想茶室适合慢饮与放空；康养足浴以草本温养舒缓疲劳；草药小课堂便于短时研学；山水写生则可在指定临水平台支画架，把雾霭山峦与荷塘收入画中。"
    ],
    tips: [
      "书院、茶室、冥想空间保持安静，手机静音，勿占座离席过久。",
      "林间徒步自备饮水与简易药品，防蚊虫；保护野生植物，禁止采挖受保护物种。",
      "足浴与康养项目孕妇、高血压、皮肤破损或过敏体质请先咨询工作人员。",
      "写生使用环保洗笔容器，勿向水体直接倾倒颜料；画架勿挡应急通道与主路。",
      "单人活动保持通讯畅通，偏僻路段尽量日间前往并告知同行人或民宿前台。",
      "课堂与体验名额以预约为准，器材与材料费以现场公示为准。"
    ]
  },
  public: {
    navTitle: "全域公共服务区",
    posterSrc: guidePosterPublic,
    explainParas: [
      "「公共服务区（天宫版）」呈现南天门迎宾、农创小铺、咨询处与冰瀑意象等节点：门区文案传递「雄峙南天门，仙韵满山川」的欢迎氛围；农创小铺集中展示鲜食、蜂蜜、茶叶、木耳、咸鸭蛋等村域好物。",
      "咨询处承担问询、便民与应急指引，强调「服务零距离」；冰瀑插画点题冬季限定景观。画面中亦倡导文明旅游与「村民游客一家亲」，体现主客共享的乡村温度。"
    ],
    tips: [
      "抵达后优先在咨询处领取导览图、确认接驳与当日活动，老人儿童可问清无障碍路线。",
      "农创购物认准价签与检疫证明，特产邮寄与退换规则以店铺说明为准。",
      "文明拍照礼让排队，勿触摸展陈、勿堵塞通道；与村民交流礼貌友善。",
      "冬季冰瀑实景若开放，务必遵循防滑与安全围栏提示，勿入未开放冰面。",
      "身体不适或失物求助，请至咨询处或拨打园内紧急电话，说明大致位置坐标。",
      "大宗采购与团队接待可提前预约，避免高峰排队。"
    ]
  }
};

const FAMILY_HOTSPOTS = [
  { key: "terraced", boxStyle: "left:3%;top:6%;width:45%;height:17%;" },
  { key: "pet", boxStyle: "left:52%;top:7%;width:45%;height:17%;" },
  { key: "shallows", boxStyle: "left:3%;top:26%;width:45%;height:15%;" },
  { key: "camp", boxStyle: "left:48%;top:30%;width:49%;height:18%;" },
  { key: "cloud", boxStyle: "left:50%;top:52%;width:46%;height:16%;" },
  { key: "eggs", boxStyle: "left:15%;top:72%;width:70%;height:20%;" }
];

const COUPLE_HOTSPOTS = [
  { key: "star", boxStyle: "left:3%;top:5%;width:48%;height:22%;" },
  { key: "river", boxStyle: "left:52%;top:8%;width:45%;height:20%;" },
  { key: "iceTrail", boxStyle: "left:3%;top:32%;width:48%;height:22%;" },
  { key: "camp", boxStyle: "left:42%;top:58%;width:55%;height:28%;" }
];

const SOLO_HOTSPOTS = [
  { key: "academy", boxStyle: "left:3%;top:5%;width:46%;height:12%;" },
  { key: "herb", boxStyle: "left:52%;top:4%;width:45%;height:12%;" },
  { key: "tea", boxStyle: "left:3%;top:18%;width:48%;height:12%;" },
  { key: "footbath", boxStyle: "left:52%;top:17%;width:45%;height:11%;" },
  { key: "classroom", boxStyle: "left:3%;top:31%;width:48%;height:14%;" },
  { key: "sketch", boxStyle: "left:48%;top:30%;width:49%;height:20%;" }
];

const PUBLIC_HOTSPOTS = [
  { key: "gate", boxStyle: "left:4%;top:6%;width:44%;height:18%;" },
  { key: "shop", boxStyle: "left:52%;top:8%;width:44%;height:18%;" },
  { key: "desk", boxStyle: "left:28%;top:32%;width:52%;height:14%;" },
  { key: "icefall", boxStyle: "left:6%;top:68%;width:38%;height:22%;" }
];

const HOTSPOTS_BY_TYPE = {
  family: FAMILY_HOTSPOTS,
  couple: COUPLE_HOTSPOTS,
  solo: SOLO_HOTSPOTS,
  public: PUBLIC_HOTSPOTS
};

Page({
  data: {
    posterSrc: "",
    explainParas: [],
    explainText: "",
    explainExpanded: false,
    explainNeedToggle: false,
    tips: [],
    showHotspots: false,
    hotspotPack: "",
    hotspots: []
  },

  onLoad(query) {
    const type = query.type || "";
    const pack = POSTERS[type];
    if (!pack) {
      wx.showToast({ title: "内容不存在", icon: "none" });
      setTimeout(() => wx.navigateBack(), 1500);
      return;
    }
    wx.setNavigationBarTitle({ title: pack.navTitle });
    const hotspots = HOTSPOTS_BY_TYPE[type] || null;
    const showHotspots = Boolean(hotspots);
    const explainText = (pack.explainParas || []).join("\n");
    const explainNeedToggle = explainText.replace(/\n/g, "").length > 36;
    const posterSrc = pack.posterSrc;
    this.setData({
      posterSrc,
      explainParas: pack.explainParas,
      explainText,
      explainExpanded: false,
      explainNeedToggle,
      tips: pack.tips,
      showHotspots,
      hotspotPack: showHotspots ? type : "",
      hotspots: showHotspots ? hotspots : []
    });
    getUrlMap([posterSrc]).then((m) => {
      this.setData({ posterSrc: mapUrl(m, posterSrc) });
    });
  },

  toggleExplain() {
    this.setData({ explainExpanded: !this.data.explainExpanded });
  },

  onHotspotTap(e) {
    const key = e.currentTarget.dataset.key;
    const hotspotPack = this.data.hotspotPack;
    if (!key || !hotspotPack) return;
    wx.navigateTo({
      url: `/pages/guide-spot/guide-spot?pack=${hotspotPack}&key=${key}`
    });
  }
});
