/* TheKnack: progressive enhancement only. Without this file every page reads in full: the home page lists all
   32 apps by category and the screenshot strips scroll. Nothing here makes a network request; the only thing stored is an explicit language choice. */
(function () {
  "use strict";
  var d = document;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  function motion() { return still.matches ? "auto" : "smooth"; }
  function all(sel, root) { return Array.prototype.slice.call((root || d).querySelectorAll(sel)); }
  function make(tag, attrs, text) {
    var el = d.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    if (text) el.textContent = text;
    return el;
  }

  /* English is inline; localized pages load /assets/i18n/site-<lang>.js first. */
  var L = window.TK_I18N && window.TK_I18N.idle ? window.TK_I18N : null, cjk = !!L && (L.lang === "ja" || L.lang === "zh");
  function say(key, en, v) {
    return (L ? L[key] : en).replace(/\{(\w)\}/g, function (m, k) { return v[k]; });
  }

  /* Remember an explicit language choice (including English) so automatic detection never overrides it. */
  d.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("details.lang a[hreflang]") : null;
    if (!a) return;
    var lang = (a.getAttribute("hreflang") || "").toLowerCase().split("-")[0];
    if (["en", "es", "de", "fr", "ja", "pt", "tr", "zh", "ar", "ru", "ko", "it", "id", "nl", "pl"].indexOf(lang) < 0) return;
    try { localStorage.setItem("theknack_lang", lang); } catch (err) {}
  }, true);

  /* ------------------------------------------------------------ language menu */
  all("details.lang").forEach(function (m) {
    var top = m.querySelector("summary");
    d.addEventListener("click", function (e) { if (m.open && !m.contains(e.target)) m.open = false; });
    m.addEventListener("focusout", function (e) { if (m.open && e.relatedTarget && !m.contains(e.relatedTarget)) m.open = false; });
    m.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && m.open) { m.open = false; top.focus(); return; }
      var step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault(); m.open = true;
      var a = all("a", m), i = a.indexOf(d.activeElement);
      a[i < 0 ? (step > 0 ? 0 : a.length - 1) : (i + step + a.length) % a.length].focus();
    });
  });

  /* ------------------------------------------------------------ the finder (home page) */
  var ask = d.getElementById("ask");
  if (ask) (function () {
    var input = d.getElementById("q"), clear = d.getElementById("clear"), status = d.getElementById("status");
    var panel = d.getElementById("results"), list = panel.querySelector(".apps"), none = panel.querySelector(".none");
    var pills = all(".pills button", ask), rest = all("[data-browse]"), group = "all";

    /* Words that say nothing about what somebody is looking for. */
    var FILLER = {};
    ("a an the to do i my me for of and or in on with need want app apps is how what you your we it are am be can " +
     "this that some any more most every each at by as from about into up out if no yes please help thing things " +
     "something get have has had will would should could lot much many very really just like track tracking")
      .split(" ").forEach(function (w) { FILLER[w] = 1; });

    /* Case and accents folded, with a map back to the original characters so marks land on the shown text. */
    function fold(s) {
      var out = "", map = [];
      for (var i = 0; i < s.length; i++) {
        var c = s[i] === "\u0131" || s[i] === "\u0130" ? "i" : s[i].normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        for (var k = 0; k < c.length; k++) { out += c[k]; map.push(i); }
      }
      return { s: out, map: map };
    }
    /* Japanese has no spaces: a query matches anywhere in the text, so every position starts a "word". */
    function words(text) {
      var f = fold(text), out = [], re = /[\p{L}\p{N}]+/gu, m;
      if (cjk) {
        for (var i = 0; i < f.s.length; i++) out.push({ w: f.s.slice(i), at: i });
        return { f: f, words: out };
      }
      while ((m = re.exec(f.s))) {
        out.push({ w: m[0], at: m.index });
        /* "WrenchLog" is also "Wrench" and "Log". */
        for (var k = 1; k < m[0].length; k++) {
          var o = text[f.map[m.index + k]], p = text[f.map[m.index + k - 1]];
          if (/\p{Lu}/u.test(o) && /\p{Ll}/u.test(p)) out.push({ w: m[0].slice(k), at: m.index + k });
        }
      }
      return { f: f, words: out };
    }
    /* "spending" and "spend", "running" and "run", "photos" and "photo". */
    function stems(x) {
      var out = [x], b;
      if (x.length > 5 && x.slice(-3) === "ing") {
        b = x.slice(0, -3); out.push(b, b + "e");
        if (b[b.length - 1] === b[b.length - 2]) out.push(b.slice(0, -1));
      }
      if (x.length > 4 && x.slice(-3) === "ies") out.push(x.slice(0, -3) + "y");
      else if (x.length > 3 && x.slice(-2) === "es") out.push(x.slice(0, -2), x.slice(0, -1));
      else if (x.length > 3 && x.slice(-1) === "s" && x.slice(-2) !== "ss") out.push(x.slice(0, -1));
      return out;
    }
    /* How many characters of word w the question word q matches (0: none). The start of a word counts from 3 letters. */
    function hit(q, w) {
      if (q === w) return w.length;
      if (cjk) return w.lastIndexOf(q, 0) === 0 ? q.length : 0;
      if (q.length > 2 && w.lastIndexOf(q, 0) === 0) return q.length;
      if (L) {
        /* Other languages inflect at the end of the word: a long shared beginning counts. */
        var c = 0; while (c < q.length && c < w.length && q[c] === w[c]) c++;
        return c > 3 && c >= q.length - 2 && c >= w.length - 3 ? c : 0;
      }
      var a = stems(q), b = stems(w);
      return a.some(function (s) { return b.indexOf(s) !== -1; }) ? w.length : 0;
    }

    var items = all(".group .app").map(function (li, i) {
      var g = li.closest(".group"), marks = all("[data-m]", li).map(function (el) {
        return { el: el, text: el.textContent, words: words(el.textContent), weight: el.closest("h3") ? 8 : 3 };
      });
      return { li: li, home: li.parentNode, group: g.getAttribute("data-group"), i: i, marks: marks,
        keys: words(li.getAttribute("data-k") || "").words, gname: words(g.querySelector("h3").textContent).words };
    });

    function score(it, qs) {
      var r = { n: 0, score: 0 };
      qs.forEach(function (q) {
        var best = 0;
        it.marks.forEach(function (m) {
          m.words.words.forEach(function (x) { var n = hit(q, x.w); if (n) best = Math.max(best, m.weight + (n === x.w.length ? 2 : 0)); });
        });
        if (!best && it.keys.some(function (x) { return hit(q, x.w); })) best = 2;
        if (!best && it.gname.some(function (x) { return hit(q, x.w); })) best = 1;
        if (best) { r.n++; r.score += best; }
      });
      return r;
    }
    function paint(m, qs) {
      var spans = [];
      qs.forEach(function (q) {
        m.words.words.forEach(function (x) {
          var n = hit(q, x.w), map = m.words.f.map;
          if (n) spans.push([map[x.at], map[x.at + n - 1] + 1]);
        });
      });
      spans.sort(function (a, b) { return a[0] - b[0]; });
      m.el.textContent = "";
      var pos = 0;
      spans.forEach(function (s) {
        if (s[1] <= pos) return;
        var from = Math.max(s[0], pos);
        if (from > pos) m.el.appendChild(d.createTextNode(m.text.slice(pos, from)));
        m.el.appendChild(make("mark", {}, m.text.slice(from, s[1])));
        pos = s[1];
      });
      if (pos < m.text.length) m.el.appendChild(d.createTextNode(m.text.slice(pos)));
    }

    function label() {
      var b = pills.filter(function (p) { return p.getAttribute("data-f") === group; })[0];
      return b.firstChild.textContent.trim();
    }
    function apply() {
      var raw = input.value.trim(), seen = {};
      var typed = fold(raw).s.split(/[^\p{L}\p{N}]+/u).filter(function (q) { return (q.length > 1 || cjk && q) && !seen[q] && (seen[q] = 1); });
      var qs = typed.filter(function (q) { return L || !FILLER[q]; });
      var active = qs.length > 0 || group !== "all";
      var pool = items.filter(function (it) { return group === "all" || it.group === group; });
      var shown = pool;
      if (qs.length) {
        var scored = pool.map(function (it) { return { it: it, r: score(it, qs) }; }).filter(function (x) { return x.r.n; });
        /* Everything asked for, when something matches it all; otherwise whatever matches a part of it. */
        var full = scored.filter(function (x) { return x.r.n === qs.length; });
        shown = (full.length ? full : scored).sort(function (a, b) { return b.r.n - a.r.n || b.r.score - a.r.score || a.it.i - b.it.i; })
          .map(function (x) { return x.it; });
      }
      items.forEach(function (it) {
        it.marks.forEach(function (m) { if (qs.length || m.el.firstElementChild) paint(m, qs); });
        it.home.appendChild(it.li);
      });
      if (active) shown.forEach(function (it) { list.appendChild(it.li); });
      rest.forEach(function (el) { el.hidden = active; });
      panel.hidden = !active;
      list.hidden = !shown.length;
      none.hidden = shown.length > 0;
      var n = shown.length, v = { n: n, q: raw, g: label() }, some = group !== "all";
      if (!active) status.textContent = say("idle", "Search all apps, games and web tools by task, hobby or name.", v);
      else if (qs.length) status.textContent = n === 1
        ? say(some ? "oneIn" : "one", "1 result for \u201c{q}\u201d" + (some ? " in {g}" : ""), v)
        : say(some ? "manyIn" : "many", "{n} results for \u201c{q}\u201d" + (some ? " in {g}" : ""), v);
      else status.textContent = group === "web" ? say("web", "{n} web tools and products", v) : say("apps", "{n} apps in {g}", v);
      if (!n) none.querySelector("h3").textContent = say(some ? "noneIn" : "none", "Nothing matches \u201c{q}\u201d" + (some ? " in {g}" : ""), v);
      pills.forEach(function (p) { p.setAttribute("aria-pressed", String(p.getAttribute("data-f") === group)); });
      clear.hidden = !input.value;
    }
    function reset(all) { input.value = ""; if (all) group = "all"; apply(); input.focus(); }

    input.addEventListener("input", function () {
      apply();
      /* On a phone the box moves up, so the first results sit above the on-screen keyboard. */
      if (window.innerWidth < 740 && input.value.length === 1) ask.scrollIntoView({ block: "start", behavior: motion() });
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && input.value) { e.preventDefault(); reset(); }
      if ((e.key === "ArrowDown" || e.key === "Enter") && !panel.hidden) {
        var a = list.querySelector("a");
        if (a) { e.preventDefault(); a.focus(); }
      }
    });
    d.addEventListener("keydown", function (e) {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || /^(input|textarea|select)$/i.test(e.target.tagName)) return;
      e.preventDefault(); input.focus(); input.select();
    });
    clear.addEventListener("click", function () { reset(); });
    none.querySelector("button").addEventListener("click", function () { reset(true); });
    pills.forEach(function (p) {
      p.addEventListener("click", function () {
        group = p.getAttribute("data-f"); apply();
        p.scrollIntoView({ block: "nearest", inline: "center", behavior: motion() });
      });
    });
    /* A link to a category or to the directory shows the whole directory again, then goes there. */
    function toHash() {
      var t = /^#(apps|g-|featured|studio)/.test(location.hash) && d.getElementById(location.hash.slice(1));
      if (!t || panel.hidden) return;
      input.value = ""; group = "all"; apply(); t.scrollIntoView();
    }
    window.addEventListener("hashchange", toHash);
    d.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href*="#"]');
      if (a && a.hash && a.hash === location.hash && a.pathname === location.pathname) toHash();
    });
    var p = new URLSearchParams(location.search), f = p.get("in");
    if (p.get("q")) input.value = p.get("q").slice(0, 80);
    if (f && pills.some(function (b) { return b.getAttribute("data-f") === f; })) group = f;
    ask.hidden = false;
    apply();
    window.addEventListener("pageshow", apply);  /* the browser may put typed words back */
  })();

  /* ------------------------------------------------------------ screenshot strips (app pages) */
  all(".shots").forEach(function (strip) {
    var head = strip.parentNode.querySelector(".shots-head"), nav = make("div", { "class": "shots-nav" });
    var b = [["prev", -1, "left"], ["next", 1, "right"]].map(function (p) {
      var el = make("button", { type: "button", "aria-label": strip.getAttribute("data-" + p[0]) || p[0] });
      el.appendChild(make("span", { "class": "chev " + p[2], "aria-hidden": "true" }));
      el.addEventListener("click", function () { strip.scrollBy({ left: p[1] * strip.clientWidth * .8 * (getComputedStyle(strip).direction === 'rtl' ? -1 : 1), behavior: motion() }); });
      nav.appendChild(el);
      return el;
    });
    function state() {
      var max = strip.scrollWidth - strip.clientWidth, fits = max < 9;
      if (fits) strip.removeAttribute("tabindex"); else strip.setAttribute("tabindex", "0");
      nav.hidden = fits;
      var at = Math.abs(strip.scrollLeft); /* right-to-left pages count scrollLeft down from 0 */
      b[0].disabled = at <= 2;
      b[1].disabled = at >= max - 2;
    }
    if (head) head.appendChild(nav);
    strip.addEventListener("scroll", state, { passive: true });
    window.addEventListener("resize", state, { passive: true });
    state();
  });

  /* ------------------------------------------------------------ section list (app pages) */
  var spots = all(".toc a").map(function (a) {
    var t = d.getElementById(a.getAttribute("href").slice(1));
    return t && { a: a, h: t.tagName === "SECTION" ? t.querySelector("h2") || t : t };
  }).filter(Boolean);
  if (spots.length) {
    var ticking = false;
    var spy = function () {
      ticking = false;
      var found = null, end = window.innerHeight + window.scrollY >= d.documentElement.scrollHeight - 2;
      spots.forEach(function (s) { if (s.h.getBoundingClientRect().top <= (end ? window.innerHeight : 140)) found = s; });
      spots.forEach(function (s) { if (s === found) s.a.setAttribute("aria-current", "true"); else s.a.removeAttribute("aria-current"); });
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    spy();
  }
})();
