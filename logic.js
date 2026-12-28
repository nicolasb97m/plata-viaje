// Lógica pura de plata: sin DOM, testeable con `node test.js`.

const CURS = ['ARS', 'CLP', 'USD'];
const ACCS = [
  { id: 'ef-ARS', tipo: 'Efectivo', cur: 'ARS' },
  { id: 'ef-CLP', tipo: 'Efectivo', cur: 'CLP' },
  { id: 'ef-USD', tipo: 'Efectivo', cur: 'USD' },
  { id: 'tj-ARS', tipo: 'Tarjeta', cur: 'ARS' },
  { id: 'tj-USD', tipo: 'Tarjeta', cur: 'USD' },
  { id: 'vi-ARS', tipo: 'Virtual', cur: 'ARS' },
  { id: 'vi-CLP', tipo: 'Virtual', cur: 'CLP' },
  { id: 'vi-USD', tipo: 'Virtual', cur: 'USD' },
];
const ME = 'Yo';

const accCur = id => ACCS.find(a => a.id === id).cur;

// rates = unidades por 1 USD, ej { USD: 1, ARS: 1200, CLP: 950 }
const convert = (amt, from, to, rates) => from === to ? amt : amt / rates[from] * rates[to];

// Saldo de cada cuenta.
// Tipos: in (ingreso), gasto, fx (cambio), adj (ajuste, amt = delta), settle (pago entre amigos)
function accBalances(movs) {
  const b = Object.fromEntries(ACCS.map(a => [a.id, 0]));
  for (const m of movs) {
    if (m.type === 'in' || m.type === 'adj') b[m.acc] += m.amt;
    else if (m.type === 'fx') { b[m.acc] -= m.amt; b[m.toAcc] += m.toAmt; }
    else if (m.type === 'gasto' && m.payer === ME) b[m.acc] -= m.accAmt;
    else if (m.type === 'settle') {
      if (m.from === ME) b[m.acc] -= m.accAmt;
      if (m.to === ME) b[m.acc] += m.accAmt;
    }
  }
  return b;
}

// Parte de p en un gasto: montos a medida (m.shares) o partes iguales entre m.parts.
const shareOf = (m, p) => m.shares ? (m.shares[p] || 0) : m.parts.includes(p) ? m.amt / m.parts.length : 0;

// Balance tipo Tricount, separado por moneda. Positivo = le deben, negativo = debe.
function groupBalances(movs) {
  const g = {};
  const add = (cur, p, v) => { g[cur] ??= {}; g[cur][p] = (g[cur][p] || 0) + v; };
  for (const m of movs) {
    if (m.type === 'gasto') {
      if (m.payer === ME && m.parts.length === 1 && m.parts[0] === ME) continue; // gasto personal
      add(m.cur, m.payer, m.amt);
      for (const p of m.parts) add(m.cur, p, -shareOf(m, p));
    } else if (m.type === 'settle') {
      add(m.cur, m.from, m.amt);
      add(m.cur, m.to, -m.amt);
    }
  }
  return g;
}

// Mínimas transferencias para saldar, por moneda (greedy, como Tricount).
function settlements(g) {
  const out = [];
  for (const cur of Object.keys(g)) {
    const eps = 0.005;
    const cred = [], debt = [];
    for (const [p, v] of Object.entries(g[cur])) {
      if (v > eps) cred.push([p, v]);
      else if (v < -eps) debt.push([p, -v]);
    }
    cred.sort((a, b) => b[1] - a[1]);
    debt.sort((a, b) => b[1] - a[1]);
    let i = 0, j = 0;
    while (i < debt.length && j < cred.length) {
      const amt = Math.min(debt[i][1], cred[j][1]);
      out.push({ cur, from: debt[i][0], to: cred[j][0], amt });
      debt[i][1] -= amt; cred[j][1] -= amt;
      if (debt[i][1] <= eps) i++;
      if (cred[j][1] <= eps) j++;
    }
  }
  return out;
}

