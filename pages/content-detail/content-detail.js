const {
  homeGuideFamily,
  homeGuideCouple,
  homeGuideSolo,
  homeGuidePublic,
  homeActIcefest,
  homeActCuiniaogu,
  homeActFlowerBugu,
  homeActPeach,
  homeActHavoc,
  homeActBone,
  homeActFlame,
  homeActCave,
  homeActDaughter
} = require("../../utils/cloud-assets.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");
const { getGuideHubItems } = require("../../utils/guide-hub.js");

const IMG = {
  family: homeGuideFamily,
  couple: homeGuideCouple,
  solo: homeGuideSolo,
  public: homeGuidePublic,
  icefest: homeActIcefest,
  cuiniaogu: homeActCuiniaogu,
  buguflower: homeActFlowerBugu,
  peach: homeActPeach,
  havoc: homeActHavoc,
  bone: homeActBone,
  flame: homeActFlame,
  cave: homeActCave,
  daughter: homeActDaughter
};

const ALL_IDS = Object.values(IMG);

const GUIDE_DETAIL = {
  family: {
    title: "亲子家庭区·童趣天宫",
    sections: [
      {
        h: "童趣天宫",
        lines: [
          "聚焦家庭亲子客群，以「安全、自然、低噪」为核心，打造安全友好、趣味十足的游玩区域，结合自然环境设置多样化亲子互动体验（如萌宠体验区、浅滩戏水、喂宠捡蛋等），配套休息座椅、安全防护等便民服务设施，让家长与孩子在轻松愉悦的氛围中游玩互动。"
        ]
      }
    ],
    tips: [
      "浅滩戏水、萌宠与捡蛋等互动请家长全程陪同，服从现场安全引导。",
      "高峰时段部分项目可能排队，请以园内公告与工作人员指引为准。"
    ]
  },
  couple: {
    title: "情侣疗愈区·星河仙侣",
    sections: [
      {
        h: "星河仙侣",
        lines: [
          "以浪漫治愈为主题，依托优美景观打造氛围感十足的游览场景与慢行路线，融入观星台祈福、河畔露营、休闲打卡等体验内容，营造安静私密的约会氛围，为情侣提供放松身心、定格美好瞬间的专属空间。"
        ]
      }
    ],
    tips: [
      "观星、露营等体验请关注预约与开放时段，夜间慢行注意防滑。",
      "请共同维护安静氛围，勿外放音响或进行影响他人的团体活动。"
    ]
  },
  solo: {
    title: "单人/写生/养生区·禅境泉修",
    sections: [
      {
        h: "禅境泉修",
        lines: [
          "针对独自旅行、写生创作及养生休闲人群，依托原生态山林景观构建静谧雅致的疗愈空间，设置禅意书社、山林草药区、冥想茶室及多处专业写生点位，打造集抄书静心、草药科普、康养足浴、山水写生于一体的深度疗愈体验体系，凸显自然静谧与身心康养的空间特色。"
        ]
      }
    ],
    tips: [
      "写生请使用环保材料，勿向水体倾倒颜料，画具摆放勿挡主通道。",
      "康养项目请结合自身情况参与，不适请就近联系工作人员或求助点。"
    ]
  },
  public: {
    title: "全域公共服务区·天宫入口",
    sections: [
      {
        h: "天宫入口",
        lines: [
          "作为全园综合服务核心，服务范围覆盖村口牌坊、主要游览道路、文创与农产品展销区等关键节点，集导览指引、现场问询、便民服务、消费体验于一体，统筹提供交通接驳、应急医疗等全方位保障服务，可满足全年龄段游客需求，有效保障园区安全有序运行，为各类主题体验活动提供坚实可靠的支撑。"
        ]
      }
    ],
    tips: [
      "导览与临时服务点位以当日园内标识与导览屏为准。",
      "贵重物品请随身携带，寄存与接驳规则请现场咨询工作人员。"
    ]
  }
};

