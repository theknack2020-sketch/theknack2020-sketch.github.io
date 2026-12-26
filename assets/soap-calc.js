// Source: build/src/soap-calc.js. English is inline; /assets/i18n/soap-calc-<lang>.js adds a table on localized pages.
(function () {
'use strict';
const L10N = (typeof window !== 'undefined' && window.TK_I18N && window.TK_I18N.t) ? window.TK_I18N : null;
// t('Oil {n}', { n: 1 }): the English text is the key, so English pages need no table at all.
function t(key, vars) {
  const s = (L10N && L10N.t[key]) || key;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : s;
}
// Decimal mark of the page language, for shown text only (never for input values).
function nf(v) { return L10N ? String(v).replace('.', L10N.dec) : String(v); }
function pct(v) { return t('{n}%', { n: nf(v) }); }
const OILS = [{"id":"olive","name":"Olive Oil","sap":0.135,"fa":{"lauric":0,"myristic":0,"palmitic":14,"stearic":3,"ricinoleic":0,"oleic":69,"linoleic":12,"linolenic":1},"iodine":85,"ins":105},{"id":"olive-pomace","name":"Olive Oil, Pomace","sap":0.134,"fa":{"lauric":0,"myristic":0,"palmitic":14,"stearic":3,"ricinoleic":0,"oleic":69,"linoleic":12,"linolenic":1},"iodine":84,"ins":104},{"id":"coconut-76","name":"Coconut Oil, 76°","sap":0.183,"fa":{"lauric":48,"myristic":19,"palmitic":9,"stearic":3,"ricinoleic":0,"oleic":8,"linoleic":2,"linolenic":0},"iodine":10,"ins":258},{"id":"coconut-92","name":"Coconut Oil, 92°","sap":0.183,"fa":{"lauric":48,"myristic":19,"palmitic":9,"stearic":3,"ricinoleic":0,"oleic":8,"linoleic":2,"linolenic":0},"iodine":10,"ins":258},{"id":"coconut-fractionated","name":"Coconut Oil, Fractionated","sap":0.232,"fa":{"lauric":2,"myristic":1,"palmitic":0,"stearic":0,"ricinoleic":0,"oleic":0,"linoleic":0,"linolenic":0},"iodine":1,"ins":324},{"id":"palm","name":"Palm Oil","sap":0.142,"fa":{"lauric":0,"myristic":1,"palmitic":44,"stearic":5,"ricinoleic":0,"oleic":39,"linoleic":10,"linolenic":0},"iodine":53,"ins":145},{"id":"palm-kernel","name":"Palm Kernel Oil","sap":0.156,"fa":{"lauric":49,"myristic":16,"palmitic":8,"stearic":2,"ricinoleic":0,"oleic":15,"linoleic":3,"linolenic":0},"iodine":20,"ins":227},{"id":"babassu","name":"Babassu Oil","sap":0.175,"fa":{"lauric":50,"myristic":20,"palmitic":11,"stearic":4,"ricinoleic":0,"oleic":10,"linoleic":0,"linolenic":0},"iodine":15,"ins":230},{"id":"castor","name":"Castor Oil","sap":0.128,"fa":{"lauric":0,"myristic":0,"palmitic":1,"stearic":1,"ricinoleic":90,"oleic":4,"linoleic":4,"linolenic":0},"iodine":86,"ins":95},{"id":"shea","name":"Shea Butter","sap":0.128,"fa":{"lauric":0,"myristic":0,"palmitic":5,"stearic":40,"ricinoleic":0,"oleic":48,"linoleic":6,"linolenic":0},"iodine":59,"ins":116},{"id":"cocoa-butter","name":"Cocoa Butter","sap":0.138,"fa":{"lauric":0,"myristic":0,"palmitic":28,"stearic":33,"ricinoleic":0,"oleic":35,"linoleic":3,"linolenic":0},"iodine":37,"ins":157},{"id":"mango-butter","name":"Mango Butter","sap":0.136,"fa":{"lauric":0,"myristic":0,"palmitic":7,"stearic":42,"ricinoleic":0,"oleic":45,"linoleic":3,"linolenic":0},"iodine":45,"ins":146},{"id":"kokum-butter","name":"Kokum Butter","sap":0.135,"fa":{"lauric":0,"myristic":0,"palmitic":4,"stearic":56,"ricinoleic":0,"oleic":36,"linoleic":2,"linolenic":0},"iodine":35,"ins":155},{"id":"tallow-beef","name":"Beef Tallow","sap":0.143,"fa":{"lauric":0,"myristic":3,"palmitic":26,"stearic":22,"ricinoleic":0,"oleic":43,"linoleic":4,"linolenic":1},"iodine":45,"ins":147},{"id":"lard","name":"Lard (Pork)","sap":0.141,"fa":{"lauric":0,"myristic":1,"palmitic":28,"stearic":13,"ricinoleic":0,"oleic":46,"linoleic":6,"linolenic":0},"iodine":57,"ins":139},{"id":"avocado","name":"Avocado Oil","sap":0.133,"fa":{"lauric":0,"myristic":0,"palmitic":20,"stearic":2,"ricinoleic":0,"oleic":58,"linoleic":12,"linolenic":1},"iodine":86,"ins":99},{"id":"sweet-almond","name":"Sweet Almond Oil","sap":0.139,"fa":{"lauric":0,"myristic":0,"palmitic":7,"stearic":2,"ricinoleic":0,"oleic":69,"linoleic":17,"linolenic":0},"iodine":99,"ins":97},{"id":"apricot-kernel","name":"Apricot Kernel Oil","sap":0.135,"fa":{"lauric":0,"myristic":0,"palmitic":6,"stearic":1,"ricinoleic":0,"oleic":66,"linoleic":27,"linolenic":0},"iodine":100,"ins":91},{"id":"sunflower","name":"Sunflower Oil","sap":0.135,"fa":{"lauric":0,"myristic":0,"palmitic":7,"stearic":4,"ricinoleic":0,"oleic":16,"linoleic":70,"linolenic":1},"iodine":133,"ins":63},{"id":"sunflower-high-oleic","name":"Sunflower Oil, High Oleic","sap":0.135,"fa":{"lauric":0,"myristic":0,"palmitic":5,"stearic":4,"ricinoleic":0,"oleic":81,"linoleic":8,"linolenic":0},"iodine":83,"ins":106},{"id":"safflower","name":"Safflower Oil","sap":0.137,"fa":{"lauric":0,"myristic":0,"palmitic":7,"stearic":3,"ricinoleic":0,"oleic":15,"linoleic":75,"linolenic":0},"iodine":145,"ins":47},{"id":"safflower-high-oleic","name":"Safflower Oil, High Oleic","sap":0.135,"fa":{"lauric":0,"myristic":0,"palmitic":5,"stearic":2,"ricinoleic":0,"oleic":77,"linoleic":15,"linolenic":0},"iodine":93,"ins":97},{"id":"canola","name":"Canola Oil","sap":0.125,"fa":{"lauric":0,"myristic":0,"palmitic":4,"stearic":2,"ricinoleic":0,"oleic":61,"linoleic":21,"linolenic":11},"iodine":110,"ins":56},{"id":"grapeseed","name":"Grapeseed Oil","sap":0.129,"fa":{"lauric":0,"myristic":0,"palmitic":8,"stearic":4,"ricinoleic":0,"oleic":20,"linoleic":68,"linolenic":0},"iodine":131,"ins":66},{"id":"hemp","name":"Hemp Seed Oil","sap":0.138,"fa":{"lauric":0,"myristic":0,"palmitic":6,"stearic":2,"ricinoleic":0,"oleic":12,"linoleic":57,"linolenic":21},"iodine":165,"ins":39},{"id":"rice-bran","name":"Rice Bran Oil","sap":0.128,"fa":{"lauric":0,"myristic":1,"palmitic":22,"stearic":3,"ricinoleic":0,"oleic":38,"linoleic":34,"linolenic":1},"iodine":100,"ins":70},{"id":"sesame","name":"Sesame Oil","sap":0.133,"fa":{"lauric":0,"myristic":0,"palmitic":10,"stearic":5,"ricinoleic":0,"oleic":40,"linoleic":43,"linolenic":0},"iodine":110,"ins":81},{"id":"soybean","name":"Soybean Oil","sap":0.136,"fa":{"lauric":0,"myristic":0,"palmitic":11,"stearic":4,"ricinoleic":0,"oleic":24,"linoleic":53,"linolenic":8},"iodine":131,"ins":61},{"id":"corn","name":"Corn Oil","sap":0.137,"fa":{"lauric":0,"myristic":0,"palmitic":11,"stearic":2,"ricinoleic":0,"oleic":28,"linoleic":58,"linolenic":1},"iodine":117,"ins":69},{"id":"peanut","name":"Peanut Oil","sap":0.137,"fa":{"lauric":0,"myristic":0,"palmitic":11,"stearic":3,"ricinoleic":0,"oleic":49,"linoleic":32,"linolenic":0},"iodine":99,"ins":99},{"id":"cottonseed","name":"Cottonseed Oil","sap":0.138,"fa":{"lauric":0,"myristic":1,"palmitic":23,"stearic":3,"ricinoleic":0,"oleic":18,"linoleic":54,"linolenic":0},"iodine":108,"ins":89},{"id":"jojoba","name":"Jojoba Oil","sap":0.066,"fa":null,"iodine":83,"ins":11},{"id":"meadowfoam","name":"Meadowfoam Seed Oil","sap":0.12,"fa":null,"iodine":95,"ins":77},{"id":"neem","name":"Neem Oil","sap":0.138,"fa":{"lauric":0,"myristic":0,"palmitic":18,"stearic":18,"ricinoleic":0,"oleic":45,"linoleic":18,"linolenic":0},"iodine":70,"ins":121},{"id":"hazelnut","name":"Hazelnut Oil","sap":0.136,"fa":{"lauric":0,"myristic":0,"palmitic":5,"stearic":2,"ricinoleic":0,"oleic":78,"linoleic":10,"linolenic":0},"iodine":87,"ins":94},{"id":"macadamia","name":"Macadamia Nut Oil","sap":0.139,"fa":{"lauric":0,"myristic":1,"palmitic":9,"stearic":3,"ricinoleic":0,"oleic":59,"linoleic":2,"linolenic":0},"iodine":76,"ins":119},{"id":"argan","name":"Argan Oil","sap":0.136,"fa":{"lauric":0,"myristic":0,"palmitic":13,"stearic":6,"ricinoleic":0,"oleic":46,"linoleic":34,"linolenic":0},"iodine":95,"ins":95},{"id":"walnut","name":"Walnut Oil","sap":0.135,"fa":{"lauric":0,"myristic":0,"palmitic":7,"stearic":2,"ricinoleic":0,"oleic":18,"linoleic":60,"linolenic":12},"iodine":145,"ins":45},{"id":"pumpkin-seed","name":"Pumpkin Seed Oil","sap":0.139,"fa":{"lauric":0,"myristic":0,"palmitic":12,"stearic":6,"ricinoleic":0,"oleic":34,"linoleic":45,"linolenic":0},"iodine":128,"ins":67},{"id":"kukui","name":"Kukui Nut Oil","sap":0.135,"fa":{"lauric":0,"myristic":0,"palmitic":6,"stearic":2,"ricinoleic":0,"oleic":20,"linoleic":42,"linolenic":29},"iodine":168,"ins":24},{"id":"flaxseed","name":"Flaxseed (Linseed) Oil","sap":0.135,"fa":{"lauric":0,"myristic":0,"palmitic":6,"stearic":3,"ricinoleic":0,"oleic":27,"linoleic":13,"linolenic":50},"iodine":180,"ins":9},{"id":"tamanu","name":"Tamanu Oil","sap":0.143,"fa":{"lauric":0,"myristic":0,"palmitic":14,"stearic":13,"ricinoleic":0,"oleic":41,"linoleic":30,"linolenic":0},"iodine":84,"ins":82},{"id":"evening-primrose","name":"Evening Primrose Oil","sap":0.135,"fa":{"lauric":0,"myristic":0,"palmitic":6,"stearic":2,"ricinoleic":0,"oleic":8,"linoleic":72,"linolenic":10},"iodine":160,"ins":30},{"id":"borage","name":"Borage Oil","sap":0.136,"fa":{"lauric":0,"myristic":0,"palmitic":10,"stearic":4,"ricinoleic":0,"oleic":17,"linoleic":38,"linolenic":0},"iodine":135,"ins":55},{"id":"rosehip","name":"Rosehip Oil","sap":0.133,"fa":{"lauric":0,"myristic":0,"palmitic":4,"stearic":2,"ricinoleic":0,"oleic":14,"linoleic":46,"linolenic":33},"iodine":188,"ins":10},{"id":"camelina","name":"Camelina Oil","sap":0.13,"fa":{"lauric":0,"myristic":0,"palmitic":6,"stearic":3,"ricinoleic":0,"oleic":17,"linoleic":16,"linolenic":35},"iodine":150,"ins":25},{"id":"emu","name":"Emu Oil","sap":0.136,"fa":{"lauric":0,"myristic":1,"palmitic":21,"stearic":9,"ricinoleic":0,"oleic":47,"linoleic":9,"linolenic":1},"iodine":60,"ins":128},{"id":"lanolin","name":"Lanolin","sap":0.076,"fa":null,"iodine":27,"ins":83},{"id":"beeswax","name":"Beeswax","sap":0.067,"fa":null,"iodine":10,"ins":84},{"id":"laurel-berry","name":"Laurel Berry Oil","sap":0.141,"fa":{"lauric":25,"myristic":0,"palmitic":15,"stearic":0,"ricinoleic":0,"oleic":31,"linoleic":11,"linolenic":0},"iodine":75,"ins":102}];
// Soap math. This file is also embedded verbatim (minus `export`) into assets/soap-calc.js.
const G_PER_OZ = 28.349523125;
const G_PER_LB = 453.59237;
const KOH_PER_NAOH = 1.40272;
const UNIT_G = { g: 1, oz: G_PER_OZ, lb: G_PER_LB };
const UNIT_DECIMALS = { g: 1, oz: 2, lb: 3 };
const FATTY_KEYS = ['lauric', 'myristic', 'palmitic', 'stearic', 'ricinoleic', 'oleic', 'linoleic', 'linolenic'];
const PROPERTIES = [
  { key: 'hardness', label: 'Hardness', parts: ['lauric', 'myristic', 'palmitic', 'stearic'], lo: 29, hi: 54 },
  { key: 'cleansing', label: 'Cleansing', parts: ['lauric', 'myristic'], lo: 12, hi: 22 },
  { key: 'conditioning', label: 'Conditioning', parts: ['oleic', 'linoleic', 'linolenic', 'ricinoleic'], lo: 44, hi: 69 },
  { key: 'bubbly', label: 'Bubbly', parts: ['lauric', 'myristic', 'ricinoleic'], lo: 14, hi: 46 },
  { key: 'creamy', label: 'Creamy', parts: ['palmitic', 'stearic', 'ricinoleic'], lo: 16, hi: 48 },
  { key: 'iodine', label: 'Iodine', lo: 41, hi: 70 },
  { key: 'ins', label: 'INS', lo: 136, hi: 165 },
];

function toGrams(value, unit) { return value * UNIT_G[unit]; }
function fromGrams(grams, unit) { return grams / UNIT_G[unit]; }

// Round DOWN. The tiny epsilon only absorbs binary floating point noise (63.7 stored as 63.69999999999999).
function floorTo(value, decimals) {
  const f = Math.pow(10, decimals);
  return Math.floor(value * f + 1e-9) / f;
}
// Lye: always floored in the unit shown, converted from the unrounded gram value.
function formatLye(grams, unit) {
  const d = UNIT_DECIMALS[unit];
  return floorTo(fromGrams(grams, unit), d).toFixed(d);
}
function formatWeight(grams, unit) {
  return fromGrams(grams, unit).toFixed(UNIT_DECIMALS[unit]);
}

function isNum(v) { return typeof v === 'number' && Number.isFinite(v); }

// input: { oils:[{id, grams}], lye:'NaOH'|'KOH', purity:90|100, superfat, waterMode:'percent'|'ratio'|'concentration', waterValue, fragrance }
function calculate(input, oilList) {
  const byId = new Map(oilList.map((o) => [o.id, o]));
  const errors = [];
  const warnings = [];
  const { lye = 'NaOH', purity = 90, superfat, waterMode = 'percent', waterValue, fragrance = 0 } = input;
  const rows = [];
  for (const r of input.oils) {
    const oil = byId.get(r.id);
    if (!oil) errors.push('Unknown oil: ' + r.id);
    else if (!isNum(r.grams) || r.grams < 0) errors.push(t('Enter a valid amount (0 or more) for {oil}.', { oil: oil.name }));
    else if (r.grams > 0) rows.push({ oil, grams: r.grams });
  }
  const total = rows.reduce((s, r) => s + r.grams, 0);
  if (!(total > 0)) errors.push(t('Add at least one oil with an amount above zero.'));
  if (lye !== 'NaOH' && lye !== 'KOH') errors.push('Choose NaOH or KOH.');
  if (lye === 'KOH' && purity !== 90 && purity !== 100) errors.push('KOH purity must be 90% or 100%.');
  if (!isNum(superfat) || superfat < 0 || superfat > 20) errors.push(t('Superfat must be a number from 0 to 20%.'));
  if (!isNum(waterValue) || waterValue <= 0) errors.push(t('Enter a water value above zero.'));
  if (waterMode === 'concentration' && isNum(waterValue) && (waterValue < 10 || waterValue > 50)) errors.push(t('Lye concentration must be from 10% to 50%.'));
  if (!isNum(fragrance) || fragrance < 0 || fragrance > 15) errors.push(t('Fragrance must be a number from 0 to 15%.'));
  if (errors.length) return { ok: false, errors, warnings };

  const factor = lye === 'KOH' ? KOH_PER_NAOH : 1;
  const perOil = rows.map((r) => ({
    id: r.oil.id, name: r.oil.name, grams: r.grams, share: r.grams / total,
    lyeFullGrams: r.grams * r.oil.sap * factor,
  }));
  const lyePure = perOil.reduce((s, r) => s + r.lyeFullGrams, 0) * (1 - superfat / 100);
  const lyeWeigh = lye === 'KOH' ? lyePure / (purity / 100) : lyePure;
  let water;
  if (waterMode === 'ratio') water = lyeWeigh * waterValue;
  else if (waterMode === 'concentration') water = lyeWeigh * (100 / waterValue - 1);
  else water = total * waterValue / 100;

  const ratio = water / lyeWeigh;
  if (ratio < 1 - 1e-9) {
    return { ok: false, warnings, errors: [t('Too little water: you need at least as much water as lye (by weight) to dissolve it safely. Increase the water setting.')] };
  }
  if (ratio < 1.5) warnings.push(t('Very strong lye solution (less than 1.5 parts water to 1 part lye). For experienced soapers only.'));
  if (superfat === 0) warnings.push(t('0% superfat leaves no safety margin for weighing errors or SAP variation.'));
  if (lye === 'KOH') warnings.push(t('Check the purity printed on your KOH. If it is higher than the {p}% selected here, this amount would be too much lye.', { p: purity }));
  if (fragrance > 6) warnings.push(t('That is a high fragrance load. Check the supplier maximum for this exact scent.'));

  const fragranceGrams = total * fragrance / 100;
  const noProfile = rows.filter((r) => !r.oil.fa);
  const profileShare = 1 - noProfile.reduce((s, r) => s + r.grams, 0) / total;
  const hasProfile = noProfile.length < rows.length;
  const weighted = (get) => rows.reduce((s, r) => s + get(r.oil) * r.grams, 0) / total;
  const fatty = hasProfile ? Object.fromEntries(FATTY_KEYS.map((k) => [k, weighted((o) => (o.fa ? o.fa[k] : 0))])) : null;
  const props = {};
  for (const p of PROPERTIES) {
    if (p.parts) props[p.key] = fatty ? p.parts.reduce((s, k) => s + fatty[k], 0) : null;
    else props[p.key] = weighted((o) => o[p.key]);
  }
  return {
    ok: true, errors, warnings, oilGrams: total, perOil, lyePure, lyeWeigh, water, ratio,
    fragrance: fragranceGrams, totalBatch: total + lyeWeigh + water + fragranceGrams,
    fatty, props, profileShare,
  };
}

// Browser UI. Uses OILS and the calc functions embedded above. No network, no storage.
function initUI() {
  const presetEl = document.getElementById('soap-preset');
  const app = document.getElementById('soap-app');
  if (!presetEl || !app) return;
  const preset = JSON.parse(presetEl.textContent);
  const $ = (id) => document.getElementById(id);
  if (L10N) OILS.forEach((o) => { o.name = L10N.oils[o.id] || o.name; });
  const MAX_ROWS = 12;
  const WATER_DEFAULT = { percent: 38, ratio: 2, concentration: 33 };
  const WATER_LABEL = { percent: t('Water as % of oils'), ratio: t('Parts water to 1 part lye'), concentration: t('Lye concentration %') };
  const byId = new Map(OILS.map((o) => [o.id, o]));
  const state = {
    mode: 'percent', unit: preset.unit || 'g', total: preset.total,
    rows: preset.rows.map((r) => ({ id: r.oil, v: r.pct })),
    lye: preset.lye, purity: preset.purity, superfat: preset.superfat,
    waterMode: preset.waterMode, waterValue: preset.waterValue, frag: preset.frag,
  };
  const num = (s) => (String(s).trim() === '' ? NaN : Number(s));
  const shown = (v, d) => (Number.isFinite(v) ? String(Number(v.toFixed(d))) : '');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sumRows = () => state.rows.reduce((s, r) => s + r.v, 0);
  const rowGrams = (r) => (state.mode === 'percent' ? state.total * r.v / 100 : r.v);

  function renderTotal() {
    const total = state.mode === 'percent' ? state.total : sumRows();
    $('f-total').value = shown(fromGrams(total, state.unit), UNIT_DECIMALS[state.unit]);
    $('f-total').readOnly = state.mode === 'weight';
    $('f-total-label').textContent = t(state.mode === 'weight' ? 'Total oil weight ({unit}), summed from rows' : 'Total oil weight ({unit})', { unit: state.unit });
  }

  function renderRows() {
    const box = $('oil-rows');
    box.textContent = '';
    state.rows.forEach((row, i) => {
      const n = i + 1;
      const div = document.createElement('div');
      div.className = 'oil-row';
      const amountLabel = state.mode === 'percent' ? t('Percent') : t('Weight ({unit})', { unit: state.unit });
      div.innerHTML =
        '<label for="oil-' + i + '">' + t('Oil {n}', { n: n }) + '<select id="oil-' + i + '">' +
        OILS.map((o) => '<option value="' + o.id + '"' + (o.id === row.id ? ' selected' : '') + '>' + esc(o.name) + '</option>').join('') +
        '</select></label>' +
        '<label for="amt-' + i + '">' + amountLabel + '<input id="amt-' + i + '" type="number" min="0" step="any" inputmode="decimal"></label>' +
        '<button type="button" class="calc-btn" aria-label="' + esc(t('Remove oil {n}', { n: n })) + '">' + t('Remove') + '</button>';
      box.appendChild(div);
      const input = div.querySelector('input');
      input.value = state.mode === 'percent' ? shown(row.v, 2) : shown(fromGrams(row.v, state.unit), UNIT_DECIMALS[state.unit]);
      input.addEventListener('input', () => {
        const x = num(input.value);
        row.v = state.mode === 'percent' ? x : toGrams(x, state.unit);
        if (state.mode === 'weight') renderTotal();
        update();
      });
      div.querySelector('select').addEventListener('change', (e) => { row.id = e.target.value; update(); });
      const del = div.querySelector('button');
      del.disabled = state.rows.length === 1;
      del.addEventListener('click', () => { state.rows.splice(i, 1); renderRows(); renderTotal(); update(); });
    });
    $('add-oil').disabled = state.rows.length >= MAX_ROWS;
  }

  function table(caption, head, rows) {
    return '<div class="scroll"><table class="grid"><caption>' + caption + '</caption><thead><tr>' +
      head.map((h) => '<th scope="col">' + h + '</th>').join('') + '</tr></thead><tbody>' +
      rows.map((r) => '<tr><th scope="row">' + r[0] + '</th>' + r.slice(1).map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') +
      '</tbody></table></div>';
  }

  function update() {
    const u = state.unit;
    const input = {
      oils: state.rows.map((r) => ({ id: r.id, grams: rowGrams(r) })),
      lye: state.lye, purity: state.purity, superfat: state.superfat,
      waterMode: state.waterMode, waterValue: state.waterValue, fragrance: state.frag,
    };
    let res;
    const pctSum = sumRows();
    if (state.mode === 'percent' && !(Math.abs(pctSum - 100) <= 0.05)) {
      res = { ok: false, warnings: [], errors: [Number.isFinite(pctSum) ? t('Oil percentages add up to {n}%. Make them total 100%.', { n: nf(shown(pctSum, 2)) }) : t('Fill in every oil percentage.')] };
    } else if (state.rows.some((r) => !(r.v >= 0))) {
      res = { ok: false, warnings: [], errors: [t('Enter a valid amount (0 or more) for every oil.')] };
    } else {
      res = calculate(input, OILS);
    }
    const msgs = $('soap-messages');
    msgs.innerHTML = res.errors.map((e) => '<p class="msg error">' + esc(e) + '</p>').join('') +
      res.warnings.map((w) => '<p class="msg">' + esc(w) + '</p>').join('');
    if (!res.ok) {
      $('soap-results').innerHTML = '<p>' + t('No lye amount is shown until the inputs above are fixed.') + '</p>';
      $('recipe-card').innerHTML = '<h3>' + t('Soap recipe') + '</h3><p>' + t('No recipe: fix the calculator inputs first.') + '</p>';
      return;
    }
    const w = (g) => nf(formatWeight(g, u)) + ' ' + u;
    const lyeName = state.lye === 'NaOH' ? t('NaOH (sodium hydroxide)') : t('KOH (potassium hydroxide, {p}% pure)', { p: state.purity });
    const lye = nf(formatLye(res.lyeWeigh, u)) + ' ' + u;
    const summary = [[t('Lye to weigh: {lye}', { lye: lyeName }), '<strong id="out-lye">' + lye + '</strong>']];
    if (state.lye === 'KOH') summary.push([t('Pure KOH equivalent'), nf(formatLye(res.lyePure, u)) + ' ' + u]);
    summary.push([t('Distilled water'), '<span id="out-water">' + w(res.water) + '</span>'],
      [t('Fragrance or essential oil'), w(res.fragrance)], [t('Total oils'), w(res.oilGrams)],
      [t('Total batch weight'), w(res.totalBatch)]);
    const oilRows = res.perOil.map((o) => [esc(o.name), w(o.grams), pct(shown(o.share * 100, 1))]);
    const oilTable = table(t('Oils to weigh'), [t('Oil'), t('Weight'), t('Share')], oilRows);
    const props = PROPERTIES.map((p) => {
      const v = res.props[p.key];
      const max = p.key === 'ins' ? 350 : p.key === 'iodine' ? 200 : 100;
      const pc = v === null ? 0 : Math.max(0, Math.min(100, v / max * 100));
      return '<li><span>' + t(p.label) + '</span><b>' + (v === null ? '—' : Math.round(v)) + '</b><span class="meter" aria-hidden="true"><span style="inline-size:' + pc + '%"></span></span><small>' + t('guide {lo}–{hi}', { lo: p.lo, hi: p.hi }) + '</small></li>';
    }).join('');
    const note = res.profileShare < 0.999 ? '<p class="msg">' + t('Some oils here (such as waxes) have no comparable fatty acid profile, so fatty-acid scores are understated or blank.') + '</p>' : '';
    const fatty = res.fatty ? table(t('Fatty acid breakdown'), [t('Fatty acid'), t('Share of oils')], FATTY_KEYS.map((k) => [t(k[0].toUpperCase() + k.slice(1)), pct(Math.round(res.fatty[k]))])) : '';
    $('soap-results').innerHTML = table(t('Batch results'), [t('Item'), t('Amount')], summary) + oilTable +
      '<h3>' + t('Bar properties (general guidelines)') + '</h3><ul class="props">' + props + '</ul>' + note + fatty;
    const water = state.waterMode === 'percent' ? t('{n}% of oils', { n: nf(state.waterValue) }) : state.waterMode === 'ratio' ? t('{n}:1 water to lye', { n: nf(state.waterValue) }) : t('{n}% lye concentration', { n: nf(state.waterValue) });
    $('recipe-card').innerHTML = '<h3>' + t('Soap recipe card') + '</h3>' + oilTable +
      table(t('Lye solution and additions'), [t('Item'), t('Amount')], summary) +
      '<p>' + t('Superfat {sf}%. Water setting: {water}. Fragrance {fr}% of oils.', { sf: nf(state.superfat), water: water, fr: nf(state.frag) }) + '</p>' +
      res.warnings.map((x) => '<p>' + t('Caution: {text}', { text: esc(x) }) + '</p>').join('') +
      '<p><strong>' + t('Lye safety:') + '</strong> ' + t('wear goggles and gloves, add lye to water (never water to lye), ventilate, keep children and pets away. Verify with a second calculator and your supplier SAP values.') + '</p>' +
      '<p>' + t('Date made: ________ Cut: ________ Ready: ________') + '</p><p>' + t('Notes: ____________________________') + '</p>' +
      '<p>' + (L10N ? L10N.path : 'theknackapps.com/tools/soap-calculator/') + '</p>';
  }

  const radios = (name) => Array.prototype.slice.call(document.querySelectorAll('input[name="' + name + '"]'));
  function bindRadios(name, value, fn) {
    radios(name).forEach((r) => {
      r.checked = r.value === String(value);
      r.addEventListener('change', () => { if (r.checked) { fn(r.value); update(); } });
    });
  }
  bindRadios('mode', state.mode, (v) => {
    if (v === state.mode) return;
    if (v === 'weight') state.rows.forEach((r) => { r.v = state.total * r.v / 100; });
    else {
      const total = sumRows();
      state.rows.forEach((r) => { r.v = total > 0 ? r.v / total * 100 : 0; });
      state.total = total;
    }
    state.mode = v; renderRows(); renderTotal();
  });
  bindRadios('lye', state.lye, (v) => { state.lye = v; $('purity-set').hidden = v !== 'KOH'; });
  bindRadios('purity', state.purity, (v) => { state.purity = Number(v); });
  $('purity-set').hidden = state.lye !== 'KOH';
  $('f-unit').value = state.unit;
  $('f-unit').addEventListener('change', (e) => { state.unit = e.target.value; renderRows(); renderTotal(); update(); });
  $('f-total').addEventListener('input', (e) => {
    if (state.mode !== 'percent') return;
    state.total = toGrams(num(e.target.value), state.unit); update();
  });
  $('add-oil').addEventListener('click', () => {
    if (state.rows.length >= MAX_ROWS) return;
    const used = new Set(state.rows.map((r) => r.id));
    state.rows.push({ id: (OILS.find((o) => !used.has(o.id)) || byId.get('olive')).id, v: 0 });
    renderRows(); update();
  });
  const sfRange = $('f-sf-range');
  const sf = $('f-sf');
  sf.value = sfRange.value = state.superfat;
  sf.addEventListener('input', () => { state.superfat = num(sf.value); if (Number.isFinite(state.superfat)) sfRange.value = state.superfat; update(); });
  sfRange.addEventListener('input', () => { state.superfat = Number(sfRange.value); sf.value = sfRange.value; update(); });
  function waterLabel() { $('f-water-label').textContent = WATER_LABEL[state.waterMode]; }
  $('f-water-mode').value = state.waterMode;
  $('f-water').value = state.waterValue;
  $('f-water-mode').addEventListener('change', (e) => {
    state.waterMode = e.target.value;
    state.waterValue = WATER_DEFAULT[state.waterMode];
    $('f-water').value = state.waterValue; waterLabel(); update();
  });
  $('f-water').addEventListener('input', (e) => { state.waterValue = num(e.target.value); update(); });
  $('f-frag').value = state.frag;
  $('f-frag').addEventListener('input', (e) => { state.frag = num(e.target.value); update(); });
  $('soap-form').addEventListener('submit', (e) => e.preventDefault());
  $('print-recipe').addEventListener('click', () => window.print());

  waterLabel(); renderRows(); renderTotal(); update();
  app.hidden = false;
  $('recipe').hidden = false;
}

globalThis.SoapCalc = { OILS, calculate, floorTo, formatLye, formatWeight, toGrams, fromGrams };
if (typeof document !== 'undefined') initUI();
})();