// Lo que gasté YO de verdad (mi parte), en moneda original.
function mySpend(movs, date) {
  const byCur = {}, byCat = {};
  for (const m of movs) {
    if (m.type !== 'gasto' || !m.parts.includes(ME)) continue;
    if (date && m.date !== date) continue;
    const mine = shareOf(m, ME);
    byCur[m.cur] = (byCur[m.cur] || 0) + mine;
    byCat[m.cat] ??= {};
    byCat[m.cat][m.cur] = (byCat[m.cat][m.cur] || 0) + mine;
  }
  return { byCur, byCat };
}

const toUSD = (byCur, rates) =>
  Object.entries(byCur).reduce((s, [cur, v]) => s + convert(v, cur, 'USD', rates), 0);

// Lee el código que devuelve la skill de Claude (claude/ticket-plata-viaje/SKILL.md).
// Tolera texto alrededor, bloques ```json``` y lo que agrega el "Compartir" de Android.
const TICKET_CATS = ['Comida', 'Transporte', 'Alojamiento', 'Salidas', 'Súper', 'Compras', 'Otros'];
function parseClaudeTicket(text) {
  const s = String(text ?? ''), a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a < 0 || b < a) throw new Error('No encontré el código del ticket. Copiá la respuesta completa de Claude.');
  let d;
  try { d = JSON.parse(s.slice(a, b + 1)); } catch { throw new Error('El código del ticket está incompleto. Copialo de nuevo.'); }
  return normTicket(d);
}

