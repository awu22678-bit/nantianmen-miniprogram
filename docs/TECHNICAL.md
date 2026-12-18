# 南天门村小程序技术文档

## 参赛实践：Dify 企业知识库与多模型核对

这部分对应 README 的个人贡献第 3 项。我负责自建问答知识库，并通过 Dify 接入当地企业数据库，用当地资料回答游客对南天门游览路线、游玩服务等方面的提问。

1. **准备知识数据。** 整理当地企业提供的业务资料，建立面向游客常见问题的知识库。
2. **检索增强问答。** 按用户问题检索相关本地资料，将检索结果作为大模型作答的依据。以游览线路为例，回答围绕资料中的路线、适合人群和注意事项展开。
3. **多模型交叉核对。** 对同一问题参考多个 AI 模型的回答，比较关键信息是否一致；存在分歧时回到企业资料核对，再确定答案口径。

这里记录的是本人参赛开发实践。Dify 工作流配置、企业数据库和多模型核对过程的配置未归档到本仓库，以下复现说明适用于仓库展示版。

## 展示版架构和目录

小程序采用微信原生页面模型。WXML 和 WXSS 管理视图，页面控制器使用 `setData` 更新状态，`utils/` 管理目录数据、金额计算、问答匹配和云资源转换。项目配置的基础库版本为 3.13.2。

| 模块 | 入口 | 状态或数据来源 |
| --- | --- | --- |
| 首页和内容 | `pages/index`、`pages/content-detail` | 页面内配置，包含图文内容和跳转 |
| 分区导览 | `pages/function`、`pages/guide-poster`、`pages/guide-spot` | 四类导览图和热点配置，按 `type` 传递分区 |
| 民宿 | `pages/homestay`、`pages/homestay-detail` | 样例房源、筛选和入住日期交互 |
| 商城、购物车、评价 | `pages/mall`、`pages/product-detail`、`pages/cart`、`pages/mine`、`pages/pending-review`、`pages/review-submit` | 本地商品目录、内存购物车和本机评价缓存 |
| 布谷仙助手 | `pages/agent` | 云端知识库、本地 FAQ、可选大模型 |
| 云素材 | `utils/cloud-assets.js`、`utils/resolve-cloud-urls.js` | 微信云存储或本地占位图片 |
| 云函数 | `cloudfunctions/` | `chatCompletion` 和可独立部署的 `speechToText` |
| 资料和交付 | `data/`、`docs/`、`scripts/` | 知识库样例、演示视频、素材辅助脚本 |

`app.json` 注册 15 个页面，底部 Tab 为首页、商城、智能体、功能区和我的。作品录屏和文档通过 `packOptions.ignore` 排除在微信小程序上传包之外。

## 展示版数据流

```mermaid
flowchart LR
    A["用户输入或 FAQ"] --> B["Agent-database / agent_kb"]
    B -->|命中| E["纯文本回复"]
    B -->|无命中或不可用| C["本地 FAQ"]
    C -->|命中| E
    C -->|无命中| D["chatCompletion 云函数"]
    D -->|校验 OpenID 后请求 DeepSeek| E
```

- `utils/cloud-kb.js` 先查 `Agent-database`，再查兼容集合 `agent_kb`。集合内先匹配问题全文，再按关键词匹配，`priority` 越大越优先。天气意图只参与天气类关键词记录匹配。云端不可用时继续查本地 FAQ。
- `utils/cart.js` 把购物车保存在 `App.globalData`。`utils/commerce.js` 计算商品总额、运费和最高可用优惠。非空订单未满 ¥99 的运费为 ¥8，¥129 减 ¥10，¥199 减 ¥20，优惠不叠加。
- 模拟结算后，`utils/orders.js` 将待评价项写入 `nantian_pending_review`。发表评价后标记该条目已评价，并将评价写入 `nantian_extra_reviews`，商品详情合并展示本机新增评价。购物车在小程序重新初始化后清空，评价只留在当前设备。
- 微信云素材由 `getTempFileURL` 分批转换为临时 URL，并在当前会话缓存。发布包默认以占位图代替云素材。完整图文来自云存储，仓库只包含本地导航图标、占位图与录屏封面。

## 开发与部署

### 本地作品展示

用微信开发者工具导入仓库根目录，使用测试号/AppID。默认的 `utils/project-env.js` 配置为空，因此不会初始化业务云环境。浏览体验可用本地样例数据。智能体点选任意一条常见问题可获得内置答案，其他问题会提示本地展示模式。默认未启用语音插件。