const ACT_DETAIL = {
  icefest: {
    title: "天宫冰境·西游寻踪",
    date: "12月—2月（冬季主打）",
    sections: [
      {
        h: "天宫冰境与西游寻踪",
        lines: [
          "依托冬季天然冰瀑资源，打造南天门村标志性冬季景观「天宫冰境」，并融入《西游记》天宫意象与轻量「寻踪」动线：沿护栏安全游览、在指定点位集章或合影，弱光夜景灯带烘托冰体晶莹剔透，形成冬季限定打卡与故事化体验。"
        ]
      },
      {
        h: "安全保障与文创纪念",
        lines: [
          "冰瀑区域配备安全护栏与防滑提示，请服从疏导勿翻越。配套冰瀑与西游主题文创，构建「景观—打卡—纪念」体验链条，将季节性景观升级为可带走的村庄记忆。"
        ]
      }
    ],
    tips: [
      "夜间观瀑请注意保暖，留意防滑提示，勿翻越护栏；开放与管控以当年冰情及园区公告为准。",
      "购买文创与参与现场活动请认准官方服务点，贵重物品随身携带。"
    ]
  },
  cuiniaogu: {
    title: "日游翠鸟谷、夜宿南天门",
    date: "全年可约（以当期排期为准）",
    sections: [
      {
        h: "联动体验定位",
        lines: [
          "将翠鸟谷日间生态游览与南天门村夜间留宿串联：白天在谷地沿溪慢行、亲水观鸟、呼吸山林；傍晚返回村内入住精品民宿，衔接夜游、餐饮与文创消费，拉长停留时间、丰富一日一夜度假节奏。"
        ]
      },
      {
        h: "翠鸟谷日游建议",
        lines: [
          "建议穿着防滑舒适的徒步鞋，自备饮水与简易雨具；沿标识与向导路线活动，勿离开主径进入未开放崖岸；观鸟与拍摄请保持安静距离，垃圾随身带走，保护水源与动植物生境。"
        ]
      },
      {
        h: "南天门夜宿与衔接",
        lines: [
          "夜宿以村内民宿为主，可提前预订「日游 + 住宿」套餐；抵达后办理入住、休整用餐，夜间可参与村内灯光氛围与休闲点位（以当日公告为准）。次日可继续村内主题体验或返程。"
        ]
      }
    ],
    tips: [
      "徒步与亲水存在湿滑风险，儿童与老人请量力而行并结伴同行。",
      "民宿与接驳名额有限，旺季与节假日建议提前在官方渠道预约确认。"
    ]
  },
  buguflower: {
    title: "天宫花海·布谷文化季",
    date: "3月—8月（春夏主打）",
    sections: [
      {
        h: "梯田花海景观改造",
        lines: [
          "围绕梯田花海景观改造，以「低维护、高颜值、强打卡」为核心目标，打造兼具生态性与体验感的日间打卡空间。精选易存活、低成本花卉品种，实现景观长效维护与低成本运营。"
        ]
      },
      {
        h: "天宫意象与趣味场景",
        lines: [
          "在花海内植入「筋斗云」轻天宫意象，布局云形座椅与云朵秋千，强化空间主题与趣味性；铺设安全石头步道，设立标注花海名称、花期与生态介绍的主题立牌，搭配简约祥云装饰提升视觉辨识度。"
        ]
      },
      {
        h: "多元客群与点位价值",
        lines: [
          "整体空间覆盖亲子游玩、拍照打卡、美术写生等多元需求，打造村内极具辨识度的日间核心打卡点位。"
        ]
      }
    ],
    tips: [
      "步道与花田边请注意脚下与环境提示，照看好儿童；写生请勿踩踏花带。",
      "花期与养护期安排以当年园区发布为准，出行前建议查看官方公告。"
    ]
  },
  peach: {
    title: "蟠桃盛会",
    date: "4月15日",
    sections: [
      {
        h: "活动简介",
        lines: [
          "「蟠桃盛会」以《西游记》瑶池设宴为蓝本，融合国风歌舞、互动敬酒仪式与光影布景。您将穿行云海栈道，在「瑶池主殿」观看约 25 分钟的主题演出，并可参与限时「献桃」合影环节。"
        ]
      },
      {
        h: "时间与地点",
        lines: [
          "4月 15 日共三场：11:00 / 15:30 / 19:00（夜场含灯光加强版）。集合点为「天门剧场」检票口，请提前 20 分钟入场；恶劣天气可能改室内厅，以现场通知为准。"
        ]
      },
      {
        h: "购票与入场",
        lines: [
          "实行一人一票，1.2 m 以下儿童由成人陪同免票（不占座）。票内含基础互动道具，升级「仙官席位」含前排座与纪念册，数量有限。退票规则：开场前 24 小时可免费退，之后按平台规则收取手续费。"
        ]
      },
      {
        h: "观演礼仪",
        lines: [
          "演出中请勿使用闪光灯；互动环节请听从演员引导，勿拥挤舞台边缘。园区内禁烟，易燃服饰与大型道具禁止带入。"
        ]
      }
    ],
    tips: ["夜场气温较低，建议带薄外套；拍照请避让激光灯路径，保护眼睛。"]
  },
  havoc: {
    title: "大闹天宫",
    date: "5月1日",
    sections: [
      {
        h: "活动简介",
        lines: [
          "沉浸式西游主题日，以「齐天大圣闯天宫」为主线，串联剧情点位、机械机关与全景声效。访客领取「通关文牒」后可按地图打卡，集章兑换限定徽章。"
        ]
      },
      {
        h: "场次安排",
        lines: [
          "5 月 1 日起逢周末及法定节假日开放全日场（10:00～18:00），核心剧情每 90 分钟循环一轮起点。五一假期加开夜场光影版（至 20:30）。"
        ]
      },
      {
        h: "适合人群与安全",
        lines: [
          "部分环节有烟雾、巨响与短暂黑暗环境，心脏病、幽闭恐惧及孕妇请谨慎参与。儿童须由成人全程陪同，禁止奔跑穿越布景区。"
        ]
      }
    ],
    tips: ["穿便于活动的鞋；随身物品请存入口寄存柜，避免遗失。"]
  },
  bone: {
    title: "三打白骨精",
    date: "4月22日",
    sections: [
      {
        h: "活动简介",
        lines: [
          "剧情演绎结合光影互动：观众随唐僧一行经历三次「辨妖」抉择，不同分支触发不同灯光与音效结局，适合喜欢轻推理与叙事的访客。"
        ]
      },
      {
        h: "参与方式",
        lines: [
          "4 月 22 日起每周六日四场，需提前预约时段。每组约 40 人，体验时长约 35 分钟。迟到超过 5 分钟可能无法入场，请合理安排时间。"
        ]
      }
    ],
    tips: [
      "演绎内容略有紧张氛围，低龄儿童请家长评估后再预约。",
      "请按预约时段入场，避免跑空。"
    ]
  },
  flame: {
    title: "火焰山历险",
    date: "5月10日",
    sections: [
      {
        h: "活动简介",
        lines: [
          "以芭蕉扇与火焰山为主题的户外探秘闯关，设6 个关卡（谜题、平衡、协作），完成可获得「过山文牒」电子勋章。"
        ]
      },
      {
        h: "装备与天气",
        lines: [
          "5月 10 日开幕，暑期周末加场。户外关卡受气温影响可能调整强度，高温日将增设补水站与缩短户外停留时间。"
        ]
      }
    ],
    tips: [
      "务必防晒、补水；团队关卡请互相照应，量力而行。",
      "闯关护照盖章请至出口服务台兑换纪念品。"
    ]
  },
  cave: {
    title: "水帘洞探秘",
    date: "5月18日",
    sections: [
      {
        h: "活动简介",
        lines: [
          "花果山洞天实景轻探险：洞内为安全铺装步道与低压情景灯，配合水雾与音效模拟水帘洞天，全程约 20 分钟。"
        ]
      },
      {
        h: "须知",
        lines: [
          "地面可能湿滑，请穿防滑鞋；洞内禁止饮食。5 月 18 日起开放，每日限流，建议线上预约时段。"
        ]
      }
    ],
    tips: [
      "怕水雾敏感者可自备薄口罩；相机注意防潮。",
      "洞内请勿触摸钟乳石装饰与电路设备。"
    ]
  },
  daughter: {
    title: "女儿国奇遇",
    date: "6月1日",
    sections: [
      {
        h: "活动简介",
        lines: [
          "古渡口情景剧 +汉服游园：日间有短剧轮演，夜间河岸灯笼点亮后可参与「渡河问缘」互动拍照。6 月 1 日儿童节加开亲子汉服体验名额。"
        ]
      },
      {
        h: "服装与费用",
        lines: [
          "汉服租赁在渡口驿站办理，押金与租金以当日价目为准；自备汉服符合安全长度者可直接入园参与游园，无需租赁。"
        ]
      }
    ],
    tips: [
      "河边拍照请勿越过警戒绳；儿童汉服请选短款避免绊倒。",
      "情景剧观演请提前10 分钟入座，尊重演员动线。"
    ]
  }
};

