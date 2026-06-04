// styles.js — CSS-in-JS: inyecta todos los estilos globales dinámicamente

export const TOKENS = {
  gold:    '#c8922a',
  goldDim: 'rgba(200,146,42,0.25)',
  goldGlow:'rgba(200,146,42,0.08)',
  bg:      '#07090d',
  bg2:     '#0d1018',
  text:    '#e8dcc8',
  textDim: '#8a7a68',
  blue:    '#7abfff',
  green:   '#6dffb3',
  red:     '#ff7a7a',
  purple:  '#b388ff',
  border:  'rgba(200,146,42,0.18)',
};

export function injectGlobalStyles() {
  const css = `
    :root {
      --gold:    ${TOKENS.gold};
      --gold-dim:${TOKENS.goldDim};
      --gold-glow:${TOKENS.goldGlow};
      --bg:      ${TOKENS.bg};
      --bg2:     ${TOKENS.bg2};
      --text:    ${TOKENS.text};
      --text-dim:${TOKENS.textDim};
      --blue:    ${TOKENS.blue};
      --green:   ${TOKENS.green};
      --red:     ${TOKENS.red};
      --purple:  ${TOKENS.purple};
      --border:  ${TOKENS.border};
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Raleway', sans-serif;
      min-height: 100vh;
    }

    /* ── NAV ── */
    .ac-nav {
      position: sticky; top: 0; z-index: 100;
      background: rgba(7,9,13,0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center;
      padding: 0 32px; height: 52px; gap: 0;
    }
    .ac-nav-brand {
      font-family: 'Cinzel', serif;
      font-size: 0.82rem; color: var(--gold);
      letter-spacing: 4px; margin-right: 36px; white-space: nowrap;
    }
    .ac-tabs { display: flex; gap: 2px; overflow-x: auto; scrollbar-width: none; }
    .ac-tabs::-webkit-scrollbar { display: none; }
    .ac-tab {
      background: none; border: none;
      color: var(--text-dim);
      font-family: 'Raleway', sans-serif;
      font-size: 0.68rem; letter-spacing: 2px; text-transform: uppercase;
      padding: 6px 14px; border-radius: 4px 4px 0 0;
      cursor: pointer; transition: all .2s; white-space: nowrap;
    }
    .ac-tab:hover { color: var(--gold); background: var(--gold-glow); }
    .ac-tab.active {
      color: var(--gold);
      background: rgba(200,146,42,0.1);
      border-bottom: 2px solid var(--gold);
    }

    /* ── SECTION ── */
    .ac-section { display: none; padding: 40px 48px 64px; max-width: 1200px; margin: 0 auto; animation: fadeIn .3s ease; }
    .ac-section.active { display: block; }
    @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }

    /* ── SECTION HEADER ── */
    .ac-header { text-align: center; margin-bottom: 40px; }
    .ac-title { font-family:'Cinzel',serif; font-size:1.75rem; color:var(--gold); letter-spacing:6px; margin-bottom:8px; }
    .ac-sub { font-size:.75rem; color:var(--text-dim); letter-spacing:3px; text-transform:uppercase; }
    .ac-line { width:80px; height:2px; background:linear-gradient(90deg,transparent,var(--gold),transparent); margin:14px auto 0; }

    /* ── SHARED BOX ── */
    .ac-box {
      background: var(--bg2);
      border: 1px solid var(--border);
      border-radius: 10px; padding: 20px 24px;
    }
    .ac-box.gold  { border-color: rgba(200,146,42,0.5); }
    .ac-box.blue  { border-color: rgba(122,191,255,0.4); }
    .ac-box.green { border-color: rgba(109,255,179,0.35); }
    .ac-box.purple{ border-color: rgba(179,136,255,0.4); }
    .ac-box.red   { border-color: rgba(255,122,122,0.4); }

    /* ── ARCH DIAGRAM ── */
    .arch-wrap { display:flex; flex-direction:column; align-items:center; gap:12px; }
    .arch-row  { display:flex; align-items:center; justify-content:center; gap:32px; }
    .arch-layer h3 { font-family:'Cinzel',serif; font-size:.75rem; letter-spacing:3px; margin-bottom:10px; }
    .arch-layer.gold h3   { color:var(--gold); }
    .arch-layer.blue h3   { color:var(--blue); }
    .arch-layer.green h3  { color:var(--green); }
    .arch-layer ul { list-style:none; }
    .arch-layer li { font-size:.7rem; color:#999; padding:2px 0 2px 14px; position:relative; }
    .arch-layer li::before { content:'▸'; position:absolute; left:0; color:var(--gold); font-size:.58rem; top:4px; }
    .arch-inner-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; margin-top:10px; }
    .arch-inner-col p.col-title { font-family:'Share Tech Mono',monospace; font-size:.6rem; color:var(--gold); margin-bottom:4px; }
    .arch-inner-col ul { list-style:none; }
    .arch-inner-col li { font-size:.65rem; color:#999; padding:2px 0 2px 12px; position:relative; }
    .arch-inner-col li::before { content:'▸'; position:absolute; left:0; color:var(--gold); font-size:.55rem; top:3px; }
    .arch-arrow {
      display:flex; flex-direction:column; align-items:center; gap:3px; padding:4px 0;
    }
    .arch-arrow .a-line { width:2px; height:22px; background:linear-gradient(180deg,var(--gold-dim),var(--gold)); }
    .arch-arrow .a-label { font-size:.58rem; color:var(--text-dim); letter-spacing:1px; background:var(--bg); padding:2px 8px; }

    /* ── CLASS DIAGRAM ── */
    .class-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; align-items:start; }
    .class-box { background:var(--bg2); border:1px solid var(--border); border-radius:8px; overflow:hidden; font-family:'Share Tech Mono',monospace; }
    .class-box.entity { border-color:rgba(200,146,42,.5); }
    .class-box.service { border-color:rgba(122,191,255,.4); }
    .class-box.dto    { border-color:rgba(109,255,179,.35); }
    .class-box.enum   { border-color:rgba(179,136,255,.4); }
    .class-head { padding:10px 14px; display:flex; flex-direction:column; gap:2px; }
    .class-box.entity .class-head  { background:rgba(200,146,42,.1); }
    .class-box.service .class-head { background:rgba(122,191,255,.08); }
    .class-box.dto .class-head     { background:rgba(109,255,179,.07); }
    .class-box.enum .class-head    { background:rgba(179,136,255,.08); }
    .class-stereo { font-size:.56rem; opacity:.7; }
    .class-box.entity .class-stereo  { color:var(--gold); }
    .class-box.service .class-stereo { color:var(--blue); }
    .class-box.dto .class-stereo    { color:var(--green); }
    .class-box.enum .class-stereo   { color:var(--purple); }
    .class-name { font-size:.82rem; font-weight:bold; }
    .class-box.entity .class-name  { color:var(--gold); }
    .class-box.service .class-name { color:var(--blue); }
    .class-box.dto .class-name     { color:var(--green); }
    .class-box.enum .class-name    { color:var(--purple); }
    .class-sect { padding:8px 14px; border-top:1px solid rgba(255,255,255,.05); }
    .class-sect p { font-size:.63rem; color:#888; padding:2px 0; line-height:1.6; }
    .class-sect p.method { color:#aaa; }
    .vis-pub  { color:var(--green); }
    .vis-priv { color:var(--red); }
    .type-kw  { color:var(--blue); }

    /* ── SEQUENCE ── */
    .seq-wrap { overflow-x:auto; }
    .seq-svg-wrap { min-width:860px; }

    /* ── STATE ── */
    .state-outer { display:flex; gap:48px; justify-content:center; flex-wrap:wrap; align-items:flex-start; }
    .state-col-title { font-family:'Cinzel',serif; font-size:.68rem; color:var(--gold); letter-spacing:3px; text-align:center; margin-bottom:18px; }
    .state-col { display:flex; flex-direction:column; align-items:center; gap:0; }
    .state-node {
      background:var(--bg2); border:2px solid var(--border);
      border-radius:50px; padding:12px 28px; text-align:center; min-width:150px;
    }
    .state-node.gold   { border-color:var(--gold); box-shadow:0 0 14px rgba(200,146,42,.12); }
    .state-node.blue   { border-color:rgba(122,191,255,.5); }
    .state-node.green  { border-color:rgba(109,255,179,.45); }
    .state-node.red    { border-color:rgba(255,122,122,.45); }
    .state-node.purple { border-color:rgba(179,136,255,.45); }
    .state-node h4 { font-family:'Cinzel',serif; font-size:.68rem; letter-spacing:2px; }
    .state-node.gold h4   { color:var(--gold); }
    .state-node.blue h4   { color:var(--blue); }
    .state-node.green h4  { color:var(--green); }
    .state-node.red h4    { color:var(--red); }
    .state-node.purple h4 { color:var(--purple); }
    .state-node p { font-size:.6rem; color:#666; margin-top:3px; }
    .state-arrow { display:flex; flex-direction:column; align-items:center; gap:2px; padding:5px 0; }
    .state-arrow .arr  { color:var(--gold-dim); font-size:.95rem; }
    .state-arrow span  { font-size:.57rem; color:var(--text-dim); letter-spacing:1px; background:var(--bg); padding:1px 6px; }

    /* ── PATTERNS ── */
    .pattern-grid { display:grid; grid-template-columns:1fr 1fr; gap:24px; }
    .pattern-group { background:var(--bg2); border:1px solid var(--border); border-radius:12px; padding:24px; }
    .pattern-group h3 { font-family:'Cinzel',serif; font-size:.82rem; color:var(--gold); letter-spacing:3px; margin-bottom:18px; padding-bottom:10px; border-bottom:1px solid var(--border); }
    .pattern-item { display:flex; gap:12px; margin-bottom:14px; align-items:flex-start; }
    .p-badge { font-size:.56rem; padding:3px 8px; border-radius:20px; letter-spacing:1px; white-space:nowrap; flex-shrink:0; margin-top:2px; }
    .p-badge.gof  { background:rgba(200,146,42,.1); border:1px solid rgba(200,146,42,.35); color:var(--gold); }
    .p-badge.arch { background:rgba(122,191,255,.08); border:1px solid rgba(122,191,255,.3); color:var(--blue); }
    .p-info h4 { font-size:.76rem; color:var(--text); margin-bottom:3px; font-family:'Share Tech Mono',monospace; }
    .p-info p  { font-size:.67rem; color:#777; line-height:1.65; }

    /* ── COMPONENT ── */
    .comp-diagram { display:flex; flex-direction:column; gap:16px; }
    .comp-layer { border:1px solid var(--border); border-radius:10px; padding:16px 20px; position:relative; }
    .comp-layer.frontend { border-color:rgba(122,191,255,.35); }
    .comp-layer.backend  { border-color:rgba(200,146,42,.35); }
    .comp-layer.db       { border-color:rgba(109,255,179,.3); }
    .comp-layer.ai       { border-color:rgba(179,136,255,.3); }
    .comp-layer-label {
      position:absolute; top:-10px; left:16px;
      background:var(--bg); padding:0 8px;
      font-family:'Cinzel',serif; font-size:.6rem; letter-spacing:2px;
    }
    .comp-layer.frontend .comp-layer-label { color:var(--blue); }
    .comp-layer.backend  .comp-layer-label { color:var(--gold); }
    .comp-layer.db       .comp-layer-label { color:var(--green); }
    .comp-layer.ai       .comp-layer-label { color:var(--purple); }
    .comp-boxes { display:flex; flex-wrap:wrap; gap:10px; margin-top:8px; }
    .comp-box {
      background:rgba(255,255,255,.025);
      border:1px solid rgba(255,255,255,.07);
      border-radius:8px; padding:10px 16px;
      display:flex; flex-direction:column; gap:3px;
    }
    .comp-box.blue   { border-color:rgba(122,191,255,.2); }
    .comp-box.gold   { border-color:rgba(200,146,42,.25); }
    .comp-box.green  { border-color:rgba(109,255,179,.2); }
    .comp-box.purple { border-color:rgba(179,136,255,.2); }
    .comp-box .cb-name { font-family:'Share Tech Mono',monospace; font-size:.7rem; }
    .comp-box.blue .cb-name   { color:var(--blue); }
    .comp-box.gold .cb-name   { color:var(--gold); }
    .comp-box.green .cb-name  { color:var(--green); }
    .comp-box.purple .cb-name { color:var(--purple); }
    .comp-box .cb-desc { font-size:.6rem; color:#666; }
    .comp-connector { display:flex; align-items:center; gap:12px; padding:4px 0; }
    .comp-connector .cl { flex:1; height:1px; background:linear-gradient(90deg,transparent,var(--border),transparent); max-width:180px; }
    .comp-connector span { font-size:.58rem; color:var(--text-dim); letter-spacing:1px; }
  `;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
}
