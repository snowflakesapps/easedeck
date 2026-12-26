(function () {
  var STORAGE_KEY = 'easedeck_site_lang';

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var queryLang = params.get('lang');
      if (queryLang === 'zh' || queryLang === 'en') {
        return queryLang;
      }
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') {
        return saved;
      }
    } catch (_) {
      // Ignore storage / query access errors
    }
    var navLang = (navigator.language || '').toLowerCase();
    return navLang.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function applyLang(lang) {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    var btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = lang === 'zh' ? 'English' : '简体中文';
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  var current = detectInitialLang();
  applyLang(current);

  window.addEventListener('DOMContentLoaded', function () {
    applyLang(current);
    var btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        current = current === 'zh' ? 'en' : 'zh';
        applyLang(current);
      });
    }
  });
})();