// Link que arma Claude (espacios como "_"):
// #t=DESC~CAT~CUR~TOTAL~FECHA~Producto:precio[:Ana+Beto]~...[~!pago=Ana][~!cuenta=tarjeta][~!entre=Yo+Ana+Beto]
function parseTicketLink(hash) {
  const s = String(hash ?? '').replace(/^#?t=/, '');
  const dec = x => { try { return decodeURIComponent(x); } catch { return x; } };
  const [desc, cat, cur, total, date, ...rest] = s.split('~').map(x => dec(x).replace(/_/g, ' ').trim());
  const d = { desc, cat, cur, total, date, items: [] };
  for (const x of rest) {
    if (x.startsWith('!')) {
      const k = x.indexOf('=');
      if (k > 0) d[x.slice(1, k).trim().toLowerCase()] = x.slice(k + 1).trim();
      continue;
    }
    const [n, p, who] = x.split(':');
    if (n && p !== undefined) d.items.push({ n, p, who });
  }
  return normTicket(d);
}

// Lista de nombres: "Ana+Beto" o ["Ana","Beto"]
const names = v => (Array.isArray(v) ? v : String(v ?? '').split('+')).map(x => String(x).trim()).filter(Boolean);

// Montos: "1290", "12,50", "1.290,50", "12.5" (punto seguido de 3 cifras = separador de miles)
const ticketNum = v => typeof v === 'number' ? v
  : Number(String(v).replace(/[^\d.,-]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));

function normTicket(d) {
  const items = (Array.isArray(d.items) ? d.items : [])
    .map(i => Array.isArray(i) ? { n: i[0], p: ticketNum(i[1]), who: i[2] } : { n: i.n ?? i.nombre, p: ticketNum(i.p ?? i.precio), who: i.who ?? i.quien })
    .filter(i => i.n && Number.isFinite(i.p))
    .map(i => { const it = { n: String(i.n).trim(), p: i.p }, w = names(i.who); if (w.length) it.who = w; return it; });
  const total = ticketNum(d.total ?? items.reduce((x, i) => x + i.p, 0));
  if (!(total > 0)) throw new Error('El ticket no tiene un total válido.');
  return {
    total, items,
    cur: CURS.includes(d.cur) ? d.cur : 'CLP',
    desc: d.desc ? String(d.desc).trim() : '',
    cat: TICKET_CATS.includes(d.cat) ? d.cat : '',
    date: /^\d{4}-\d{2}-\d{2}$/.test(d.date) ? d.date : '',
    payer: String(d.pago ?? d.payer ?? '').trim(),
    acc: String(d.cuenta ?? d.acc ?? '').trim(),
    between: names(d.entre ?? d.between),
  };
}

// "tarjeta", "Tarjeta ARS", "mercado pago", "efectivo USD" → id de cuenta. Sin moneda: la del gasto (tarjeta en CLP no existe → USD).
function accFromText(text, cur) {
  const t = String(text ?? '').toLowerCase();
  const tipo = /tarj|cr[eé]d|d[eé]b|visa|master/.test(t) ? 'tj' : /virt|mercado|mp\b|app|transf|billetera/.test(t) ? 'vi' : 'ef';
  const c = (t.match(/\b(ars|clp|usd)\b/) || [])[1]?.toUpperCase() || cur;
  const id = `${tipo}-${c}`;
  return ACCS.some(a => a.id === id) ? id : `${tipo}-USD`;
}

// Reparto por productos: cada producto entre quienes lo consumieron, ajustado al total real (propina, descuentos, etc.)
function itemShares(items, amt) {
  const sum = items.reduce((s, i) => s + i.p, 0), sh = {};
  for (const i of items) for (const p of i.who) sh[p] = (sh[p] || 0) + i.p / i.who.length;
  const k = sum ? amt / sum : 0;
  for (const p in sh) sh[p] *= k;
  return sh;
}

// Precio de una etiqueta leída por OCR: el número con la letra más alta (el precio grande), ej "$4.990" → 4990.
// Si alguno tiene "$", gana entre esos (así "1kg" o "500g" no le ganan al precio).
function pickPrice(words) {
  let best = null;
  for (const w of words) {
    // Pesos chilenos no tienen centavos: puntos y comas son siempre miles ("$12,990" también es 12990)
    // y si el OCR confunde letras parecidas dentro de un número ("$4.99O", "$l.990") las corrige
    let raw = String(w.text ?? '');
    if (/\d/.test(raw)) raw = raw.replace(/[OoDQ]/g, '0').replace(/[lI|]/g, '1');
    const t = raw.replace(/\D/g, '');
    const n = t ? Number(t) : NaN, $ = raw.includes('$');
    if (n > 0 && (!best || $ > best.$ || ($ === best.$ && w.h > best.h))) best = { n, h: w.h, $ };
  }
  return best ? best.n : NaN;
}

// Texto de los recordatorios (lo usa el service worker al recibir el push). kind: 'morning' | 'night'
function reminderText(S, kind, today) {
  if (!S || !S.movs) return kind === 'morning'
    ? ['Buen día ☀️', 'Abrí la app para ver cuánto tenés hoy.']
    : ['No te olvides de cargar tus gastos 🧾', 'Tomate un minuto antes de dormir.'];
  const cur = S.heroCur || 'USD', d = cur === 'USD' ? 2 : 0;
  const f = n => cur + ' ' + n.toLocaleString('es-AR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const inCur = byCur => convert(toUSD(byCur, S.rates), 'USD', cur, S.rates);
  const movs = S.movs;
  const b = accBalances(movs);
  const total = ACCS.reduce((s, a) => s + convert(b[a.id], a.cur, cur, S.rates), 0);
  const me = inCur(Object.fromEntries(Object.entries(groupBalances(movs)).map(([c, ps]) => [c, ps[ME] || 0])));
  const nHoy = movs.filter(m => m.type === 'gasto' && m.date === today).length;
  const days = S.lastBackup ? Math.round((Date.parse(today) - Date.parse(S.lastBackup)) / 864e5) : null;
  const backup = !movs.length ? '' : days === null ? ' Todavía no hiciste ningún backup.' : days >= 2 ? ` Hace ${days} días que no hacés backup.` : '';
  if (kind === 'morning') {
    const owe = me > 0.5 ? ` Te deben ${f(me)}.` : me < -0.5 ? ` Debés ${f(-me)}.` : '';
    return ['Buen día ☀️', `Arrancás el día con ${f(total)} en total.${owe}`];
  }
  if (!nHoy) return ['No te olvides de cargar tus gastos 🧾', 'Hoy no registraste ningún gasto. Tomate un minuto antes de dormir.' + backup];
  return ['¿Cargaste todo? 🧾', `Hoy registraste ${nHoy} gasto${nHoy > 1 ? 's' : ''} (tu parte: ${f(inCur(mySpend(movs, today).byCur))}). Fijate si falta alguno.` + backup];
}

if (typeof module !== 'undefined')
  module.exports = { CURS, ACCS, ME, accCur, convert, shareOf, accBalances, groupBalances, settlements, mySpend, toUSD, reminderText, parseClaudeTicket, parseTicketLink, accFromText, itemShares, pickPrice };
