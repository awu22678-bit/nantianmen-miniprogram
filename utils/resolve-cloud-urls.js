const urlCache = Object.create(null);

function getUrlMap(fileIDs) {
  const list = [
    ...new Set(
      (fileIDs || []).filter(
        (x) => typeof x === "string" && x.indexOf("cloud://") === 0
      )
    )
  ];
  if (!list.length) return Promise.resolve({});

  const ready = () => {
    const map = {};
    list.forEach((fid) => {
      if (urlCache[fid]) map[fid] = urlCache[fid];
    });
    return map;
  };

  if (!wx.cloud || !wx.cloud.getTempFileURL) {
    if (list.length) console.error("[cloud-img] wx.cloud 不可用，请检查开发者工具与本项目云能力");
    return Promise.resolve(ready());
  }

  const missing = list.filter((id) => !urlCache[id]);
  if (!missing.length) return Promise.resolve(ready());

  const MAX_FILE_LIST = 50;

  function applyTempResult(batch, out) {
    batch.forEach((fid, i) => {
      const item =
        (out.find((it) => it && it.fileID === fid)) || out[i];
      if (item && item.tempFileURL) {
        urlCache[fid] = item.tempFileURL;
        if (item.fileID && item.fileID !== fid) {
          urlCache[item.fileID] = item.tempFileURL;
        }
      } else if (item && (item.errMsg || item.code)) {
        console.error("[cloud-img]", fid, item.errMsg || item.code);
      }
    });
  }

  const batches = [];
  for (let i = 0; i < missing.length; i += MAX_FILE_LIST) {
    batches.push(missing.slice(i, i + MAX_FILE_LIST));
  }

  let loggedSample = false;
  return Promise.all(
    batches.map((batch) =>
      wx.cloud.getTempFileURL({ fileList: batch }).then((res) => {
        const out = res.fileList || [];
        if (out.length && !loggedSample) {
          loggedSample = true;
          const s = out[0];
          console.log(
            "[cloud-img] tempFileURL sample",
            s.fileID,
            s.tempFileURL || s.errMsg || ""
          );
        }
        applyTempResult(batch, out);
      })
    )
  )
    .then(() => ready())
    .catch((e) => {
      console.error("[cloud-img] getTempFileURL", e);
      return ready();
    });
}

function mapUrl(map, fileID) {
  if (!fileID || typeof fileID !== "string") return fileID;
  if (/^https?:\/\//.test(fileID)) return fileID;
  if (fileID.indexOf("cloud://") !== 0) return fileID;
  return (map && map[fileID]) || urlCache[fileID] || fileID;
}

function warmImageCache() {
  const ca = require("./cloud-assets.js");
  const ids = Object.entries(ca)
    .filter(
      ([k, v]) =>
        k !== "BASE" &&
        k !== "u" &&
        typeof v === "string" &&
        v.indexOf("cloud://") === 0
    )
    .map(([, v]) => v);
  return getUrlMap(ids);
}

module.exports = { getUrlMap, mapUrl, warmImageCache };
