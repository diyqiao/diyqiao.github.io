(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('themeToggle');
  var careBtn = document.getElementById('careToggle');
  var navBtn = document.getElementById('navToggle');
  var headerMenu = document.getElementById('headerMenu') || document.getElementById('mainNav');

  function getLangKey() {
    var l = (root.lang || '').toLowerCase();
    if (l.indexOf('ja') === 0) return 'ja';
    if (l.indexOf('en') === 0) return 'en';
    return 'zh';
  }

  var LABELS = {
    zh: {
      toLight: '浅色',
      toDark: '深色',
      ariaToLight: '切换到浅色模式',
      ariaToDark: '切换到深色模式',
      toStd: '标准字',
      toCare: '大字',
      ariaToStd: '切回标准字号',
      ariaToCare: '切换到大字模式'
    },
    en: {
      toLight: 'Light',
      toDark: 'Dark',
      ariaToLight: 'Switch to light mode',
      ariaToDark: 'Switch to dark mode',
      toStd: 'Normal',
      toCare: 'Large',
      ariaToStd: 'Switch to normal text size',
      ariaToCare: 'Switch to large text mode'
    },
    ja: {
      toLight: 'ライト',
      toDark: 'ダーク',
      ariaToLight: 'ライト表示に切り替え',
      ariaToDark: 'ダーク表示に切り替え',
      toStd: '標準サイズ',
      toCare: '文字拡大',
      ariaToStd: '標準サイズに戻す',
      ariaToCare: '文字拡大モードに切り替え'
    }
  };

  function syncThemeLabel() {
    if (!themeBtn) return;
    var isDark = root.getAttribute('data-theme') !== 'light';
    var copy = LABELS[getLangKey()];
    themeBtn.setAttribute('aria-pressed', String(isDark));
    var lbl = themeBtn.querySelector('.tool-label');
    if (lbl) {
      lbl.textContent = isDark ? copy.toLight : copy.toDark;
    }
    themeBtn.setAttribute('aria-label', isDark ? copy.ariaToLight : copy.ariaToDark);
  }

  function syncCareLabel() {
    if (!careBtn) return;
    var isCare = root.getAttribute('data-mode') === 'care';
    var copy = LABELS[getLangKey()];
    careBtn.setAttribute('aria-pressed', String(isCare));
    var lbl = careBtn.querySelector('.tool-label');
    if (lbl) {
      lbl.textContent = isCare ? copy.toStd : copy.toCare;
    }
    careBtn.setAttribute('aria-label', isCare ? copy.ariaToStd : copy.ariaToCare);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('qyf_theme', next); } catch { /* ignore */ }
      syncThemeLabel();
    });
  }

  if (careBtn) {
    careBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-mode') === 'care' ? 'standard' : 'care';
      if (next === 'care') {
        root.setAttribute('data-mode', 'care');
      } else {
        root.removeAttribute('data-mode');
      }
      try { localStorage.setItem('qyf_care', next); } catch { /* ignore */ }
      syncCareLabel();
    });
  }

  if (navBtn && headerMenu) {
    navBtn.addEventListener('click', function () {
      var open = headerMenu.classList.toggle('is-open');
      navBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.isComposing || ev.keyCode === 229) return;
      if (ev.key === 'Escape' && headerMenu.classList.contains('is-open')) {
        headerMenu.classList.remove('is-open');
        navBtn.setAttribute('aria-expanded', 'false');
        navBtn.focus();
      }
    });
  }

  syncThemeLabel();
  syncCareLabel();
})();
