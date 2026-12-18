function plainReplyText(s) {
  let t = String(s || "");
  for (let i = 0; i < 8; i++) {
    const next = t.replace(/\*\*([\s\S]*?)\*\*/g, "$1").replace(/__([\s\S]*?)__/g, "$1");
    if (next === t) break;
    t = next;
  }
  t = t.replace(/`([^`]+)`/g, "$1");
  t = t.replace(/^[ \t]*#{1,6}[ \t]+/gm, "");
  return t.replace(/\n{3,}/g, "\n\n").trim();
}

module.exports = { plainReplyText };
