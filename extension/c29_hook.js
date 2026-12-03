/* LEESFACT — 29CM 주문 응답 복사 (MAIN world, document_start, www.29cm.co.kr/order/* 에서만)
   29CM 화면이 스스로 받은 주문 목록(my-orders)·주문 상세 응답만 이 탭 메모리에 잠깐 보관합니다.
   요청을 새로 만들거나 토큰을 읽지 않으며, 다른 곳으로 보내지 않습니다(확장이 같은 탭에서 읽음). */
(function () {
  if (window.__LF29) return;
  var CAP = window.__LF29 = { lists: [], details: {} };
  var RL = /commerce-api\.29cm\.co\.kr\/api\/v4\/orders\/my-orders/;
  var RD = /commerce-api\.29cm\.co\.kr\/api\/v2\/order\/orders\/my-order\/(\d+)/;
  function keep(u, st, text) {
    try {
      var j = null; try { j = JSON.parse(text); } catch (e) {}
      if (RL.test(u)) CAP.lists.push({ u: u, s: st, j: j, at: Date.now() });
      else { var m = RD.exec(u); if (m) CAP.details[m[1]] = { s: st, j: j, at: Date.now() }; }
    } catch (e) {}
  }
  var of = window.fetch;
  if (typeof of === "function") {
    window.fetch = function (input, init) {
      var p = of.apply(this, arguments);
      try {
        var u = typeof input === "string" ? input : (input && input.url) || String(input);
        if (RL.test(u) || RD.test(u)) p.then(function (r) { r.clone().text().then(function (t) { keep(u, r.status, t); }, function () {}); }, function () {});
      } catch (e) {}
      return p;
    };
  }
  var XP = window.XMLHttpRequest && window.XMLHttpRequest.prototype;
  if (XP) {
    var xo = XP.open, xs = XP.send;
    XP.open = function (m, u) { try { this.__lf29u = String(u); } catch (e) {} return xo.apply(this, arguments); };
    XP.send = function () {
      var x = this;
      try {
        if (x.__lf29u && (RL.test(x.__lf29u) || RD.test(x.__lf29u)))
          x.addEventListener("load", function () { try { keep(x.__lf29u, x.status, x.responseText); } catch (e) {} });
      } catch (e) {}
      return xs.apply(this, arguments);
    };
  }
})();
