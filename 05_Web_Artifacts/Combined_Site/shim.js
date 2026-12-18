/* Warcraft Forever combined site: bridge for a page shown inside the shell.
   - window.WFC stands in for window.claude: it reaches the shell's capabilities, rebuilding data in the shell's realm so the store sees plain JSON.
   - Self-republish ("artifact") is blocked so a page can never overwrite the combined artifact; La Fogata's shared state goes to the store instead ("fogata-store").
   - Links to the old standalone artifacts open the matching page inside the shell. */
(function(){
  var framed = false; try { framed = window.parent !== window && !!window.parent.document; } catch (e) {}
  if (!framed) { window.WFC = { use: function (n) { return window.claude && window.claude.use ? window.claude.use(n) : Promise.resolve(null); } }; return; }
  var P = window.parent;
  document.documentElement.classList.add("wf-framed");
  var st = document.createElement("style"); st.textContent = ".wf-framed .nav .brand{display:none}"; document.head.appendChild(st);
  function parentClaude() {
    return new Promise(function (res) {
      var t0 = Date.now();
      (function poll() { var c = null; try { c = P.claude; } catch (e) {} if (c && c.use) return res(c); if (Date.now() - t0 > 10000) return res(null); setTimeout(poll, 100); })();
    });
  }
  function conv(a) {
    if (a === null || typeof a !== "object") return a;
    if (typeof Blob !== "undefined" && a instanceof Blob) return new P.Blob([a], { type: a.type });
    if (ArrayBuffer.isView(a)) return new P.Uint8Array(a.buffer.slice(a.byteOffset, a.byteOffset + a.byteLength));
    if (a instanceof ArrayBuffer) return a.slice(0);
    if (Array.isArray(a)) { var arr = new P.Array(); for (var i = 0; i < a.length; i++) arr.push(conv(a[i])); return arr; }
    var proto = Object.getPrototypeOf(a);
    if (proto === Object.prototype || proto === null) { var o = new P.Object(); Object.keys(a).forEach(function (k) { var v = a[k]; if (v !== undefined && typeof v !== "function") o[k] = conv(v); }); return o; }
    return a;
  }
  function wrap(o) {
    if (o === null || typeof o !== "object") return o;
    if (typeof o.then === "function") return o;
    return new Proxy({}, { get: function (_, k) {
      var v = o[k];
      if (typeof v !== "function") return v;
      return function () { var args = Array.prototype.map.call(arguments, conv); return wrap(v.apply(o, args)); };
    }, has: function (_, k) { return k in o; } });
  }
  function fogataStore() {
    return parentClaude().then(function (c) { return c ? c.use("db") : null; }).then(function (db) {
      if (!db) return null;
      return { publish: function (state) { return db.doc("fogata/shared").set(conv({ state: state, at: Date.now() })); } };
    }, function () { return null; });
  }
  window.WFC = Object.freeze({ bridged: true, use: function (name) {
    if (name === "artifact" || name === "self") return Promise.resolve(null);
    if (name === "fogata-store") return fogataStore();
    return parentClaude().then(function (c) { return c ? Promise.resolve(c.use(name)) : null; }).then(function (ns) { return ns ? wrap(ns) : null; }, function () { return null; });
  } });
  var MAP = /*@MAP*/{};
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null; if (!a) return;
    var m = String(a.getAttribute("href")).match(/claude\.ai\/(?:code\/)?artifact\/([A-Za-z0-9_-]+)/);
    if (!m || !MAP[m[1]]) return;
    e.preventDefault(); e.stopPropagation(); try { P.postMessage({ wfNav: MAP[m[1]] }, "*"); } catch (err) {}
  }, true);
})();
