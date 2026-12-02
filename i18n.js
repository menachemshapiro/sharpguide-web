/* SharpGuide page translations: English (built in) and Hebrew (right-to-left).
   Plain ES2017, no global names: everything lives on window.SharpGuideCore.i18n.
   Rules:
   - English text in the pages IS the key. Hebrew comes from the table in lang-he.js (window.SharpGuideCore.HE).
   - Anything technical stays English in both languages: button letters A/B, what the stick's own screen says
     ("UPDATE FIRMWARE?"), file names, versions, code, Bluetooth names, GitHub / ESP Tool button names, the log,
     CSV/JSON exports and anything saved on the phone.
   - Values put into a sentence ({name}) are wrapped in Unicode isolation marks in Hebrew, so an English name or a
     number with dots/dashes can't jump around inside right-to-left text. */
(function () {
"use strict";
var core = window.SharpGuideCore = window.SharpGuideCore || {};
var KEY = "sharpguide.lang";
var LANGS = { en: { dir: "ltr", locale: "en-US" }, he: { dir: "rtl", locale: "he-IL" } };
var lang = "en", missing = {}, listeners = [], captured = [];

function norm(s){ return String(s).replace(/\s+/g, " ").trim(); }
function has(o, k){ return Object.prototype.hasOwnProperty.call(o, k); }
function table(){ return lang === "he" ? (core.HE || {}) : null; }

/* Translate an English sentence, filling {name} slots from prm. Unknown text falls back to English. */
function t(s, prm){
  if (s === null || s === undefined) return "";
  var out = String(s), tab = table();
  if (tab){
    var k = norm(out);
    if (has(tab, k)) out = tab[k];
    else if (k && /[A-Za-z]/.test(k)) missing[k] = (missing[k] || 0) + 1;
  }
  if (prm) out = out.replace(/\{(\w+)\}/g, function (m, n){
    if (!has(prm, n)) return m;
    var v = prm[n];
    v = v && typeof v === "object" && v.k !== undefined ? t(v.k, v.p) : String(v);   // a nested message is translated too
    return lang === "he" ? "⁨" + v + "⁩" : v;     // FSI … PDI: isolate the value's direction
  });
  return out;
}
/* Same as t(), but for a {k, p} message object or a plain string */
function msg(m){ return m && typeof m === "object" ? t(m.k, m.p) : t(m); }

function locale(){ return LANGS[lang].locale; }
function date(d, opts){ try { return new Date(d).toLocaleDateString(locale(), opts); } catch(e){ return new Date(d).toLocaleDateString(); } }
function dateTime(d){ try { return new Date(d).toLocaleString(locale()); } catch(e){ return new Date(d).toLocaleString(); } }
function time(d, opts){ try { return new Date(d).toLocaleTimeString(locale(), opts); } catch(e){ return new Date(d).toLocaleTimeString(); } }

/* Remember every piece of fixed English text in the page once, so we can switch back and forth. */
var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, PRE: 1, CODE: 1, TEXTAREA: 1, svg: 1, SVG: 1, NOSCRIPT: 1 };
function skipped(el, root){
  for (var e = el; e && e !== root.parentNode; e = e.parentNode){
    if (e.nodeType !== 1) continue;
    if (SKIP_TAGS[e.tagName] || e.getAttribute("translate") === "no" || e.hasAttribute("data-i18n-html")) return true;
  }
  return false;
}
function capture(root){
  root = root || document.body;
  var els = root.querySelectorAll("[data-i18n-html]");
  for (var i = 0; i < els.length; i++) captured.push({ el: els[i], html: els[i].innerHTML });
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), n;
  while ((n = w.nextNode())){
    if (!/[A-Za-z]/.test(n.nodeValue) || skipped(n.parentNode, root)) continue;
    captured.push({ node: n, en: n.nodeValue });
  }
  var at = root.querySelectorAll("[placeholder],[aria-label],[title]");
  for (var j = 0; j < at.length; j++){
    if (skipped(at[j], root)) continue;
    ["placeholder", "aria-label", "title"].forEach(function (a){
      var v = at[j].getAttribute(a);
      if (v && /[A-Za-z]/.test(v)) captured.push({ el: at[j], attr: a, en: v });
    });
  }
}
function applyFixed(){
  captured.forEach(function (c){
    if (c.html !== undefined) c.el.innerHTML = t(c.html);
    else if (c.node){ var m = c.en.match(/^(\s*)([\s\S]*?)(\s*)$/); c.node.nodeValue = m[1] + t(m[2]) + m[3]; }
    else c.el.setAttribute(c.attr, t(c.en));
  });
}

function pick(){
  try { var s = localStorage.getItem(KEY); if (s && LANGS[s]) return s; } catch(e){}
  var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "en"];
  for (var i = 0; i < list.length; i++){ var l = String(list[i]).toLowerCase(); if (l.indexOf("he") === 0 || l.indexOf("iw") === 0) return "he"; if (l.indexOf("en") === 0) return "en"; }
  return "en";
}
function setLang(l, save){
  if (!LANGS[l]) l = "en";
  lang = l;
  if (save){ try { localStorage.setItem(KEY, l); } catch(e){} }
  var h = document.documentElement;
  h.setAttribute("lang", l); h.setAttribute("dir", LANGS[l].dir);
  applyFixed();
  var sel = document.getElementById("langSel");
  if (sel && sel.value !== l) sel.value = l;
  listeners.forEach(function (fn){ try { fn(l); } catch(e){ if (window.onerror) window.onerror("language switch: " + e.message, "", "?", "?"); } });
}
/* Call once from the page script, before it changes any text. */
function init(){
  capture(document.body);
  var sel = document.getElementById("langSel");
  if (sel) sel.onchange = function (){ setLang(sel.value, true); };
  setLang(pick(), false);
  return lang;
}

core.i18n = {
  t: t, msg: msg, init: init, setLang: setLang, onChange: function (fn){ listeners.push(fn); },
  lang: function (){ return lang; }, isRtl: function (){ return lang === "he"; },
  date: date, dateTime: dateTime, time: time, locale: locale,
  missing: function (){ return Object.keys(missing); }, capture: capture
};
})();
