(function () {
  var P = window.PROFILE, ROWS = window.ROWS, ITEMS = window.ITEMS;
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function parse(s) { var p = s.split("-"); return new Date(+p[0], p[1] - 1, +p[2]); }
  function status(it) {
    if (!it.start) return null;
    var now = new Date(); now.setHours(0, 0, 0, 0);
    if (now > parse(it.end)) return null;
    if (now >= parse(it.start)) return { cls: "live", label: "Sedang berlangsung" };
    return { cls: "soon", label: "Akan datang" };
  }

  /* ---------- foto tambahan (disimpan di browser ini, IndexedDB) ---------- */
  var db = null, mem = {};
  function openDB() {
    return new Promise(function (res) {
      try {
        var rq = indexedDB.open("portofolio-foto", 1);
        rq.onupgradeneeded = function () { rq.result.createObjectStore("foto", { keyPath: "id", autoIncrement: true }).createIndex("item", "item"); };
        rq.onsuccess = function () { db = rq.result; res(); };
        rq.onerror = function () { res(); };
      } catch (e) { res(); }
    });
  }
  function dbAll(itemId) {
    return new Promise(function (res) {
      if (!db) return res(mem[itemId] || []);
      try {
        var r = db.transaction("foto").objectStore("foto").index("item").getAll(itemId);
        r.onsuccess = function () { res(r.result); }; r.onerror = function () { res([]); };
      } catch (e) { res([]); }
    });
  }
  function dbAdd(itemId, blob) {
    return new Promise(function (res, rej) {
      if (!db) { (mem[itemId] = mem[itemId] || []).push({ id: Date.now() + Math.random(), item: itemId, blob: blob }); return res(); }
      try {
        var t = db.transaction("foto", "readwrite"); t.objectStore("foto").add({ item: itemId, blob: blob });
        t.oncomplete = function () { res(); }; t.onerror = function () { rej(t.error); };
      } catch (e) { rej(e); }
    });
  }
  function dbDel(itemId, id) {
    return new Promise(function (res) {
      if (!db) { mem[itemId] = (mem[itemId] || []).filter(function (x) { return x.id !== id; }); return res(); }
      try { var t = db.transaction("foto", "readwrite"); t.objectStore("foto").delete(id); t.oncomplete = function () { res(); }; t.onerror = function () { res(); }; } catch (e) { res(); }
    });
  }
  function shrink(file) {
    return createImageBitmap(file).then(function (bmp) {
      var k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      var c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
      return new Promise(function (res) { c.toBlob(function (b) { res(b); }, "image/jpeg", 0.85); });
    });
  }

  /* ---------- hero & nav ---------- */
  $("logo").textContent = P.short;
  $("heroName").textContent = P.name;
  $("heroImg").src = P.photo; $("heroImg").alt = P.photoAlt;
  $("heroSummary").textContent = P.summary;
  P.roles.forEach(function (r) { $("heroRoles").appendChild(el("li", null, r)); });
  document.title = P.short + " · Portofolio";
  var nav = $("nav");
  function onScroll() { nav.classList.toggle("solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- baris kartu ---------- */
  var rowsHost = $("baris"), rowEls = {}, cardThumbs = {};
  var itemById = {}; ITEMS.forEach(function (i) { itemById[i.id] = i; });
  var rowMeta = {}; ROWS.forEach(function (r) { rowMeta[r.id] = r; });

  function setThumb(card, it, extraSrc) {
    [].forEach.call(card.querySelectorAll(":scope > img, :scope > .tile, :scope > .logo-tile"), function (n) { n.remove(); });
    var src = extraSrc || (it.photos[0] && it.photos[0].src);
    var node;
    if (!extraSrc && it.logo) { node = el("div", "logo-tile"); var lg = el("img"); lg.src = it.logo; lg.alt = ""; node.appendChild(lg); }
    else if (src) { node = el("img"); node.src = src; node.alt = ""; node.loading = "lazy"; if (!extraSrc && it.photos[0].pos) node.style.objectPosition = it.photos[0].pos; }
    else { var t = rowMeta[it.row].tile; node = el("div", "tile", it.mono || it.title.slice(0, 3)); node.style.background = "linear-gradient(135deg," + t[0] + "," + t[1] + ")"; }
    card.insertBefore(node, card.firstChild);
  }

  ROWS.forEach(function (row) {
    var its = ITEMS.filter(function (i) { return i.row === row.id; });
    if (!its.length) return;
    var sec = el("section", "row"); sec.setAttribute("aria-labelledby", "h-" + row.id);
    var h = el("h2", null, row.title); h.id = "h-" + row.id; sec.appendChild(h);
    var sc = el("div", "scroller");
    var track = el("div", "track");
    var prev = el("button", "arrow prev", "‹"); prev.type = "button"; prev.setAttribute("aria-label", "Geser ke kiri: " + row.title);
    var next = el("button", "arrow next", "›"); next.type = "button"; next.setAttribute("aria-label", "Geser ke kanan: " + row.title);
    prev.onclick = function () { track.scrollBy({ left: -track.clientWidth * 0.85, behavior: "smooth" }); };
    next.onclick = function () { track.scrollBy({ left: track.clientWidth * 0.85, behavior: "smooth" }); };

    its.forEach(function (it) {
      var card = el("button", "card"); card.type = "button";
      card.setAttribute("aria-label", it.title + ", " + it.role + (it.period ? ", " + it.period : ""));
      setThumb(card, it);
      var st = status(it);
      if (st) card.appendChild(el("span", "tag", st.label));
      var cap = el("div", "cap");
      cap.append(el("strong", null, it.title), el("span", null, it.role));
      card.appendChild(cap);
      card.addEventListener("click", function () { openModal(it.id); });
      track.appendChild(card);
      cardThumbs[it.id] = card;
    });
    sc.append(prev, track, next); sec.appendChild(sc);
    rowsHost.appendChild(sec); rowEls[row.id] = sec;
  });

  /* ---------- penyaring ---------- */
  var FILTERS = [["semua", "Semua"], ["kehumasan", "Kehumasan"], ["event", "Event"], ["pembicara", "Pembicara"]];
  var fbox = $("filters");
  function applyFilter(f) {
    ROWS.forEach(function (r) {
      if (!rowEls[r.id]) return;
      rowEls[r.id].hidden = !(f === "semua" || r.tags.indexOf(f) > -1);
    });
    [].forEach.call(fbox.children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.f === f)); });
  }
  FILTERS.forEach(function (f) {
    var b = el("button", null, f[1]); b.type = "button"; b.dataset.f = f[0];
    b.addEventListener("click", function () { applyFilter(f[0]); });
    fbox.appendChild(b);
  });
  applyFilter("semua");

  /* ---------- modal ---------- */
  var modal = $("modal"), lb = $("lightbox"), lbImg = lb.querySelector("img");
  var urls = [];
  function freeUrls() { urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = []; }
  modal.addEventListener("close", freeUrls);
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.id === "lbClose") lb.close(); });

  function openModal(id) {
    var it = itemById[id]; if (!it) return;
    modal.innerHTML = ""; freeUrls();
    var banner = el("div", "m-banner");
    var close = el("button", "x", "✕"); close.type = "button"; close.setAttribute("aria-label", "Tutup"); close.onclick = function () { modal.close(); };
    var body = el("div", "m-body");
    var h = el("h2", null, it.title); h.id = "mTitle";
    var meta = el("div", "m-meta");
    var st = status(it);
    if (st) meta.appendChild(el("span", "live", st.label));
    meta.appendChild(el("span", null, it.role));
    if (it.period) meta.appendChild(el("span", "muted", it.period));
    if (it.place) meta.appendChild(el("span", "muted", it.place));
    body.append(h, meta);
    if (it.description) body.appendChild(el("p", "m-desc", it.description));

    var hasB = it.bullets.length, hasS = it.skills.length;
    if (hasB || hasS) {
      var cols = el("div", "m-cols");
      if (hasB) {
        var s1 = el("section"); s1.appendChild(el("h3", null, "Tanggung jawab & kontribusi"));
        var ul = el("ul", "checks"); it.bullets.forEach(function (b) { ul.appendChild(el("li", null, b)); });
        s1.appendChild(ul); cols.appendChild(s1);
      }
      if (hasS) {
        var s2 = el("section"); s2.appendChild(el("h3", null, it.row === "keahlian" ? "Daftar keahlian" : "Kompetensi"));
        var sk = el("ul", "skills"); it.skills.forEach(function (b) { sk.appendChild(el("li", null, b)); });
        s2.appendChild(sk); cols.appendChild(s2);
      }
      if (!hasB) cols.style.gridTemplateColumns = "1fr";
      body.appendChild(cols);
    }
    if (it.links && it.links.length) {
      var lk = el("div", "m-links");
      it.links.forEach(function (l) { var a = el("a", null, l.label); a.href = l.href; a.target = "_blank"; a.rel = "noopener"; lk.appendChild(a); });
      body.appendChild(lk);
    }

    var gal = el("section", "m-gallery");
    gal.appendChild(el("h3", null, "Dokumentasi"));
    var grow = el("div", "g-row"); gal.appendChild(grow);
    var empty = el("p", "empty", it.start && status(it) ? "Dokumentasi menyusul setelah acara berlangsung." : "Belum ada dokumentasi.");
    var err = el("p", "m-err"); err.hidden = true;
    var input = el("input"); input.type = "file"; input.accept = "image/*"; input.multiple = true; input.hidden = true; input.id = "addInput";
    var add = el("button", "add"); add.type = "button"; add.append(el("b", null, "+"), el("span", null, "Tambah foto"));
    add.onclick = function () { input.click(); };

    function shot(src, alt, onDel) {
      var b = el("div", "shot");
      var im = el("img"); im.src = src; im.alt = alt; b.appendChild(im);
      b.style.cursor = "zoom-in"; b.tabIndex = 0; b.setAttribute("role", "button"); b.setAttribute("aria-label", "Perbesar foto: " + alt);
      var open = function () { lbImg.src = src; lbImg.alt = alt; lb.showModal(); };
      b.addEventListener("click", function (e) { if (e.target.classList.contains("del")) return; open(); });
      b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      if (onDel) { var d = el("button", "del", "✕"); d.type = "button"; d.setAttribute("aria-label", "Hapus foto ini"); d.onclick = onDel; b.appendChild(d); }
      return b;
    }
    function render() {
      grow.innerHTML = "";
      it.photos.forEach(function (p) { var im = shot(p.src, p.alt); if (p.w) { im.querySelector("img").width = p.w; im.querySelector("img").height = p.h; } grow.appendChild(im); });
      return dbAll(id).then(function (list) {
        freeUrls();
        list.forEach(function (r) {
          var u = URL.createObjectURL(r.blob); urls.push(u);
          grow.appendChild(shot(u, "Foto tambahan untuk " + it.title, document.body.classList.contains("edit") ? function () { dbDel(id, r.id).then(function () { render(); refreshThumb(id); }); } : null));
        });
        empty.hidden = it.photos.length + list.length > 0;
        grow.appendChild(add);
      });
    }
    input.addEventListener("change", function () {
      err.hidden = true;
      var files = [].slice.call(input.files); input.value = "";
      files.reduce(function (p, f) {
        return p.then(function () { return shrink(f).then(function (b) { return dbAdd(id, b); }); });
      }, Promise.resolve()).then(function () { return render(); }).then(function () { refreshThumb(id); })
        .catch(function () { err.textContent = "Foto tidak bisa ditambahkan. Pilih file JPG, PNG, atau WebP lalu coba lagi."; err.hidden = false; });
    });
    gal.append(empty, err, input);
    body.appendChild(gal);

    // spanduk
    var first = it.logo ? null : it.photos[0];
    if (first) { var bi = el("img"); bi.src = first.src; bi.alt = ""; if (first.pos) bi.style.objectPosition = first.pos; banner.appendChild(bi); }
    else if (it.logo) { var lt = el("div", "logo-tile"); var li2 = el("img"); li2.src = it.logo; li2.alt = it.title; lt.appendChild(li2); banner.appendChild(lt); }
    else { var t = rowMeta[it.row].tile; var tl = el("div", "tile", it.mono || ""); tl.style.background = "linear-gradient(135deg," + t[0] + "," + t[1] + ")"; banner.appendChild(tl); }
    modal.append(close, banner, body);
    render().then(function () {
      if (!first && !it.logo) dbAll(id).then(function (l) { if (l[0]) { var u = URL.createObjectURL(l[0].blob); urls.push(u); banner.innerHTML = ""; var bi = el("img"); bi.src = u; bi.alt = ""; banner.appendChild(bi); } });
    });
    modal.showModal();
    modal.scrollTop = 0;
  }

  function refreshThumb(id) {
    var it = itemById[id], card = cardThumbs[id]; if (!card) return;
    if (it.photos.length) return;
    dbAll(id).then(function (l) {
      if (l[0]) { var u = URL.createObjectURL(l[0].blob); setThumb(card, it, u); }
      else setThumb(card, it);
    });
  }

  /* ---------- kontak ---------- */
  var cl = $("contactList");
  P.contacts.forEach(function (c) {
    var li = el("li"), a = el("a");
    a.href = c.href; if (/^https?:/.test(c.href)) { a.target = "_blank"; a.rel = "noopener"; }
    a.append(el("span", null, c.label), el("strong", null, c.value));
    li.appendChild(a);
    if (c.copy) {
      var b = el("button", "copy", "Salin"); b.type = "button";
      b.onclick = function () {
        var done = function () { b.textContent = "Tersalin"; setTimeout(function () { b.textContent = "Salin"; }, 1500); };
        try { navigator.clipboard.writeText(c.value).then(done, function () { b.textContent = "Salin manual"; }); } catch (e) { b.textContent = "Salin manual"; }
      };
      li.appendChild(b);
    }
    cl.appendChild(li);
  });
  $("finePrint").textContent = "© " + new Date().getFullYear() + " " + P.name + ".";

  /* ---------- mode edit ---------- */
  function editOn() { try { return localStorage.getItem("edit") === "1"; } catch (e) { return false; } }
  function setEdit(v) {
    try { localStorage.setItem("edit", v ? "1" : "0"); } catch (e) {}
    document.body.classList.toggle("edit", v);
    $("editToggle").textContent = v ? "Matikan mode edit" : "Mode edit";
    $("editNote").hidden = !v;
  }
  $("editToggle").onclick = function () { setEdit(!document.body.classList.contains("edit")); };
  setEdit(editOn() || location.hash === "#edit");

  openDB().then(function () { ITEMS.forEach(function (i) { if (!i.photos.length) refreshThumb(i.id); }); });
})();