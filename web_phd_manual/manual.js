// manual.js: builds the manual from the text in en.js. No words are typed in here.
// Everything is created with textContent, so the text is always shown as plain text.
(function () {
  "use strict";

  var T = window.MANUAL_TEXT;
  var app = document.getElementById("app");
  if (!T) {
    app.textContent = "The manual text did not load.";
    return;
  }

  // ── Small helpers ───────────────────────────────────────────
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // icon: a Material Symbols glyph, hidden from screen readers
  function icon(name, cls) {
    var s = el("span", "ms" + (cls ? " " + cls : ""), name);
    s.setAttribute("aria-hidden", "true");
    return s;
  }

  // lets en.js write {guideSoon} to use the text of ui.guideSoon
  function fill(text) {
    return String(text).replace(/\{(\w+)\}/g, function (m, key) {
      return T.ui && T.ui[key] != null ? T.ui[key] : m;
    });
  }

  // The small icons written inside sentences. en.js writes {icon:name} in a text and describes
  // the icon under the section's inline list. It is set again for each section below.
  var inlineMap = {};

  // turns a text into pieces: plain words, **bold** words and small tappable icons
  function richText(text) {
    var frag = document.createDocumentFragment();
    String(text).split(/(\{icon:\w+\}|\{link:\w+\}|\*\*[^*]+\*\*)/).forEach(function (part) {
      if (!part) return;
      var m = part.match(/^\{icon:(\w+)\}$/);
      var lk = part.match(/^\{link:(\w+)\}$/); // purple word that opens the popup
      var bold = part.match(/^\*\*([^*]+)\*\*$/);
      if (m && inlineMap[m[1]]) {
        frag.appendChild(inlineIcon(inlineMap[m[1]]));
      } else if (lk && inlineMap[lk[1]]) {
        frag.appendChild(inlineLink(inlineMap[lk[1]]));
      } else if (bold) {
        frag.appendChild(el("strong", null, bold[1]));
      } else {
        frag.appendChild(document.createTextNode(fill(part)));
      }
    });
    return frag;
  }

  // ── Page header and the 3 sticky buttons ────────────────────
  document.documentElement.lang = T.lang || "en";
  document.title = T.page.docTitle;
  document.getElementById("brand").textContent = T.page.brand;
  document.getElementById("title").textContent = T.page.title;
  document.getElementById("lede").textContent = T.page.lede;

  var navbar = document.getElementById("navbar");
  navbar.setAttribute("aria-label", T.nav.label);
  var navrow = document.getElementById("navrow");

  function navButton(item, href) {
    var a = el("a", "nbtn");
    a.href = href;
    a.appendChild(icon(item.icon));
    a.appendChild(el("span", null, item.text));
    return a;
  }

  // Profiles and Features only scroll to their section. They do not open anything.
  navrow.appendChild(navButton(T.nav.profiles, "#" + T.nav.profiles.target));

  var home = navButton(T.nav.home, T.homeUrl || "#");
  if (!T.homeUrl) {
    // no real domain yet: the button is a placeholder and does nothing
    home.classList.add("is-placeholder");
    home.setAttribute("aria-disabled", "true");
    home.title = T.ui.homeSoon;
    home.addEventListener("click", function (e) { e.preventDefault(); });
  }
  navrow.appendChild(home);

  navrow.appendChild(navButton(T.nav.features, "#" + T.nav.features.target));

  // ── Screenshot popup (one dialog, reused by every icon) ─────
  var lastButton = null;

  var dlg = el("dialog", "shot");
  dlg.setAttribute("aria-labelledby", "shot-title");
  var box = el("div", "shot-box");
  var closeBtn = el("button", "shot-close");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", T.ui.close);
  closeBtn.appendChild(icon("close"));
  var shotTitle = el("h2", "shot-title");
  shotTitle.id = "shot-title";
  var stage = el("div", "shot-stage");
  var cap = el("p", "shot-cap");
  var hint = el("p", "shot-hint", T.ui.tapOutside);
  box.appendChild(closeBtn);
  box.appendChild(shotTitle);
  box.appendChild(stage);
  box.appendChild(cap);
  box.appendChild(hint);
  dlg.appendChild(box);
  document.body.appendChild(dlg);

  function closeShot() {
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
    afterClose();
  }
  function afterClose() {
    document.body.classList.remove("modal");
    stage.textContent = "";
    if (lastButton) lastButton.focus();
  }

  closeBtn.addEventListener("click", closeShot);
  // a tap on the dark area around the box (the backdrop) closes it
  dlg.addEventListener("click", function (e) { if (e.target === dlg) closeShot(); });
  // Esc key
  dlg.addEventListener("close", afterClose);

  // the gray box shown until a real screenshot exists
  function placeholder(item) {
    var ph = el("div", "shot-ph");
    ph.appendChild(el("span", null, T.ui.screenshotSoon));
    if (item.image) ph.appendChild(el("span", null, item.image));
    return ph;
  }

  function openShot(item, button) {
    lastButton = button;
    shotTitle.textContent = item.title || item.label;
    cap.textContent = item.caption || "";
    stage.textContent = "";

    var frame = el("span", "shot-frame");
    if (item.image) {
      var img = new Image();
      img.alt = item.alt || "";
      img.addEventListener("error", function () {
        // picture not uploaded yet: swap in the gray box (the red square stays on top)
        frame.replaceChild(placeholder(item), img);
      });
      img.src = item.image;
      frame.appendChild(img);
    } else {
      frame.appendChild(placeholder(item));
    }

    // the red squares. x, y, w, h are percentages of the picture, set in en.js
    // mark can be one box, or a list of boxes
    if (item.mark) {
      var marks = Array.isArray(item.mark) ? item.mark : [item.mark];
      marks.forEach(function (mk) {
        var m = el("span", "mark");
        m.style.left = mk.x + "%";
        m.style.top = mk.y + "%";
        m.style.width = mk.w + "%";
        m.style.height = mk.h + "%";
        frame.appendChild(m);
      });
    }
    stage.appendChild(frame);

    document.body.classList.add("modal");
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }

  // ── Warning popup for the Advanced use row ──────────────────
  var warn = el("dialog", "shot warn");
  warn.setAttribute("aria-labelledby", "warn-title");
  var warnBox = el("div", "shot-box");
  var warnTitle = el("h2", "shot-title", T.ui.advWarnTitle);
  warnTitle.id = "warn-title";
  var warnText = el("p", "warn-text", T.ui.advWarnText);
  var warnBtns = el("div", "warn-btns");
  var warnCancel = el("button", "warn-btn", T.ui.advCancel);
  warnCancel.type = "button";
  var warnOk = el("button", "warn-btn warn-ok", T.ui.advConfirm);
  warnOk.type = "button";
  warnBtns.appendChild(warnCancel);
  warnBtns.appendChild(warnOk);
  warnBox.appendChild(warnTitle);
  warnBox.appendChild(warnText);
  warnBox.appendChild(warnBtns);
  warn.appendChild(warnBox);
  document.body.appendChild(warn);
  var warnDone = null;

  function closeWarn() {
    if (typeof warn.close === "function") warn.close();
    else warn.removeAttribute("open");
    document.body.classList.remove("modal");
  }

  function askWarn(onOk) {
    warnDone = onOk;
    document.body.classList.add("modal");
    if (typeof warn.showModal === "function") warn.showModal();
    else warn.setAttribute("open", "");
  }

  warnCancel.addEventListener("click", function () { warnDone = null; closeWarn(); });
  warnOk.addEventListener("click", function () {
    var go = warnDone;
    warnDone = null;
    closeWarn();
    if (go) go();
  });

  // tap on the dark area = Cancel
  warn.addEventListener("click", function (e) { if (e.target === warn) { warnDone = null; closeWarn(); } });
  // Esc key
  warn.addEventListener("close", function () { warnDone = null; document.body.classList.remove("modal"); });

  // ── Block builders ──────────────────────────────────────────
  function renderBlocks(blocks, parent) {
    blocks.forEach(function (b) {
      var node = renderBlock(b);
      if (node) parent.appendChild(node);
    });
  }

  function renderBlock(b) {
    var i;
    switch (b.type) {
      case "sub":
        return el("h3", "sub" + (b.indent ? " indent" : ""), b.text);

      case "p": {
        var p = el("p", "txt");
        p.appendChild(richText(b.text));
        return p;
      }

      case "steps": {
        var ol = el("ol", "steps");
        b.items.forEach(function (t) {
          var li = el("li");
          if (typeof t === "string") {
            li.appendChild(richText(t));
          } else {
            // { label, text }: the label shows first, in purple
            li.appendChild(el("span", "step-name", t.label + " "));
            li.appendChild(richText(t.text));
          }
          ol.appendChild(li);
        });
        return ol;
      }

      case "list": {
        var ul = el("ul", "list" + (b.indent ? " indent" : ""));
        b.items.forEach(function (t) {
          var li = el("li");
          li.appendChild(richText(t));
          ul.appendChild(li);
        });
        return ul;
      }

      case "note": {
        var note = el("div", "note");
        if (b.icon) note.appendChild(icon(b.icon));
        note.appendChild(el("p", null, b.text));
        return note;
      }

      case "pair": {
        var pair = el("div", "pair");
        b.items.forEach(function (it) {
          var item = el("div", "pair-item");
          var title = el("p", "pair-title");
          if (it.icon) title.appendChild(icon(it.icon));
          title.appendChild(el("span", null, it.title));
          item.appendChild(title);
          item.appendChild(el("p", null, it.text));
          pair.appendChild(item);
        });
        return pair;
      }

      case "files": {
        var files = el("div", "files");
        b.items.forEach(function (it) {
          var f = el("div", "file");
          f.appendChild(el("code", null, it.name));
          f.appendChild(el("p", null, it.text));
          files.appendChild(f);
        });
        return files;
      }

      case "icons": {
        var wrap = el("div", "icons");
        var hintP = el("p", "hint");
        hintP.appendChild(richText(b.hint || T.ui.iconHint));
        wrap.appendChild(hintP);
        var row = el("div", "icon-row");
        for (i = 0; i < b.items.length; i++) {
          row.appendChild(iconButton(b.items[i]));
        }
        wrap.appendChild(row);
        return wrap;
      }

      case "accordion":
        return accordion(b);
    }
    return null;
  }

  function iconButton(item) {
    var btn = el("button", "icon-btn");
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "dialog");
    var tile = el("span", "icon-tile");
    tile.appendChild(icon(item.icon));
    btn.appendChild(tile);
    btn.appendChild(el("span", "icon-lab", item.label));
    btn.addEventListener("click", function () { openShot(item, btn); });
    return btn;
  }

  // a small icon button that sits inside a sentence and opens the same screenshot popup
  function inlineIcon(item) {
    var btn = el("button", "inline-icon");
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-label", item.label);
    btn.appendChild(icon(item.icon));
    btn.addEventListener("click", function () { openShot(item, btn); });
    return btn;
  }

  // a purple word inside a sentence that opens the same screenshot popup
  function inlineLink(item) {
    var btn = el("button", "inline-link", item.label);
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.addEventListener("click", function () { openShot(item, btn); });
    return btn;
  }

  // a row that opens and closes. One level only (no row inside a row inside a row).
  function accordion(b) {
    var d = el("details", "acc" + (b.accent ? " ac-" + b.accent : ""));
    var s = document.createElement("summary");

    if (b.icon) {
      var tile = el("span", "tile");
      tile.appendChild(icon(b.icon));
      s.appendChild(tile);
    }
    var text = el("span", "acc-text");
    text.appendChild(el("span", "acc-title", b.title));
    if (b.sub) text.appendChild(el("span", "acc-sub", b.sub));
    s.appendChild(text);

    if (b.tag) s.appendChild(el("span", "tag", b.tag));
    s.appendChild(icon("expand_more", "chev"));
    d.appendChild(s);

    if (b.gate) {
      s.addEventListener("click", function (e) {
        if (d.open) return; // closing needs no warning
        e.preventDefault();
        askWarn(function () { d.open = true; });
      });
    }

    var body = el("div", "acc-body");
    renderBlocks(b.blocks || [], body);
    d.appendChild(body);
    return d;
  }

  var bigScreen = window.matchMedia("(min-width:700px) and (min-height:500px)").matches && !!window.HTMLDialogElement;

  if (bigScreen) {
    var vcss = document.createElement("style");
    vcss.textContent =
      ".video-thumb{position:relative;display:block;width:100%;aspect-ratio:16/9;margin-top:auto;padding:0;border:0;border-radius:12px;overflow:hidden;background:#000;cursor:pointer}" +
      ".video-thumb img{display:block;width:100%;height:100%;object-fit:cover}" +
      ".video-thumb::after{content:'\\25B6';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:60px;height:60px;border-radius:50%;background:rgba(0,0,0,.65);color:#fff;font-size:22px;line-height:60px;text-align:center}" +
      ".video-pop{width:min(1116px,94vw,151vh);max-width:none;max-height:none;margin:auto;padding:0;border:0;background:transparent;overflow:visible}" +
      ".video-pop::backdrop{background:rgba(0,0,0,.8)}" +
      ".video-pop video{display:block;width:100%;aspect-ratio:1116/626;background:#000}" +
      ".video-pop button{display:block;margin:0 0 8px auto;width:36px;height:36px;border:0;border-radius:50%;background:#fff;color:#000;font-size:22px;cursor:pointer}";
    document.head.appendChild(vcss);
  }

  function addVideoPopup(box, video, vd) {
    var thumb = el("button", "video-thumb");
    thumb.type = "button";
    thumb.setAttribute("aria-label", vd.title);
    var img = new Image();
    img.src = vd.poster;
    img.alt = "";
    thumb.appendChild(img);
    box.insertBefore(thumb, video);
    video.style.display = "none";

    thumb.addEventListener("click", function () {
      var pop = el("dialog", "video-pop");
      var x = el("button", null, "\u00d7");
      x.type = "button";
      x.setAttribute("aria-label", T.ui.close);
      var player = document.createElement("video");
      player.controls = true;
      player.setAttribute("playsinline", "");
      player.src = vd.src;
      pop.appendChild(x);
      pop.appendChild(player);
      x.addEventListener("click", function () { pop.close(); });
      pop.addEventListener("click", function (e) { if (e.target === pop) pop.close(); });
      pop.addEventListener("close", function () { player.pause(); pop.remove(); });
      document.body.appendChild(pop);
      pop.showModal();
      player.play().catch(function () {});
    });
  }
  
  // ── Sections ────────────────────────────────────────────────
    // Tutorial video: first block on the page (text comes from en.js, skipped if there is none)
  if (T.tutorial) {
    var tut = T.tutorial;
    var tcard = el("section", "card");
    tcard.id = "tutorials";

    var thead = el("div", "sec-head");
    var ttile = el("span", "tile");
    ttile.appendChild(icon("play_circle"));
    thead.appendChild(ttile);
    thead.appendChild(el("h2", null, tut.title));
    tcard.appendChild(thead);
    tcard.appendChild(el("p", "intro", tut.note));

    var trow = el("div", "tut-row");
    (tut.videos || []).forEach(function (vd) {
      var tbox = el("div", "tut-box");
      tbox.appendChild(el("p", "tut-title", vd.title));
      tbox.appendChild(el("p", "tut-text", vd.text));
      var tv = document.createElement("video");
      tv.controls = true;
      tv.preload = "none";
      tv.setAttribute("playsinline", "");
      if (vd.poster) tv.poster = vd.poster;
      var tsrc = document.createElement("source");
      tsrc.src = vd.src;
      tsrc.type = "video/mp4";
      tv.appendChild(tsrc);
      tv.appendChild(document.createTextNode(tut.fallback + " "));
      var tlink = el("a", null, tut.open);
      tlink.href = vd.src;
      tv.appendChild(tlink);
      tbox.appendChild(tv);
      if (bigScreen && vd.poster) addVideoPopup(tbox, tv, vd);
      trow.appendChild(tbox);
    });
    tcard.appendChild(trow);
    app.appendChild(tcard);
  }

  T.sections.forEach(function (sec) {
    inlineMap = sec.inline || {};

    var card = el("section", "card");
    card.id = sec.id;

    var head = el("div", "sec-head");
    if (sec.icon) {
      var tile = el("span", "tile");
      tile.appendChild(icon(sec.icon));
      head.appendChild(tile);
    }
    head.appendChild(el("h2", null, sec.title));
    card.appendChild(head);

    // intro can be one text, or a list of texts (one line each)
    if (sec.intro) {
      var lines = Array.isArray(sec.intro) ? sec.intro : [sec.intro];
      lines.forEach(function (line) {
        var p = el("p", "intro");
        p.appendChild(richText(line));
        card.appendChild(p);
      });
    }

    renderBlocks(sec.blocks || [], card);
    app.appendChild(card);
  });

// open a row from the link, so manual/#cosmetic opens the Cosmetic row (used by the promo pages)
function openFromHash() {
var key = (location.hash || "").replace("#", "");
if (!/^\w+$/.test(key)) return;
var row = document.querySelector(".ac-" + key);
if (!row || row.tagName !== "DETAILS") return;
row.open = true;
row.style.scrollMarginTop = "90px"; // keeps the row below the sticky buttons
row.scrollIntoView({ block: "start" });
}
openFromHash();
window.addEventListener("hashchange", openFromHash);
     
  // ── Footer ──────────────────────────────────
  var foot = document.getElementById("foot");
  var support = el("p");
  support.appendChild(document.createTextNode(T.footer.support + " "));
  var mail = el("a", null, T.footer.email);
  mail.href = "mailto:" + T.footer.email;
  support.appendChild(mail);
  foot.appendChild(support);
  foot.appendChild(el("p", null, T.footer.copy));
})();
