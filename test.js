// node test.js
const assert = require('assert');
const L = require('./logic.js');
const rates = { USD: 1, ARS: 1200, CLP: 1000 };

const movs = [
  { type: 'in', acc: 'ef-USD', amt: 500 },
  { type: 'fx', acc: 'ef-USD', amt: 100, toAcc: 'ef-CLP', toAmt: 95000 },
  // Pagué yo 40.000 CLP de una cena entre 4
  { type: 'gasto', amt: 40000, cur: 'CLP', payer: 'Yo', acc: 'ef-CLP', accAmt: 40000, parts: ['Yo', 'Ana', 'Beto', 'Caro'], cat: 'Comida', date: '2026-12-28' },
  // Ana pagó 20.000 CLP de un taxi entre Yo y Ana
  { type: 'gasto', amt: 20000, cur: 'CLP', payer: 'Ana', parts: ['Yo', 'Ana'], cat: 'Transporte', date: '2026-12-29' },
  // Pagué con tarjeta ARS algo en CLP: 10.000 CLP = 12.000 ARS
  { type: 'gasto', amt: 10000, cur: 'CLP', payer: 'Yo', acc: 'tj-ARS', accAmt: L.convert(10000, 'CLP', 'ARS', rates), parts: ['Yo'], cat: 'Compras', date: '2026-12-29' },
  // Beto me devuelve 10.000 CLP a mi virtual
  { type: 'settle', from: 'Beto', to: 'Yo', amt: 10000, cur: 'CLP', acc: 'vi-CLP', accAmt: 10000 },
  { type: 'adj', acc: 'ef-USD', amt: -1 },
];

const b = L.accBalances(movs);
assert.strictEqual(b['ef-USD'], 399);
assert.strictEqual(b['ef-CLP'], 55000);
assert.strictEqual(b['tj-ARS'], -12000);
assert.strictEqual(b['vi-CLP'], 10000);

const g = L.groupBalances(movs).CLP;
// Yo: +40000 pagué, -10000 mi parte cena, -10000 mi parte taxi, -10000 Beto me devolvió => 10000
assert.strictEqual(g.Yo, 10000);
assert.strictEqual(g.Ana, 20000 - 10000 - 10000);
assert.strictEqual(g.Beto, 0);
assert.strictEqual(g.Caro, -10000);
const sum = Object.values(g).reduce((a, c) => a + c, 0);
assert.ok(Math.abs(sum) < 1e-9, 'el grupo siempre suma 0');

const s = L.settlements(L.groupBalances(movs));
assert.deepStrictEqual(s, [{ cur: 'CLP', from: 'Caro', to: 'Yo', amt: 10000 }]);

const sp = L.mySpend(movs);
assert.strictEqual(sp.byCur.CLP, 10000 + 10000 + 10000);
assert.strictEqual(L.mySpend(movs, '2026-12-28').byCur.CLP, 10000);
assert.strictEqual(L.toUSD(sp.byCur, rates), 30);

// División a medida: pagué 30.000 de súper, Ana debe 20.000, yo 10.000
const custom = [{ type: 'gasto', amt: 30000, cur: 'CLP', payer: 'Yo', acc: 'ef-CLP', accAmt: 30000, parts: ['Yo', 'Ana'], shares: { Yo: 10000, Ana: 20000 }, cat: 'Súper', date: '2026-12-30' }];
assert.deepStrictEqual(L.groupBalances(custom).CLP, { Yo: 20000, Ana: -20000 });
assert.strictEqual(L.mySpend(custom).byCur.CLP, 10000);
assert.strictEqual(L.accBalances(custom)['ef-CLP'], -30000);

// Gasto personal no aparece en el balance de amigos
assert.deepStrictEqual(L.groupBalances([movs.find(m => m.cat === 'Compras')]), {});

// Recordatorios
const st = { rates, movs, lastBackup: '2026-12-26' };
assert.match(L.reminderText(st, 'night', '2026-12-28')[1], /registraste 1 gasto .*Hace 2 días que no hacés backup/);
assert.match(L.reminderText(st, 'night', '2027-01-05')[0], /No te olvides/);
assert.match(L.reminderText(st, 'morning', '2026-12-28')[1], /USD .* en total\. Te deben USD 10,00/);
assert.strictEqual(L.reminderText(null, 'night', '2026-12-28').length, 2);

