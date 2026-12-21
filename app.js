// UI. La plata se calcula en logic.js.
const KEY = 'plata-viaje-v1';
// Clave pública VAPID; la privada está en el secret VAPID_PRIVATE del repo (ver .github/workflows/recordatorios.yml)
const VAPID = 'BFxT9mz3_zt7sUOezUlzHq_NaDZvvSq4F0BEIg5iYHq_PNGq6RXoyWn6T6Y3toau5hJxCP9PdAHbsCuY16sPb-Y';

// Íconos de línea (24x24, estilo Lucide)
const IC = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  users: '<circle cx="9" cy="7.5" r="3.5"/><path d="M2.5 20.5v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M16 4.1a3.5 3.5 0 0 1 0 6.8M21.5 20.5v-1a5 5 0 0 0-3.5-4.8"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  out: '<path d="M7 17 17 7M8 7h9v9"/>',
  inn: '<path d="M17 7 7 17M16 17H7V8"/>',
  swap: '<path d="m16 3 4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  pencil: '<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  food: '<path d="M4 3v7a3 3 0 0 0 3 3v8M10 3v7a3 3 0 0 1-3 3M7 3v5M20 15V3a4 4 0 0 0-4 4v6a2 2 0 0 0 2 2h2zm0 0v6"/>',
  car: '<path d="M5 11l1.6-4.4A2 2 0 0 1 8.5 5.3h7a2 2 0 0 1 1.9 1.3L19 11"/><rect x="3" y="11" width="18" height="6" rx="2"/><path d="M6 17v2M18 17v2M7 14h.01M17 14h.01"/>',
  bed: '<path d="M3 5v15M3 9h14a4 4 0 0 1 4 4v7M3 16h18"/><circle cx="7.5" cy="12.5" r="1.5"/>',
  drink: '<path d="M8 22h8M12 15v7M6 3h12l-1 6a5 5 0 0 1-10 0z"/><path d="M6.5 7h11"/>',
  cart: '<circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2.5 3h2.6l2.4 11.5a2 2 0 0 0 2 1.5h8.2a2 2 0 0 0 2-1.6L21 7H6"/>',
  bag: '<path d="M5 7h14l-1 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.1M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2M2 2l20 20"/>',
  share: '<path d="M12 15V3M7 8l5-5 5 5M20 14v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5"/>',
  upload: '<path d="M12 3v12M7 10l5 5 5-5M20 14v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  userPlus: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M19 8v6M16 11h6"/>',
};
const ic = (n, extra = '') => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" ${extra}>${IC[n]}</svg>`;
const tile = (n, color, bg, sm = true) => `<span class="tile${sm ? ' sm' : ''}" style="color:${color};background:${bg}">${ic(n)}</span>`;

const CAT = {
  Comida: ['food', '#EA6A0C', '#FFF0E5'], Transporte: ['car', '#0B8BD0', '#E5F4FC'], Alojamiento: ['bed', '#7C4DEB', '#F0EAFF'],
  Salidas: ['drink', '#DB2777', '#FDE8F2'], 'Súper': ['cart', '#0B9F6E', '#E5F7F0'], Compras: ['bag', '#C47A06', '#FEF3DE'], Otros: ['box', '#5B6787', '#EEF1F6'],
};
const WAL = { Efectivo: ['cash', '#0B9F6E', '#E5F7F0'], Tarjeta: ['card', '#2F4BFF', '#EAEEFF'], Virtual: ['phone', '#7C4DEB', '#F0EAFF'] };
const TYPES = [['gasto', 'Gasto'], ['in', 'Ingreso'], ['fx', 'Cambio'], ['settle', 'Saldar'], ['adj', 'Ajuste']];
const AVC = [['#2F4BFF', '#EAEEFF'], ['#EA6A0C', '#FFF0E5'], ['#0B9F6E', '#E5F7F0'], ['#7C4DEB', '#F0EAFF'], ['#DB2777', '#FDE8F2'], ['#0B8BD0', '#E5F4FC']];
const TITLES = { inicio: 'Plata Viaje', movs: 'Actividad', amigos: 'Amigos', ajustes: 'Ajustes' };

