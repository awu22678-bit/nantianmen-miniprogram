const cloud = require("wx-server-sdk");
const tencentcloud = require("tencentcloud-sdk-nodejs");

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const AsrClient = tencentcloud.asr.v20190614.Client;

exports.main = async (event) => {
  const fileID = event && event.fileID;
  if (!fileID) {
    return { ok: false, err: "缺少 fileID" };
  }
  const secretId = process.env.TENCENT_SECRET_ID;
  const secretKey = process.env.TENCENT_SECRET_KEY;
  if (!secretId || !secretKey) {
    return {
      ok: false,
      err: "云函数未配置 TENCENT_SECRET_ID / TENCENT_SECRET_KEY（云开发控制台-环境-环境变量）"
    };
  }

  let buf;
  try {
    const dl = await cloud.downloadFile({ fileID });
    buf = dl.fileContent;
  } catch (e) {
    return { ok: false, err: "下载录音失败" };
  }

  if (!buf || !buf.length) {
    return { ok: false, err: "录音为空" };
  }

  const client = new AsrClient({
    credential: { secretId, secretKey },
    region: "ap-shanghai",
    profile: { httpProfile: { endpoint: "asr.tencentcloudapi.com" } }
  });

  const params = {
    ProjectId: 0,
    SubServiceType: 2,
    EngSerViceType: "16k_zh",
    SourceType: 1,
    VoiceFormat: 8,
    UsrAudioKey: `wx${Date.now()}`,
    Data: Buffer.from(buf).toString("base64"),
    DataLen: buf.length
  };

  try {
    const resp = await client.SentenceRecognition(params);
    const text = (resp.Result && String(resp.Result).trim()) || "";
    if (!text) {
      return { ok: false, err: "未识别到文字" };
    }
    return { ok: true, text };
  } catch (e) {
    const msg =
      e && e.message
        ? e.message
        : typeof e === "string"
          ? e
          : "腾讯云识别失败";
    return { ok: false, err: msg };
  }
};
