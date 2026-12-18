const FAMILY = {
  terraced: {
    title: "梯田花海",
    explain: "层叠花田紫花遍野，风光舒展治愈，适合亲子慢走与拍照。",
    tip: "步道或有坡度，请牵好儿童、穿防滑鞋，勿踏入花带攀折植物。"
  },
  pet: {
    title: "萌宠互动园",
    explain: "亲近山水、与萌宠相伴，在自然里享受亲子温馨时光。",
    tip: "勿投喂自带食物，家长全程陪同，勿激怒或拉扯动物。"
  },
  shallows: {
    title: "菜食河浅滩",
    explain: "流水清风、浅滩踏石，适合歇脚放松、治愈疲惫。",
    tip: "近水石头湿滑，请在安全范围内活动，儿童勿单独涉水。"
  },
  camp: {
    title: "露营与徒步",
    explain: "全家轻徒步、营地休憩，爬山散步赏景，拉长共处时间。",
    tip: "垃圾请自带走；露营与用火仅限指定区域，行前留意天气。"
  },
  cloud: {
    title: "云座椅",
    explain: "云朵座椅与秋千童趣打卡，亲子同坐、记录欢乐时光。",
    tip: "请排队轮流使用，勿攀爬装饰结构，照看好儿童防跌落。"
  },
  eggs: {
    title: "亲子捡蛋",
    explain: "亲子协作寻蛋小游戏，增添互动趣味与成就感。",
    tip: "地面可能不平，注意脚下防绊倒；若限流或需预约请听现场引导。"
  }
};

const COUPLE = {
  star: {
    title: "观星台",
    explain: "山顶观星打卡，星河入梦、晚风拂面，适合双人静赏夜色。",
    tip: "夜间气温低，备外套；手电请用弱光，勿干扰他人观星与拍摄。"
  },
  river: {
    title: "觅食河沿岸",
    explain: "牵手沿河漫步，星光晚风映笑颜，慢行聊天、放松身心。",
    tip: "穿舒适防滑鞋，注意驱蚊防晒；临水勿越警戒，雨天留意路滑。"
  },
  iceTrail: {
    title: "冰瀑步道",
    explain: "林荫瀑旁步道，清风流水相伴，适合两人同步调慢走。",
    tip: "近瀑路段易湿滑，勿翻越护栏；冬季冰面未开放勿强行进入。"
  },
  camp: {
    title: "河畔露营",
    explain: "河畔扎营野餐，星河晚风作伴，延续白日浪漫与静谧。",
    tip: "营位需预约或按标识扎营，垃圾自理、夜间降低音量；食品注意卫生。"
  }
};

const SOLO = {
  academy: {
    title: "禅艺书院",
    explain: "步入书香院落，静读慢逛，独享片刻安宁与雅致风光。",
    tip: "保持安静、手机静音；勿占座离席过久，爱护书籍与陈设。"
  },
  herb: {
    title: "山林草药区",
    explain: "沿标识识百草，清风草木香中独处漫步、拍照记录。",
    tip: "勿采挖保护植物；自备饮水与防蚊用品，沿主径勿入未开放区。"
  },
  tea: {
    title: "冥想茶室",
    explain: "静坐品茶，放空慢饮，在此冥想邂逅自在时光。",
    tip: "低声交谈；孕妇及身体不适者参与前可先咨询工作人员。"
  },
  footbath: {
    title: "康养足浴",
    explain: "草本温足，舒缓疲劳，适合独行客放松腿脚与身心。",
    tip: "皮肤破损、高血压、孕妇等特殊人群请先询问是否适宜体验。"
  },
  classroom: {
    title: "草药认知体验",
    explain: "草药小课堂研学，识药悟自然，短时弄懂乡土草木趣。",
    tip: "名额与材料费以现场为准；请勿随意触摸有毒示范标本。"
  },
  sketch: {
    title: "山水写生",
    explain: "临水支画架，执笔绘山川，把雾霭荷塘收入画中。",
    tip: "环保洗笔勿污染水体；画具勿挡通道，贵重物品自行看管好。"
  }
};

const PUBLIC = {
  gate: {
    title: "南天门",
    explain: "雄峙门区迎宾，仙韵山川意象，入园第一印象与打卡点。",
    tip: "拍照礼让排队，勿攀爬门体与装饰；高峰听从疏导。"
  },
  shop: {
    title: "农创小铺",
    explain: "甄选农鲜与文创雅趣，蜂蜜、茶叶、木耳、咸鸭蛋等村域好物。",
    tip: "认准价签与检疫证明；邮寄与退换以店铺规则为准。"
  },
  desk: {
    title: "咨询处",
    explain: "聚焦便民问询、导览与应急指引，服务贴近游客动线。",
    tip: "可先领地图、问接驳与当日活动；失物与求助说明大致位置。"
  },
  icefall: {
    title: "冰瀑",
    explain: "冬季冰瀑意象点位，寒景如画，可与天宫主题线联动游览。",
    tip: "实景开放以公告为准；防滑、勿入未开放冰面，服从安全提示。"
  }
};

const PACKS = {
  family: FAMILY,
  couple: COUPLE,
  solo: SOLO,
  public: PUBLIC
};

Page({
  data: {
    title: "",
    explain: "",
    tip: ""
  },

  onLoad(query) {
    const pack = PACKS[query.pack || ""];
    const row = pack && pack[query.key || ""];
    if (!row) {
      wx.showToast({ title: "内容不存在", icon: "none" });
      setTimeout(() => wx.navigateBack(), 1500);
      return;
    }
    wx.setNavigationBarTitle({ title: row.title });
    this.setData({
      title: row.title,
      explain: row.explain,
      tip: row.tip
    });
  }
});
