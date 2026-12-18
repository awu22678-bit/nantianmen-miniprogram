let _mgr = null;

function getRecordRecognitionManager() {
  if (_mgr) return _mgr;
  try {
    const plugin = requirePlugin("WechatSI");
    _mgr = plugin.getRecordRecognitionManager();
    return _mgr;
  } catch (e) {
    console.error("[WechatSI]", e);
    return null;
  }
}

module.exports = { getRecordRecognitionManager };