const $ = s => document.querySelector(s);
const app = $('#app'), dlg = $('#dlg');
const today = () => new Date().toLocaleDateString('sv'); // YYYY-MM-DD local
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const num = (n, cur) => {
  const d = cur === 'USD' ? 2 : 0;
  return Math.abs(n).toLocaleString('es-AR', { minimumFractionDigits: d, maximumFractionDigits: d });
};
const fmt = (n, cur) => { const r = num(n, cur); return (n < 0 && /[1-9]/.test(r) ? '-' : '') + cur + ' ' + r; };
const money = (n, cur) => S.hide ? cur + ' •••••' : fmt(n, cur);
const cls = n => n < -0.005 ? 'neg' : n > 0.005 ? 'pos' : '';
const accName = id => { const a = ACCS.find(a => a.id === id); return `${a.tipo} ${a.cur}`; };
const inputNum = (n, cur) => cur === 'USD' ? n.toFixed(2) : String(Math.round(n));
const inCur = (byCur, cur) => convert(toUSD(byCur, S.rates), 'USD', cur, S.rates);
const avatar = (p, xs) => {
  const i = S.people.indexOf(p), [c, bg] = AVC[(i < 0 ? p.length : i) % AVC.length];
  return `<span class="av${xs ? ' xs' : ''}" style="color:${c};background:${bg}">${esc((p === ME ? 'Vos' : p)[0].toUpperCase())}</span>`;
};
const dayLabel = d => {
  if (d === today()) return 'Hoy';
  const y = new Date(); y.setDate(y.getDate() - 1);
  if (d === y.toLocaleDateString('sv')) return 'Ayer';
  return new Date(d + 'T12:00').toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'short' });
};
const sortMovs = movs => [...movs].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

// Curvas de nivel de la cordillera, firma visual de la tarjeta de saldo
const ANDES = `<svg class="andes" viewBox="0 0 300 120" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" fill="none" stroke="#fff">
  <path d="M0 120 60 66l22 16 46-58 28 30 30-24 44 44 30-18 40 64" stroke-opacity=".22" stroke-width="1.4"/>
  <path d="M20 120 64 82l20 13 44-46 26 24 30-19 40 36 30-14 26 44" stroke-opacity=".14" stroke-width="1.2"/>
  <path d="M40 120 68 98l18 10 42-34 24 18 30-14 38 28 28-10 12 24" stroke-opacity=".08" stroke-width="1"/>
</svg>`;

// Acepta "15000", "15.000", "12,5", "1.234,56", "-500"
function parseNum(s) {
  s = String(s ?? '').replace(/\s/g, '');
  if (!s) return NaN;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  return Number(s);
}

let S = load(), tab = 'inicio', F = null;

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && Array.isArray(s.movs)) return s;
  } catch {}
  return { people: [ME], rates: { USD: 1, ARS: 1200, CLP: 950 }, movs: [] };
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { alert('¡No se pudo guardar! Exportá un backup YA. ' + e.message); }
  saveForSW();
  render();
}

// Copia para el service worker, que arma el texto de los recordatorios (no puede leer localStorage)
const saveForSW = () => self.caches?.open('plata-state')
  .then(c => c.put('state.json', new Response(JSON.stringify(S)))).catch(() => {});

let installEvt = null;
const standalone = () => matchMedia('(display-mode: standalone)').matches;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; render(); });
addEventListener('appinstalled', () => { installEvt = null; render(); });

async function instalar() {
  if (!installEvt) return;
  installEvt.prompt();
  await installEvt.userChoice;
  installEvt = null;
  render();
}

