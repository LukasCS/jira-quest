// Draws one board view on a 1280x800 canvas. Shared by the page (app.js) and by
// tools/render-shots.js, so the screenshots show exactly what the page draws.
// view = { title, banner, caption, quests:[...], heroes:[...], effects:[...], calls:[...], panel }
(function (root) {
  const W = 1280, H = 800;
  const C = {
    bg: '#f4f5f7', ink: '#172b4d', soft: '#5e6c84', line: '#dfe1e6', card: '#ffffff',
    blue: '#0052cc', green: '#00875a', red: '#de350b', amber: '#ff991f', purple: '#5243aa', banner: '#fffae6',
  };
  const RANK = { S: '#de350b', A: '#ff991f', B: '#0052cc', C: '#00875a', D: '#6b778c', '-': '#6b778c' };
  const ACH = { 'first-blood': 'First Blood', questor: 'Questor', 'ten-down': 'Ten Down', 'dragon-slayer': 'Dragon Slayer', comeback: 'Comeback', 'level-5': 'Veteran' };

  function rr(ctx, x, y, w, h, r, fill) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
  }
  function text(ctx, s, x, y, size, color, weight, maxW) {
    ctx.font = `${weight || 400} ${size}px "DejaVu Sans", Arial, sans-serif`;
    ctx.fillStyle = color; ctx.textBaseline = 'middle';
    let t = String(s);
    if (maxW) while (t.length > 1 && ctx.measureText(t).width > maxW) t = t.slice(0, -2) + '…';
    ctx.fillText(t, x, y);
    return ctx.measureText(t).width;
  }
  function chip(ctx, s, x, y, bg, fg, size) {
    ctx.font = `700 ${size || 12}px "DejaVu Sans", Arial, sans-serif`;
    const w = ctx.measureText(s).width + 14;
    rr(ctx, x, y - 10, w, 20, 4, bg);
    text(ctx, s, x + 7, y, size || 12, fg, 700);
    return w;
  }

  function effectLine(e) {
    if (e.type === 'xp') return [`+${e.xp} XP to ${e.name} for ${e.key}`, C.green];
    if (e.type === 'xp-revoked') return [`-${e.xp} XP from ${e.name}: ${e.key} was reopened`, C.red];
    if (e.type === 'level-up') return [`${e.name} reached level ${e.level}`, C.blue];
    if (e.type === 'level-down') return [`${e.name} dropped to level ${e.level}`, C.red];
    if (e.type === 'achievement') return [`${e.name} earned "${e.title}"`, C.purple];
    return [JSON.stringify(e), C.soft];
  }

  function drawBoard(ctx, view) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    // header
    ctx.fillStyle = C.blue; ctx.fillRect(0, 0, W, 56);
    text(ctx, '★ Jira Quest', 24, 28, 22, '#fff', 700);
    text(ctx, view.title || '', 200, 28, 15, '#deebff', 400, 1050);
    // banner (what this is)
    rr(ctx, 24, 68, W - 48, 34, 6, C.banner);
    text(ctx, view.banner || '', 36, 85, 13, C.ink, 400, W - 72);

    // open quests
    rr(ctx, 24, 114, 760, 560, 8, C.card);
    text(ctx, `Open quests (${view.quests.length})`, 40, 138, 17, C.ink, 700);
    text(ctx, 'Rank', 40, 166, 12, C.soft, 700);
    text(ctx, 'Quest', 150, 166, 12, C.soft, 700);
    text(ctx, 'XP', 590, 166, 12, C.soft, 700);
    text(ctx, 'Hero', 660, 166, 12, C.soft, 700);
    ctx.fillStyle = C.line; ctx.fillRect(40, 178, 728, 1);
    const rows = view.quests.slice(0, 13);
    rows.forEach((q, i) => {
      const y = 198 + i * 36;
      const hl = view.panel && view.panel.key === q.key;
      if (hl) rr(ctx, 32, y - 16, 744, 32, 4, '#deebff');
      chip(ctx, q.rank, 40, y, RANK[q.rank] || C.soft, '#fff');
      text(ctx, q.key, 76, y, 12, C.soft, 700);
      text(ctx, q.quest, 150, y, 14, C.ink, 400, 430);
      chip(ctx, `${q.xp} XP`, 590, y, '#e3fcef', C.green);
      text(ctx, q.who || 'Unclaimed', 660, y, 13, q.who ? C.ink : C.soft, 400, 110);
    });
    if (view.quests.length > rows.length) text(ctx, `+ ${view.quests.length - rows.length} more`, 40, 198 + rows.length * 36, 13, C.soft);
    if (!view.quests.length) text(ctx, 'Every quest is done.', 40, 210, 15, C.soft);

    // party
    rr(ctx, 800, 114, 456, 560, 8, C.card);
    text(ctx, 'Party', 816, 138, 17, C.ink, 700);
    if (!view.heroes.length) text(ctx, 'No XP earned yet. Close a ticket to start.', 816, 176, 14, C.soft);
    view.heroes.slice(0, 5).forEach((h, i) => {
      const y = 166 + i * 100;
      text(ctx, `${i + 1}. ${h.name}`, 816, y + 8, 16, C.ink, 700, 200);
      chip(ctx, `Level ${h.level}`, 1030, y + 8, '#deebff', C.blue);
      text(ctx, `${h.xp} XP`, 1180, y + 8, 14, C.ink, 700);
      text(ctx, `${h.heroClass} · ${h.quests} ${h.quests === 1 ? 'quest' : 'quests'} done`, 816, y + 32, 13, C.soft, 400, 420);
      rr(ctx, 816, y + 46, 420, 10, 5, C.line);
      rr(ctx, 816, y + 46, Math.max(10, 420 * (h.into / h.needed)), 10, 5, C.green);
      let x = 816;
      for (const a of h.achievements || []) x += chip(ctx, ACH[a] || a, x, y + 74, '#eae6ff', C.purple, 11) + 6;
    });

    // what happened in this step
    rr(ctx, 24, 686, W - 48, 100, 8, C.card);
    text(ctx, view.caption || '', 40, 704, 15, C.ink, 700, 900);
    const lines = (view.effects || []).map(effectLine);
    if (!lines.length) lines.push([view.idle || 'No XP change in this step.', C.soft]);
    lines.slice(0, 4).forEach(([s, col], i) => text(ctx, s, 40, 727 + i * 17, 13, col, 600, 760));
    if (view.calls) {
      text(ctx, `${view.calls.length} mocked Jira API ${view.calls.length === 1 ? "call" : "calls"} in this step`, 840, 708, 12, C.soft, 700);
      [...new Set(view.calls)].slice(0, 3).forEach((c, i) => text(ctx, c, 840, 732 + i * 18, 12, C.soft, 400, 400));
    }
  }

  const api = { drawBoard, W, H };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.QuestDraw = api;
})(this);
