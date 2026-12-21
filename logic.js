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

if (typeof module !== 'undefined')
  module.exports = { CURS, ACCS, ME, accCur, convert, shareOf, accBalances, groupBalances, settlements, mySpend, toUSD };
