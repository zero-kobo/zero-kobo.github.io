/* 広告(PR)リンクのクリックをGA4に記録する。全ツール共通。
   イベント名: pr_yayoi, pr_moneyforward, pr_rakuten など。リンクそのものは変えない。 */
(function () {
  var A8 = {
    '4BIXKJ+ECSF9M': 'yayoi', '4BIXKJ+DIFBEY': 'moneyforward', '4BEFL2+AL1KKI': 'conoha',
    '4BEA4W+1B19KI': 'mogecheck', '4BEE15+2J3G6Y': 'zkai', '4BEA4W+757AVU': 'goods',
    '4BEA4W+757BNM': 'goods', '4BEA4W+6WV8EY': 'graphic_soft', '4BEA4W+6EESNU': 'coconala'
  };
  function nameOf(url) {
    var m = /a8mat=([0-9A-Z]+(?:\+|%2B)[0-9A-Z]+)/i.exec(url);
    if (/601S2/i.test(url)) return 'yayoi_shiro'; // やよいの白色申告
    if (m) return A8[m[1].replace(/%2B/i, '+')] || 'a8_other';
    if (/hb\.afl\.rakuten\.co\.jp|a\.r10\.to/.test(url)) return 'rakuten';
    return '';
  }
  function send(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    var n = a && nameOf(a.href);
    if (n && window.gtag) gtag('event', 'pr_' + n, { link_text: (a.textContent || '').trim().slice(0, 60), page_path: location.pathname, transport_type: 'beacon' });
  }
  document.addEventListener('click', send, true);
  document.addEventListener('auxclick', send, true);
})();