### 云环境、图片与知识库

1. 在自己的小程序下开通微信云开发。在开发者工具中填写自己的 AppID，将 `cloudEnvId` 设为所属云环境的 ID。
2. 将所需图文素材按 `assets/`、`images/` 和 `4.13/` 三组上传到自己的云存储，文件名和引用以 `utils/cloud-assets.js`、`utils/catalog.js` 中的定义为准。把任意文件的 `cloud://` File ID 去掉对象路径，余下的根地址填到 `cloudStorageRoot`。只有在同时填好两个配置时才切换至云素材。
3. 建立 `Agent-database`，授予小程序读取所需数据的权限，写入由维护者管理。可将 `data/nantianmen-route-recommend.json` 的 `records` 字段封装成一个云数据库文档，也可以一条记录放一个文档。每条记录包含 `answer`，并至少提供字符串 `exact` 或字符串数组 `triggers` 之一。可选的 `needAll: false` 表示任一关键词匹配，`priority` 默认按 0 处理。现有实现每个集合只读取一批，知识库增长时需加分页或改成服务端检索。

### DeepSeek 智能体

在开发者工具里找到 `cloudfunctions/chatCompletion`，上传并云端安装依赖。选择支持现代 JavaScript 的 Node.js 云函数运行时，例如 Node.js 18，函数超时设置为至少 30 秒。向该函数配置环境变量。

| 环境变量 | 用途 |
| --- | --- |
| `DEEPSEEK_API_KEY` | DeepSeek 密钥，仅存于云函数环境 |
| `CHAT_ALLOWED_OPENIDS` | 允许体验模型兜底的微信 OpenID，以英文逗号分隔；空值会拒绝所有模型调用 |
| `DEEPSEEK_MODEL` | 可选模型名，默认 `deepseek-chat`，可按账号可用模型设置 |

客户端通过 `wx.cloud.callFunction` 调用，输入为 `{ messages: [{ role, content }] }`。云函数校验微信身份，只接受 `user` / `assistant` 消息，最多 12 条、每条最多 4000 字符，最后一条必须来自用户。系统提示在服务端构建，模型输出上限是 768 tokens，上游超时为 25 秒。返回 `{ ok: true, reply }` 或 `{ ok: false, error }`。模型兜底会把最近的对话提交到 DeepSeek 接口，开放给真实用户前应明确告知数据用途，并增加限流和费用上限。

模型回复只提供一般出行建议。查询当日气象、票价、营业和通行限制时应参考相应发布方的信息。视频里的天气问答发生在原始录屏版本，新提示词要求模型明确实时信息边界。

### 语音输入

当前页面的语音路径是 `utils/wechat-si.js` 调用 `requirePlugin("WechatSI")`，用户授予麦克风权限后，识别结果作为文本进入同一问答流程。需要此功能时，在小程序后台申请微信同声传译插件，再按后台实际提供的版本和 provider 在 `app.json` 添加名为 `WechatSI` 的插件声明，使用真机预览验证。

`cloudfunctions/speechToText` 是独立的腾讯云 ASR 实现，现有页面未调用。函数接收 `{ fileID }`，下载云存储录音后调用一句话识别，返回 `{ ok: true, text }` 或 `{ ok: false, err }`。接入时需配置 `TENCENT_SECRET_ID`、`TENCENT_SECRET_KEY`，并限制调用者与录音文件权限。

## 验证清单

在仓库根目录运行 `node scripts/check-release.js`，可检查页面注册、导航素材、金额规则、评价、离线问答和演示文件。以下项目需在微信开发者工具或真机复核。

- 导入后检查五个 Tab、四种导览图入口、民宿列表与详情。空云配置下应看到占位图，补齐资源后复查图片和热点位置。
- 商城任意选购两件商品，检查改数量、删除、运费和优惠。完成模拟结算，在「我的 → 待评价」提交评价，再到商品详情核对结果。
- 使用「南天门的线路推荐」验证本地 FAQ。配置云知识库后，查询同一问题和不存在的问题，核对命中与回退。
- 配置云函数后，用体验白名单内外的账号各测一次。授权账号验证模型返回，未授权账号应仍可使用 FAQ。启用插件后，用真机检查麦克风授权和语音识别。
- 核对 README 的封面和 MP4 链接，确保作品展示文件不进入微信上传包。

民宿房态、在线预订、真实支付、履约及跨设备订单数据需额外的后端能力。个别服务入口目前是界面演示或提示。录屏保留原项目界面，上述验证步骤适用于本发布包。