Page({
  data: {
    mode: "detail",
    hubItems: [],
    cover: "",
    title: "",
    date: "",
    sections: [],
    tips: []
  },

  onLoad(query) {
    const kind = query.kind || "guide";
    const slug = query.slug || "";

    if (kind === "guide" && slug === "hub") {
      const hubItems = getGuideHubItems((s) => GUIDE_DETAIL[s].title);
      this.setData({ mode: "hub", hubItems });
      wx.setNavigationBarTitle({ title: "游玩攻略" });
      getUrlMap(ALL_IDS).then((m) => {
        this.setData({
          hubItems: hubItems.map((x) => ({
            ...x,
            img: mapUrl(m, x.img)
          }))
        });
      });
      return;
    }

    if (kind === "guide" && GUIDE_DETAIL[slug]) {
      const d = GUIDE_DETAIL[slug];
      this.setData({
        mode: "detail",
        title: d.title,
        date: "",
        sections: d.sections,
        tips: d.tips,
        cover: IMG[slug]
      });
      wx.setNavigationBarTitle({ title: d.title });
      getUrlMap(ALL_IDS).then((m) => {
        this.setData({ cover: mapUrl(m, IMG[slug]) });
      });
      return;
    }

    if (kind === "act" && ACT_DETAIL[slug]) {
      const d = ACT_DETAIL[slug];
      this.setData({
        mode: "detail",
        title: d.title,
        date: d.date,
        sections: d.sections,
        tips: d.tips || [],
        cover: IMG[slug]
      });
      wx.setNavigationBarTitle({ title: d.title });
      getUrlMap(ALL_IDS).then((m) => {
        this.setData({ cover: mapUrl(m, IMG[slug]) });
      });
      return;
    }

    wx.showToast({ title: "内容不存在", icon: "none" });
    setTimeout(() => wx.navigateBack(), 1500);
  },

  onOpenHubItem(e) {
    const slug = e.currentTarget.dataset.slug;
    if (!slug) return;
    wx.navigateTo({
      url: `/pages/guide-poster/guide-poster?type=${slug}`
    });
  }
});