async function activarPush() {
  try {
    need(await Notification.requestPermission() === 'granted', 'Necesito permiso para mandarte notificaciones.');
    const reg = await navigator.serviceWorker.ready;
    const key = Uint8Array.from(atob(VAPID.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    S.pushSub = JSON.stringify(sub);
    save();
  } catch (e) { alert('No se pudo activar: ' + e.message); }
}

async function probarPush() {
  try {
    need(Notification.permission === 'granted', 'Primero activá los recordatorios.');
    const [title, body] = reminderText(S, new Date().getHours() < 16 ? 'morning' : 'night', today());
    await (await navigator.serviceWorker.ready).showNotification(title, { body, icon: 'icon-192.png', badge: 'icon-192.png' });
  } catch (e) { alert(e.message); }
}

function pushUI() {
  if (!('PushManager' in window) || !('serviceWorker' in navigator)) return '<div class="note">Este navegador no soporta notificaciones. Abrila desde Chrome.</div>';
  if (Notification.permission === 'denied') return '<div class="note">Bloqueaste las notificaciones. Activalas en Ajustes de Android → Apps → Chrome → Notificaciones.</div>';
  if (!S.pushSub) return `<button class="btn" data-act="push">${ic('bell')}Activar recordatorios</button>`;
  return `
    <button class="btn" data-act="copysub">Copiar código de activación</button>
    <button class="btn ghost" data-act="testpush">${ic('bell')}Probar notificación</button>
    <details class="note"><summary>Ver código</summary><textarea readonly rows="4">${esc(S.pushSub)}</textarea></details>`;
}

// ---------- movimientos ----------

function describe(m) {
  const ac = m.acc && accCur(m.acc);
  switch (m.type) {
    case 'in': return { ico: tile('inn', '#0B9F6E', '#E5F7F0'), t: m.desc || 'Ingreso', s: accName(m.acc), a: '+' + fmt(m.amt, ac), c: 'pos' };
    case 'adj': return { ico: tile('pencil', '#5B6787', '#EEF1F6'), t: 'Ajuste de saldo', s: accName(m.acc), a: (m.amt > 0 ? '+' : '') + fmt(m.amt, ac), c: cls(m.amt) };
    case 'fx': return { ico: tile('swap', '#2F4BFF', '#EAEEFF'), t: `Cambio ${ac} → ${accCur(m.toAcc)}`, s: `${accName(m.acc)} → ${accName(m.toAcc)}`, a: '+' + fmt(m.toAmt, accCur(m.toAcc)), sub: '-' + fmt(m.amt, ac), c: '' };
    case 'settle': return { ico: tile('check', '#7C4DEB', '#F0EAFF'), t: m.from === ME ? `Le pagaste a ${m.to}` : m.to === ME ? `${m.from} te pagó` : `${m.from} le pagó a ${m.to}`, s: m.acc ? accName(m.acc) : 'Pago entre amigos', a: (m.to === ME ? '+' : m.from === ME ? '-' : '') + fmt(m.amt, m.cur), c: m.to === ME ? 'pos' : '' };
    case 'gasto': {
      const [i, c, bg] = CAT[m.cat] || CAT.Otros;
      let s = m.payer === ME ? accName(m.acc) : `Pagó ${m.payer}`;
      const shared = m.payer !== ME || m.parts.length > 1 || m.parts[0] !== ME;
      if (shared) s += m.shares ? ' · a medida' : ` · entre ${m.parts.length}`;
      const sub = m.payer === ME && ac !== m.cur ? '= ' + fmt(m.accAmt, ac)
        : !shared ? '' : m.parts.includes(ME) ? 'Tu parte ' + fmt(shareOf(m, ME), m.cur) : 'No participaste';
      return { ico: tile(i, c, bg), t: m.desc || m.cat, s, a: '-' + fmt(m.amt, m.cur), sub, c: '' };
    }
  }
}

function txList(movs, del) {
  let out = '', last = '';
  for (const m of movs) {
    if (m.date !== last) { out += `${last ? '</div>' : ''}<div class="day">${dayLabel(m.date)}</div><div class="card flush">`; last = m.date; }
    const d = describe(m);
    out += `<div class="tx">${d.ico}
      <span class="mid"><b>${esc(d.t)}</b><small>${esc(d.s)}</small></span>
      <span class="amt tab-num ${d.c}">${esc(d.a)}${d.sub ? `<small>${esc(d.sub)}</small>` : ''}</span>
      ${del ? `<button class="del" data-del="${m.id}" aria-label="Borrar">${ic('trash')}</button>` : ''}
    </div>`;
  }
  return out + (last ? '</div>' : '');
}

const empty = (icon, title, text) => `<div class="card empty">${tile(icon, '#2F4BFF', '#EAEEFF', false)}<b>${title}</b>${text}</div>`;

// ---------- vistas ----------

function vInicio() {
  const hc = S.heroCur || 'USD';
  const b = accBalances(S.movs);
  const total = ACCS.reduce((s, a) => s + convert(b[a.id], a.cur, hc, S.rates), 0);
  const [int, dec] = num(total, hc).split(',');
  const g = groupBalances(S.movs);
  const meNet = inCur(Object.fromEntries(Object.entries(g).map(([c, ps]) => [c, ps[ME] || 0])), hc);
  const hoy = mySpend(S.movs, today()), tot = mySpend(S.movs);
  const totHc = inCur(tot.byCur, hc);
  const cats = Object.entries(tot.byCat).map(([c, byCur]) => [c, inCur(byCur, hc), byCur]).sort((a, b) => b[1] - a[1]);
  const days = new Set(S.movs.filter(m => m.type === 'gasto').map(m => m.date)).size;
  const amount = S.hide ? '•••••••'
    : `${total < 0 && /[1-9]/.test(int + (dec || '')) ? '-' : ''}${int}${dec ? `<span class="dec">,${dec}</span>` : ''}`;

  return `
  ${installEvt && !standalone() ? `<div class="card banner">${tile('download', '#2F4BFF', '#EAEEFF', false)}
    <span class="mid"><b>Instalá la app</b><small>Funciona sin internet y te manda recordatorios.</small></span>
    <button class="pill" data-act="install">Instalar</button></div>` : ''}
  <section class="hero">
    <div class="head">
      <span class="lbl">Saldo total <button class="eye" data-act="hide" aria-label="${S.hide ? 'Mostrar' : 'Ocultar'} saldo">${ic(S.hide ? 'eyeOff' : 'eye')}</button></span>
    </div>
    <div class="amount"><span class="c">${hc}</span>${amount}</div>
    <div class="foot">
      <div class="seg-d" role="group" aria-label="Moneda">${CURS.map(c => `<button data-hero="${c}" class="${c === hc ? 'on' : ''}">${c}</button>`).join('')}</div>
      ${Math.abs(meNet) > 0.005 ? `<span class="owe"><span class="d" style="background:${meNet > 0 ? '#3DDC97' : '#FF7A7E'}"></span>${meNet > 0 ? 'Te deben' : 'Debés'} ${money(Math.abs(meNet), hc)}</span>` : ''}
    </div>
    ${ANDES}
  </section>

  <div class="actions">
    ${[['gasto', 'Gastar', 'out', '#E5484D', '#FDECEC'], ['fx', 'Cambiar', 'swap', '#2F4BFF', '#EAEEFF'],
       ['in', 'Cargar', 'inn', '#0B9F6E', '#E5F7F0'], ['settle', 'Saldar', 'check', '#7C4DEB', '#F0EAFF']]
      .map(([t, l, i, c, bg]) => `<button data-new="${t}">${tile(i, c, bg, false)}${l}</button>`).join('')}
  </div>

  <div class="sec"><h2>Mis cuentas</h2></div>
  <div class="wallets">
    ${Object.entries(WAL).map(([t, [i, c, bg]]) => {
      const accs = ACCS.filter(a => a.tipo === t);
      const sum = accs.reduce((s, a) => s + convert(b[a.id], a.cur, hc, S.rates), 0);
      return `<div class="card wallet">
        <div class="hd">${tile(i, c, bg, false)}<div><b>${t}</b><small class="tab-num">≈ ${money(sum, hc)}</small></div></div>
        ${accs.map(a => `<div class="l tab-num"><span>${a.cur}</span><span class="${b[a.id] < -0.005 ? 'neg' : ''}">${S.hide ? '•••••' : num(b[a.id], a.cur).replace(/^/, b[a.id] < -0.005 ? '-' : '')}</span></div>`).join('')}
        ${t === 'Tarjeta' ? '<div class="note">En rojo: lo que vas a pagar en el resumen.</div>' : ''}
      </div>`;
    }).join('')}
  </div>

  <div class="sec"><h2>Mis gastos</h2></div>
  <div class="card">
    <div class="split">
      <div class="stat"><small>Hoy</small><b class="tab-num">${money(inCur(hoy.byCur, hc), hc)}</b></div>
      <div class="stat"><small>Todo el viaje</small><b class="tab-num">${money(totHc, hc)}</b>${days > 1 ? `<div class="sub tab-num">${money(totHc / days, hc)} por día</div>` : ''}</div>
    </div>
    ${cats.length ? `
      <div class="bar">${cats.map(([c, v]) => `<span style="flex:${v};background:${(CAT[c] || CAT.Otros)[1]}"></span>`).join('')}</div>
      ${cats.map(([c, v, byCur]) => { const [i, col, bg] = CAT[c] || CAT.Otros; return `<div class="cat-row">${tile(i, col, bg)}
        <span class="mid">${esc(c)}<small>${Math.round(v / totHc * 100)}% del total</small></span>
        <span class="v tab-num">${money(v, hc)}${Object.keys(byCur).some(k => k !== hc) ? `<small>${Object.entries(byCur).map(([k, x]) => money(x, k)).join(' · ')}</small>` : ''}</span></div>`; }).join('')}`
    : '<div class="note">Cuenta solo tu parte de cada gasto compartido.</div>'}
  </div>

  <div class="sec"><h2>Últimos movimientos</h2>${S.movs.length > 5 ? '<button data-go="movs">Ver todo</button>' : ''}</div>
  ${S.movs.length ? txList(sortMovs(S.movs).slice(0, 5))
    : empty('inn', 'Empezá cargando lo que llevás', 'Tocá “Cargar” y anotá la plata de cada cuenta.')}`;
}

function vMovs() {
  return S.movs.length ? txList(sortMovs(S.movs), true)
    : empty('list', 'Todavía no hay movimientos', 'Tocá + para cargar el primero.');
}

function vAmigos() {
  const g = groupBalances(S.movs), sets = settlements(g);
  return `
  <div class="sec" style="margin-top:8px"><h2>Grupo</h2><span class="note" style="margin:0">${S.people.length} personas</span></div>
  <div class="card">
    <div class="people">
      ${S.people.map(p => `<div class="person">${avatar(p)}${esc(p === ME ? 'Vos' : p)}${p === ME ? '' : `<button class="rm" data-rmp="${esc(p)}" aria-label="Quitar a ${esc(p)}">${ic('x')}</button>`}</div>`).join('')}
    </div>
    <div class="addp"><input id="newp" placeholder="Nombre" aria-label="Nombre de la persona" autocomplete="off"><button class="pill soft" data-act="addp">Agregar</button></div>
  </div>

  <div class="sec"><h2>Para quedar a mano</h2></div>
  ${sets.length ? `<div class="card flush">${sets.map((s, i) => `<div class="settle"><span class="pair">${avatar(s.from)}${avatar(s.to)}</span>
      <span class="mid">${s.from === ME ? `Le pagás a ${esc(s.to)}` : s.to === ME ? `${esc(s.from)} te paga` : `${esc(s.from)} → ${esc(s.to)}`}<b class="tab-num">${fmt(s.amt, s.cur)}</b></span>
      <button class="pill" data-settle="${i}">Saldar</button></div>`).join('')}</div>`
    : empty('check', 'Están todos a mano', 'Al cargar un gasto, activá “Compartido con amigos”.')}

  ${Object.entries(g).map(([cur, ps]) => `<div class="sec"><h2>Balance en ${cur}</h2></div><div class="card flush">
    ${Object.entries(ps).map(([p, v]) => `<div class="tx">${avatar(p)}<span class="mid"><b>${esc(p === ME ? 'Vos' : p)}</b><small>${v > 0.005 ? 'Le deben' : v < -0.005 ? 'Debe' : 'A mano'}</small></span><span class="amt tab-num ${cls(v)}">${fmt(v, cur)}</span></div>`).join('')}
  </div>`).join('')}`;
}

function vAjustes() {
  return `
  <div class="sec" style="margin-top:8px"><h2>App</h2></div>
  <div class="card">
    <div class="backup">${tile('download', '#2F4BFF', '#EAEEFF', false)}<div><b>${standalone() ? 'App instalada ✓' : 'Instalar en el celu'}</b>
      <span class="note">${standalone() ? 'Ya la tenés en tu pantalla principal.' : installEvt ? 'Queda como una app más, con su ícono y sin barra del navegador.' : 'En Chrome: menú ⋮ → “Agregar a pantalla principal”.'}</span></div></div>
    ${!standalone() && installEvt ? `<button class="btn" data-act="install">${ic('download')}Instalar app</button>` : ''}
  </div>
  <div class="sec"><h2>Recordatorios</h2></div>
  <div class="card">
    <div class="backup">${tile('bell', '#EA6A0C', '#FFF0E5', false)}<div><b>Todos los días, 10:00 y 22:00</b>
      <span class="note">A la mañana: cuánto tenés. A la noche: si te falta cargar gastos y si hace mucho que no hacés backup.</span></div></div>
    ${pushUI()}
  </div>
  <div class="sec"><h2>Tasas de cambio</h2></div>
  <div class="card">
    <div class="field"><span>1 USD en ARS</span><input data-rate="ARS" inputmode="decimal" value="${S.rates.ARS}" aria-label="Pesos argentinos por dólar"></div>
    <div class="field"><span>1 USD en CLP</span><input data-rate="CLP" inputmode="decimal" value="${S.rates.CLP}" aria-label="Pesos chilenos por dólar"></div>
    <div class="note">Se usan para los totales y para pagos en otra moneda. Se actualizan solas cuando registrás un cambio contra USD.</div>
  </div>
  <div class="sec"><h2>Backup</h2></div>
  <div class="card">
    <div class="backup">${tile('shield', '#0B9F6E', '#E5F7F0', false)}<div><b>Último backup: ${S.lastBackup ? dayLabel(S.lastBackup) : 'nunca'}</b><span class="note">Exportalo seguido y mandátelo por WhatsApp.</span></div></div>
    <button class="btn" data-act="export">${ic('share')}Exportar backup</button>
    <button class="btn ghost" data-act="import">${ic('upload')}Importar backup</button>
    <input type="file" id="imp" accept=".json,.txt,application/json,text/plain" hidden>
  </div>
  <div class="sec"><h2>Datos</h2></div>
  <button class="btn danger" data-act="wipe">${ic('trash')}Borrar todos los datos</button>`;
}

function render() {
  app.innerHTML = { inicio: vInicio, movs: vMovs, amigos: vAmigos, ajustes: vAjustes }[tab]();
  $('#ttl').textContent = TITLES[tab];
  $('#sub').textContent = new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#rate').textContent = `USD 1 = CLP ${num(S.rates.CLP, 'CLP')}`;
  document.querySelectorAll('nav [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
}

// ---------- formulario ----------

const opts = (list, sel) => list.map(([v, l]) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(l)}</option>`).join('');
const accSel = (name, sel) => `<select name="${name}">${opts(ACCS.map(a => [a.id, `${a.tipo} ${a.cur}`]), sel)}</select>`;
const pplSel = (name, sel) => `<select name="${name}">${opts(S.people.map(p => [p, p === ME ? 'Vos' : p]), sel)}</select>`;
const curChips = sel => `<div class="curs"><div class="chips">${CURS.map(c =>
  `<label><input type="radio" name="cur" value="${c}"${c === sel ? ' checked' : ''}><span>${c}</span></label>`).join('')}</div></div>`;
const bigAmt = (label, name, v) => `<div class="big-in"><small>${label}</small><input name="${name}" class="tab-num" inputmode="decimal" placeholder="0" value="${esc(v ?? '')}" autocomplete="off" aria-label="${label}"></div>`;
const lab = t => `<span class="lab">${t}</span>`;

function openForm(type = 'gasto', pre = {}) {
  F = { type, ...pre };
  renderForm();
  dlg.showModal();
  if (!pre.amt) $('#frm [name=amt]')?.focus();
}

function renderForm() {
  const f = F, cur = f.cur || 'CLP';
  let body;
  if (f.type === 'gasto') body = `
    ${bigAmt('¿Cuánto gastaste?', 'amt')}${curChips(cur)}
    ${lab('Categoría')}<div class="cats">${Object.entries(CAT).map(([c, [i, col, bg]]) =>
      `<label><input type="radio" name="cat" value="${c}"${c === 'Comida' ? ' checked' : ''}><span>${tile(i, col, bg)}${c}</span></label>`).join('')}</div>
    ${lab('Descripción')}<input name="desc" placeholder="Ej: cena en Valparaíso" autocomplete="off">
    <div data-me>${lab('Pagaste con')}${accSel('acc', 'ef-' + cur)}</div>
    <label class="switch"><span><b>Compartido con amigos</b><small>${S.people.length > 1 ? 'Se suma al balance del grupo' : 'Primero agregá amigos en la pestaña Amigos'}</small></span>
      <input type="checkbox" name="shared" role="switch"${S.people.length > 1 ? '' : ' disabled'}><i></i></label>
    <div class="shared-box" data-shared hidden>
      ${lab('¿Quién pagó?')}${pplSel('payer', ME)}
      ${lab('¿Cómo se divide?')}<div class="curs"><div class="chips">
        <label><input type="radio" name="mode" value="eq" checked><span>Partes iguales</span></label>
        <label><input type="radio" name="mode" value="amt"><span>Montos a medida</span></label>
      </div></div>
      <div data-mode="eq">${lab('Entre')}<div class="chips">${S.people.map(p =>
        `<label><input type="checkbox" name="parts" value="${esc(p)}" checked><span>${avatar(p, true)}${esc(p === ME ? 'Vos' : p)}</span></label>`).join('')}</div></div>
      <div data-mode="amt" hidden>${lab('Cuánto le toca a cada uno')}${S.people.map((p, i) =>
        `<div class="share-row">${avatar(p, true)}<span class="n">${esc(p === ME ? 'Vos' : p)}</span><input name="sh${i}" class="tab-num" inputmode="decimal" placeholder="0" autocomplete="off" aria-label="Parte de ${esc(p === ME ? 'vos' : p)}"></div>`).join('')}</div>
    </div>`;
  else if (f.type === 'in') body = `
    ${bigAmt('¿Cuánto cargás?', 'amt')}
    ${lab('Cuenta')}${accSel('acc', 'ef-USD')}
    ${lab('Descripción')}<input name="desc" placeholder="Ej: lo que llevo" autocomplete="off">`;
  else if (f.type === 'fx') body = `
    ${bigAmt('¿Cuánto entregás?', 'amt')}
    <div class="two"><div>${lab('Desde')}${accSel('acc', 'ef-USD')}</div><div>${lab('Hacia')}${accSel('toAcc', 'ef-CLP')}</div></div>
    ${lab('¿Cuánto recibís?')}<input name="toAmt" class="tab-num" inputmode="decimal" placeholder="0" autocomplete="off">`;
  else if (f.type === 'settle') body = `
    <div class="two" style="margin-top:6px"><div>${lab('Paga')}${pplSel('from', f.from || ME)}</div><div>${lab('Recibe')}${pplSel('to', f.to || S.people[1] || ME)}</div></div>
    ${bigAmt('Monto', 'amt', f.amt)}${curChips(cur)}
    <div data-me>${lab('Tu cuenta')}${accSel('acc', 'ef-' + cur)}</div>`;
  else body = `
    ${lab('Cuenta')}${accSel('acc', 'ef-USD')}
    ${bigAmt('Saldo real que tenés', 'amt')}`;

  dlg.innerHTML = `<form id="frm" novalidate>
    <div class="grab"></div>
    <div class="seg" role="tablist">${TYPES.map(([t, l]) => `<button type="button" role="tab" aria-selected="${t === f.type}" data-type="${t}" class="${t === f.type ? 'on' : ''}">${l}</button>`).join('')}</div>
    ${body}
    ${f.type === 'adj' ? '' : `${lab('Fecha')}<input name="date" type="date" value="${today()}">`}
    <div class="hint" id="hint" role="status"></div>
    <button class="btn" type="submit">Guardar</button>
    <button class="btn ghost" type="button" data-cancel>Cancelar</button>
  </form>`;
  hint();
}

function hint() {
  const frm = $('#frm'); if (!frm) return;
  const fd = new FormData(frm), v = k => fd.get(k), amt = parseNum(v('amt'));
  let h = '', me = false;
  if (F.type === 'gasto') {
    const shared = !!v('shared'), mode = v('mode'), cur = v('cur');
    me = !shared || v('payer') === ME;
    frm.querySelectorAll('[data-shared]').forEach(e => e.hidden = !shared);
    frm.querySelectorAll('[data-mode]').forEach(e => e.hidden = e.dataset.mode !== mode);
    if (shared && amt > 0 && mode === 'eq') {
      const n = fd.getAll('parts').length;
      if (n) h += `${fmt(amt / n, cur)} cada uno. `;
    } else if (shared && amt > 0) {
      const rest = amt - S.people.reduce((s, _, i) => s + (parseNum(v('sh' + i)) || 0), 0);
      h += Math.abs(rest) < 0.005 ? '✓ Los montos cuadran. ' : rest > 0 ? `Faltan asignar ${fmt(rest, cur)}. ` : `Te pasaste por ${fmt(-rest, cur)}. `;
    }
    const ac = accCur(v('acc'));
    if (me && amt > 0 && ac !== v('cur')) h += `Se descuenta ≈ ${fmt(convert(amt, v('cur'), ac, S.rates), ac)} de ${accName(v('acc'))}.`;
  } else if (F.type === 'settle') {
    me = v('from') === ME || v('to') === ME;
    const ac = accCur(v('acc'));
    if (me && amt > 0 && ac !== v('cur')) h = `≈ ${fmt(convert(amt, v('cur'), ac, S.rates), ac)} en ${accName(v('acc'))}.`;
  } else if (F.type === 'fx') {
    const to = parseNum(v('toAmt')), a = accCur(v('acc')), b = accCur(v('toAcc'));
    if (amt > 0 && to > 0) h = 'Tasa: ' + (a === 'USD' ? `1 USD = ${(to / amt).toFixed(2)} ${b}` : b === 'USD' ? `1 USD = ${(amt / to).toFixed(2)} ${a}` : `1 ${a} = ${(to / amt).toFixed(4)} ${b}`);
  } else if (F.type === 'adj') {
    const bal = accBalances(S.movs)[v('acc')], c = accCur(v('acc'));
    h = `La app dice ${fmt(bal, c)}.` + (Number.isFinite(amt) ? ` Ajuste: ${fmt(amt - bal, c)}` : '');
  }
  frm.querySelectorAll('[data-me]').forEach(e => e.hidden = !me);
  $('#hint').textContent = h;
  $('#hint').classList.remove('err');
}

function need(ok, msg) { if (!ok) throw new Error(msg); }

function submit(e) {
  e.preventDefault();
  const fd = new FormData(e.target), v = k => fd.get(k), amt = parseNum(v('amt'));
  const date = v('date') || today();
  let m;
  try {
    if (F.type === 'gasto') {
      need(amt > 0, 'Poné un monto válido');
      const shared = !!v('shared');
      m = { type: 'gasto', amt, cur: v('cur'), desc: v('desc').trim(), cat: v('cat'), payer: shared ? v('payer') : ME, parts: [ME], date };
      if (shared && v('mode') === 'eq') {
        m.parts = fd.getAll('parts');
        need(m.parts.length, 'Elegí al menos una persona');
      } else if (shared) {
        const shares = {};
        S.people.forEach((p, i) => {
          const x = parseNum(v('sh' + i)) || 0;
          need(x >= 0, 'Los montos no pueden ser negativos');
          if (x > 0) shares[p] = x;
        });
        const sum = Object.values(shares).reduce((a, b) => a + b, 0);
        need(Math.abs(sum - amt) < 0.005, `Los montos suman ${fmt(sum, m.cur)} y el gasto es ${fmt(amt, m.cur)}`);
        m.shares = shares;
        m.parts = Object.keys(shares);
      }
      if (m.payer === ME) { m.acc = v('acc'); m.accAmt = convert(amt, m.cur, accCur(m.acc), S.rates); }
    } else if (F.type === 'in') {
      need(amt > 0, 'Poné un monto válido');
      m = { type: 'in', acc: v('acc'), amt, desc: v('desc').trim(), date };
    } else if (F.type === 'fx') {
      const toAmt = parseNum(v('toAmt'));
      need(amt > 0 && toAmt > 0, 'Poné los dos montos');
      need(v('acc') !== v('toAcc'), 'Elegí cuentas distintas');
      m = { type: 'fx', acc: v('acc'), amt, toAcc: v('toAcc'), toAmt, date };
      const a = accCur(m.acc), b = accCur(m.toAcc);
      if (a === 'USD' && b !== 'USD') S.rates[b] = toAmt / amt;
      if (b === 'USD' && a !== 'USD') S.rates[a] = amt / toAmt;
    } else if (F.type === 'settle') {
      need(amt > 0, 'Poné un monto válido');
      need(v('from') !== v('to'), 'Paga y recibe tienen que ser distintos');
      m = { type: 'settle', from: v('from'), to: v('to'), amt, cur: v('cur'), date };
      if (m.from === ME || m.to === ME) { m.acc = v('acc'); m.accAmt = convert(amt, m.cur, accCur(m.acc), S.rates); }
    } else {
      need(Number.isFinite(amt), 'Poné el saldo real');
      const delta = amt - accBalances(S.movs)[v('acc')];
      need(Math.abs(delta) > 0.001, 'Ya coincide, no hace falta ajustar');
      m = { type: 'adj', acc: v('acc'), amt: delta, date };
    }
  } catch (err) { $('#hint').textContent = err.message; $('#hint').classList.add('err'); return; }
  m.id = Date.now();
  S.movs.push(m);
  dlg.close();
  save();
}

dlg.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close(); // tocar afuera cierra
  const t = e.target.closest('[data-type]');
  if (t) { F = { type: t.dataset.type }; renderForm(); }
  if (e.target.closest('[data-cancel]')) dlg.close();
});
dlg.addEventListener('input', hint);
dlg.addEventListener('change', e => {
  // Al cambiar la moneda, sugerir la cuenta de efectivo de esa moneda
  if (e.target.name === 'cur') { const acc = $('#frm [name=acc]'); if (acc) acc.value = 'ef-' + e.target.value; }
  hint();
});
dlg.addEventListener('submit', submit);

// ---------- acciones ----------

async function exportar() {
  const name = `plata-viaje-${today()}`;
  const data = JSON.stringify(S);
  S.lastBackup = today(); save();
  // .txt porque Android/WhatsApp no comparten .json
  const file = new File([data], name + '.txt', { type: 'text/plain' });
  try {
    if (navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], title: name });
  } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  a.download = name + '.json';
  a.click();
}

async function importar(file) {
  try {
    const d = JSON.parse(await file.text());
    need(Array.isArray(d.movs) && Array.isArray(d.people) && d.rates, 'El archivo no es un backup válido');
    if (!confirm(`¿Reemplazar todo con este backup (${d.movs.length} movimientos)?`)) return;
    S = d; save();
  } catch (e) { alert('No se pudo importar: ' + e.message); }
}

app.addEventListener('click', e => {
  const el = e.target.closest('[data-del],[data-rmp],[data-settle],[data-act],[data-hero],[data-new],[data-go]');
  if (!el) return;
  const d = el.dataset;
  if (d.hero) { S.heroCur = d.hero; save(); }
  if (d.new) openForm(d.new);
  if (d.go) { tab = d.go; render(); scrollTo(0, 0); }
  if (d.del && confirm('¿Borrar este movimiento?')) { S.movs = S.movs.filter(m => m.id !== +d.del); save(); }
  if (d.rmp) {
    const used = S.movs.some(m => m.payer === d.rmp || m.from === d.rmp || m.to === d.rmp || m.parts?.includes(d.rmp));
    if (used) alert(`${d.rmp} tiene movimientos, no se puede quitar.`);
    else { S.people = S.people.filter(p => p !== d.rmp); save(); }
  }
  if (d.settle) {
    const s = settlements(groupBalances(S.movs))[+d.settle];
    openForm('settle', { from: s.from, to: s.to, cur: s.cur, amt: inputNum(s.amt, s.cur) });
  }
  if (d.act === 'hide') { S.hide = !S.hide; save(); }
  if (d.act === 'install') instalar();
  if (d.act === 'push') activarPush();
  if (d.act === 'testpush') probarPush();
  if (d.act === 'copysub') navigator.clipboard.writeText(S.pushSub)
    .then(() => { el.textContent = '¡Copiado! Pasáselo a Claude'; }, () => { el.nextElementSibling.nextElementSibling.open = true; });
  if (d.act === 'addp') {
    const n = $('#newp').value.trim();
    if (n && !S.people.includes(n)) { S.people.push(n); save(); }
  }
  if (d.act === 'export') exportar();
  if (d.act === 'import') $('#imp').click();
  if (d.act === 'wipe' && confirm('¿Borrar TODO? Exportá un backup antes.') && confirm('¿Seguro seguro?')) {
    localStorage.removeItem(KEY); S = load(); save();
  }
});
app.addEventListener('change', e => {
  if (e.target.id === 'imp' && e.target.files[0]) importar(e.target.files[0]);
  const c = e.target.dataset.rate;
  if (c) { const n = parseNum(e.target.value); if (n > 0) { S.rates[c] = n; save(); } }
});
app.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'newp') $('[data-act=addp]').click(); });

document.querySelectorAll('nav [data-ic]').forEach(b => b.insertAdjacentHTML('afterbegin', ic(b.dataset.ic)));
$('#nav').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { tab = b.dataset.tab; render(); scrollTo(0, 0); } });
$('#fab').addEventListener('click', () => openForm());

navigator.storage?.persist?.(); // pide a Android que no borre los datos
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
saveForSW();
render();