// Ticket
// Respuesta típica de Claude, tal como llega al copiar o compartir
const claude = `Líder Viña del Mar · 5 productos · total CLP 13.750
\`\`\`json
{"plata":1,"desc":"Líder Viña","cat":"Súper","cur":"CLP","total":13750,"date":"2026-12-28",
 "items":[{"n":"Leche Colun 1L","p":1290},{"n":"Pan marraqueta","p":990},{"n":"Cerveza Escudo 6pk","p":9980},
 {"n":"Descuento cerveza","p":-1000},{"n":"Papas Lays 250g","p":"2.490"}]}
\`\`\``;
const r = L.parseClaudeTicket(claude);
assert.strictEqual(r.total, 13750);
assert.strictEqual(r.items.length, 5);
assert.deepStrictEqual(r.items[3], { n: 'Descuento cerveza', p: -1000 });
assert.deepStrictEqual(r.items[4], { n: 'Papas Lays 250g', p: 2490 });
assert.deepStrictEqual([r.cur, r.cat, r.date, r.desc], ['CLP', 'Súper', '2026-12-28', 'Líder Viña']);
assert.throws(() => L.parseClaudeTicket('hola'), /No encontré/);
assert.throws(() => L.parseClaudeTicket('{"total": 1'), /No encontré|incompleto/);
assert.strictEqual(L.parseClaudeTicket('{"total":"12.500","cat":"Inventada"}').cat, '');

// Link de Claude (con lo que el navegador le hace a los acentos)
const link = L.parseTicketLink('#t=Lider_Vi%C3%B1a~S%C3%BAper~CLP~13750~2026-12-28~Leche_Colun_1L:1290~Pan_marraqueta:990~Descuento_cerveza:-1000~Papas_Lays_250g:2490~Cerveza_Escudo_6pk:9980');
assert.deepStrictEqual([link.desc, link.cat, link.cur, link.total, link.date], ['Lider Viña', 'Súper', 'CLP', 13750, '2026-12-28']);
assert.deepStrictEqual(link.items[2], { n: 'Descuento cerveza', p: -1000 });
assert.strictEqual(link.items.length, 5);
assert.strictEqual(L.parseTicketLink('#t=Copec~Transporte~CLP~25.000~~').date, '');
assert.throws(() => L.parseTicketLink('#t=algo'), /total/);

// Decimales con coma y reparto indicado por el usuario
const ag = L.parseTicketLink('#t=Bar_La_Piojera~Salidas~CLP~45500,50~~Terremoto:12000,50:Yo+Beto+Juan~Papas:6000~Pisco_sour:27500:Yo+Beto+Juan~!pago=Ana~!entre=Yo+Ana+Beto+Juan+Caro+Sofi~!cuenta=tarjeta');
assert.strictEqual(ag.total, 45500.5);
assert.deepStrictEqual(ag.items[0], { n: 'Terremoto', p: 12000.5, who: ['Yo', 'Beto', 'Juan'] });
assert.deepStrictEqual(ag.items[1], { n: 'Papas', p: 6000 });
assert.deepStrictEqual([ag.payer, ag.acc, ag.between.length], ['Ana', 'tarjeta', 6]);
assert.strictEqual(L.parseTicketLink('#t=X~Otros~ARS~1.234,56~~').total, 1234.56);
assert.strictEqual(L.parseTicketLink('#t=X~Otros~USD~12.5~~').total, 12.5);
assert.strictEqual(L.accFromText('tarjeta', 'CLP'), 'tj-USD');
assert.strictEqual(L.accFromText('Tarjeta ARS', 'CLP'), 'tj-ARS');
assert.strictEqual(L.accFromText('mercado pago', 'ARS'), 'vi-ARS');
assert.strictEqual(L.accFromText('', 'CLP'), 'ef-CLP');

// Reparto por productos, ajustado al total (propina 10%)
const sh = L.itemShares([{ n: 'Pizza', p: 10000, who: ['Yo', 'Ana'] }, { n: 'Vino', p: 10000, who: ['Ana'] }], 22000);
assert.deepStrictEqual(sh, { Yo: 5500, Ana: 16500 });

// Precio de etiqueta: gana el número más grande en la foto
assert.strictEqual(L.pickPrice([{ text: 'Oferta', h: 30 }, { text: '$4.990', h: 80 }, { text: '1kg', h: 20 }]), 4990);
assert.strictEqual(L.pickPrice([{ text: '$12.990.-', h: 50 }, { text: '$15.990', h: 20 }]), 12990);
assert.strictEqual(L.pickPrice([{ text: '1kg', h: 40 }, { text: '$4.990', h: 25 }]), 4990);
assert.strictEqual(L.pickPrice([{ text: '$12,990', h: 25 }]), 12990);
assert.strictEqual(L.pickPrice([{ text: '$l2.99O', h: 25 }]), 12990);
assert.ok(Number.isNaN(L.pickPrice([{ text: 'Precio', h: 40 }])));

console.log('OK');
