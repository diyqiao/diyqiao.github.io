(function () {
  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DATA_EL = document.getElementById('siteLabData');
  var LAB = null;
  if (DATA_EL) {
    try { LAB = JSON.parse(DATA_EL.textContent || '{}'); } catch { LAB = null; }
  }
  var LANG = (LAB && LAB.lang) || (function () {
    var l = (root.lang || '').toLowerCase();
    if (l.indexOf('ja') === 0) return 'ja';
    if (l.indexOf('en') === 0) return 'en';
    return 'zh';
  })();

  var UI = {
    zh: {
      allCount: function (n, tot) { return '当前显示 ' + n + ' / ' + tot + ' 个案例'; },
      empty: '没找到匹配案例，请换个关键词或清空筛选。',
      reset: '清空筛选',
      opensource: '开源项目',
      nda: '客户案例',
      problem: '遇到的问题',
      solution: '实际做法',
      outcomes: '交付结果',
      flow: '系统流程',
      delivery: '参考工期',
      costRatio: '交付内容',
      stack: '用到技术',
      viewRepo: '看 GitHub 源码',
      estimateLike: '按这类需求估周期',
      close: '关闭',
      clickLayer: '选择 L1–L4 查看各层交付内容',
      viewCases: '看相关案例',
      axisHint: '点图中圆点或按钮查看各方向案例',
      radarAria: '六个方向的项目积累分布图',
      radarCount: function (c) { return '公开案例 ' + c + ' 项'; },
      badgeFmt: function (n) { return '已选 ' + n + ' 个模块 · 含源码与自动检查'; },
      protoSub: '可运行核心原型',
      fullSub: '含联调与部署',
      protoBarText: function (d) { return '第 1–' + d + ' 天 · 原型验证'; },
      fullBarText: function (d) { return '第 1–' + d + ' 天 · 完整上线'; },
      deliverablesVal: '交付内容：完整源码、部署文档与自动检查脚本',
      copied: '已复制需求清单，可以直接粘贴发邮件。',
      copyFail: '复制失败，请手动选中下面的内容复制。',
      copyEmail: '已复制邮箱：qiaoyifeng@agent.qq.com',
      pickOne: '请至少选 1 个模块。',
      cmdPlaceholder: '搜案例，或输入 whoami / stack / cases / audit / timeline / theme / contact…',
      cmdEmpty: '没找到匹配项，试试输入 whoami、stack、audit 或案例关键词。',
      cmdPages: '页面',
      cmdActions: '快捷查询',
      cmdCases: '案例',
      briefTitle: '【乔一峰 · Jason 需求清单】',
      briefMods: '选定模块：',
      briefTier: '版本范围：',
      briefLang: '支持语言：',
      briefProto: function (d) { return '核心原型：约 ' + d + ' 天'; },
      briefDays: '完整周期：约 ',
      daysUnit: ' 天',
      mailSubject: 'AI 项目咨询｜Jason Qiao 周期评估',
      themeSwitched: '已切换浅色或深色。'
    },
    en: {
      allCount: function (n, tot) { return 'Showing ' + n + ' of ' + tot + ' cases'; },
      empty: 'No matching cases found. Try another keyword or clear filters.',
      reset: 'Clear filters',
      opensource: 'Open Source',
      nda: 'Client Case',
      problem: 'Problem',
      solution: 'Approach',
      outcomes: 'Results',
      flow: 'How It Works',
      delivery: 'Timeline',
      costRatio: 'Deliverables',
      stack: 'Stack',
      viewRepo: 'View GitHub Repo',
      estimateLike: 'Estimate Timeline',
      close: 'Close',
      clickLayer: 'Click L1–L4 to see how each layer works',
      viewCases: 'See related cases',
      axisHint: 'Click any point or button to view cases',
      radarAria: 'Project focus across six areas',
      radarCount: function (c) { return c + ' public cases'; },
      badgeFmt: function (n) { return n + (n === 1 ? ' module' : ' modules') + ' selected · Source & checks included'; },
      protoSub: 'Working core prototype',
      fullSub: 'Integration & deploy',
      protoBarText: function (d) { return 'Days 1–' + d + ' · Prototype'; },
      fullBarText: function (d) { return 'Days 1–' + d + ' · Full Launch'; },
      deliverablesVal: 'Deliverables: Full source, deployment docs, and automated checks',
      copied: 'Brief copied to clipboard.',
      copyFail: 'Copy failed—please copy the text manually.',
      copyEmail: 'Copied email: qiaoyifeng@agent.qq.com',
      pickOne: 'Pick at least 1 module.',
      cmdPlaceholder: 'Search cases or type whoami / stack / cases / audit / timeline / theme…',
      cmdEmpty: 'No match. Try whoami, stack, audit, or a case keyword.',
      cmdPages: 'Pages',
      cmdActions: 'Quick Info',
      cmdCases: 'Cases',
      briefTitle: '[Jason Qiao — Project Brief]',
      briefMods: 'Modules: ',
      briefTier: 'Version: ',
      briefLang: 'Languages: ',
      briefProto: function (d) { return 'Core prototype: ~' + d + ' days'; },
      briefDays: 'Full timeline: ~',
      daysUnit: ' days',
      mailSubject: 'Project Inquiry (Jason Qiao Timeline Estimator)',
      themeSwitched: 'Light or dark mode toggled.'
    },
    ja: {
      allCount: function (n, tot) { return tot + ' 件中 ' + n + ' 件を表示'; },
      empty: '該当する事例がありません。条件をクリアしてください。',
      reset: '条件をクリア',
      opensource: 'OSS 公開',
      nda: '導入事例',
      problem: '課題',
      solution: '対応内容',
      outcomes: '結果',
      flow: '処理の流れ',
      delivery: '期間目安',
      costRatio: '納品内容',
      stack: '使用技術',
      viewRepo: 'GitHub で見る',
      estimateLike: '期間を試算する',
      close: '閉じる',
      clickLayer: 'L1〜L4 を選んで各層の作業内容を確認',
      viewCases: '関連事例を見る',
      axisHint: '点かボタンを押して各分野の件数を確認',
      radarAria: '6 分野の公開事例分布',
      radarCount: function (c) { return '公開事例 ' + c + ' 件'; },
      badgeFmt: function (n) { return n + ' モジュール選択・ソース・自動検査付き'; },
      protoSub: '動作する主要試作',
      fullSub: '結合テスト・公開含む',
      protoBarText: function (d) { return '1〜' + d + ' 日目・試作'; },
      fullBarText: function (d) { return '1〜' + d + ' 日目・本番公開'; },
      deliverablesVal: '納品内容：ソースコード・運用資料・自動検査一式',
      copied: '要件メモをコピーしました。',
      copyFail: 'コピーに失敗しました。手動で選択してください。',
      copyEmail: 'メールをコピーしました：qiaoyifeng@agent.qq.com',
      pickOne: 'モジュールを 1 つ以上選んでください。',
      cmdPlaceholder: '事例検索、または whoami / stack / cases / audit / timeline / theme…',
      cmdEmpty: '一致なし。whoami・stack・audit などをお試しください。',
      cmdPages: 'ページ',
      cmdActions: 'クイック確認',
      cmdCases: '事例',
      briefTitle: '【Jason Qiao ご相談メモ】',
      briefMods: '対象モジュール：',
      briefTier: '範囲：',
      briefLang: '対応言語：',
      briefProto: function (d) { return '試作フェーズ：約 ' + d + ' 日'; },
      briefDays: '本番公開まで：約 ',
      daysUnit: ' 日',
      mailSubject: 'AI 開発のご相談（期間試算）',
      themeSwitched: '配色を切り替えました。'
    }
  }[LANG];

  var PATH_PREFIX = LANG === 'ja' ? '/ja' : (LANG === 'en' ? '/en' : '');
  var PROJECTS_URL = PATH_PREFIX + '/projects.html';
  var SOLUTIONS_URL = PATH_PREFIX + '/solutions.html';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        onDone(true);
      }).catch(function () {
        fallbackCopy(text, onDone);
      });
      return;
    }
    fallbackCopy(text, onDone);
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      onDone(ok);
    } catch {
      onDone(false);
    }
  }

  // 3. Interactive 4-Layer Architecture Console
  function initArchInspector() {
    var consoles = document.querySelectorAll('[data-arch-console]');
    if (!consoles.length || !LAB || !Array.isArray(LAB.layers)) return;
    var layerMap = {};
    LAB.layers.forEach(function (ly) { layerMap[ly.id] = ly; });

    consoles.forEach(function (box) {
      var btns = box.querySelectorAll('[data-layer-btn]');
      var outCode = box.querySelector('[data-arch-code]');
      var outTitle = box.querySelector('[data-arch-title]');
      var outProto = box.querySelector('[data-arch-proto]');
      var outDesc = box.querySelector('[data-arch-desc]');
      var outKpi = box.querySelector('[data-arch-kpi]');
      var outLink = box.querySelector('[data-arch-link]');

      function select(id) {
        var ly = layerMap[id];
        if (!ly) return;
        btns.forEach(function (b) {
          var active = b.getAttribute('data-layer-btn') === id;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        if (outCode) outCode.textContent = ly.code;
        if (outTitle) outTitle.textContent = ly.title;
        if (outProto) outProto.textContent = ly.protocol;
        if (outDesc) outDesc.textContent = ly.detail;
        if (outKpi) outKpi.textContent = ly.kpi;
        if (outLink) {
          outLink.setAttribute('href', PROJECTS_URL + '?cat=' + encodeURIComponent(ly.category));
        }
      }

      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          select(b.getAttribute('data-layer-btn'));
        });
      });
      select('L4');
    });
  }

  // 4. Interactive 6-Axis Capability Radar
  function initSkillRadar() {
    var wraps = document.querySelectorAll('[data-radar]');
    if (!wraps.length || !LAB || !Array.isArray(LAB.radar)) return;
    var axes = LAB.radar;
    var n = axes.length;
    var cx = 180;
    var cy = 170;
    var radius = 112;

    function polar(idx, ratio) {
      var angle = -Math.PI / 2 + (idx * Math.PI * 2) / n;
      return {
        x: Math.round((cx + Math.cos(angle) * radius * ratio) * 10) / 10,
        y: Math.round((cy + Math.sin(angle) * radius * ratio) * 10) / 10
      };
    }

    wraps.forEach(function (wrap) {
      var svgHost = wrap.querySelector('[data-radar-svg]');
      var outLabel = wrap.querySelector('[data-radar-label]');
      var outScore = wrap.querySelector('[data-radar-score]');
      var outNote = wrap.querySelector('[data-radar-note]');
      var outLink = wrap.querySelector('[data-radar-link]');
      var pills = wrap.querySelectorAll('[data-radar-btn]');
      if (!svgHost) return;

      var rings = [0.33, 0.66, 1.0].map(function (lv) {
        var pts = axes.map(function (_, i) {
          var p = polar(i, lv);
          return p.x + ',' + p.y;
        }).join(' ');
        return '<polygon class="radar-ring" points="' + pts + '"/>';
      }).join('');

      var spokes = axes.map(function (_, i) {
        var p = polar(i, 1);
        return '<line class="radar-spoke" x1="' + cx + '" y1="' + cy + '" x2="' + p.x + '" y2="' + p.y + '"/>';
      }).join('');

      var areaPts = axes.map(function (ax, i) {
        var p = polar(i, ax.score / 100);
        return p.x + ',' + p.y;
      }).join(' ');

      var labels = axes.map(function (ax, i) {
        var p = polar(i, 1.24);
        var anchor = Math.abs(p.x - cx) < 18 ? 'middle' : (p.x > cx ? 'start' : 'end');
        return '<text class="radar-lbl" x="' + p.x + '" y="' + (p.y + 4) + '" text-anchor="' + anchor + '">' + esc(ax.label) + '</text>';
      }).join('');

      var dots = axes.map(function (ax, i) {
        var p = polar(i, ax.score / 100);
        return '<circle class="radar-dot" data-dot="' + esc(ax.id) + '" cx="' + p.x + '" cy="' + p.y + '" r="6"/>';
      }).join('');

      svgHost.innerHTML =
        '<svg viewBox="0 0 360 340" role="img" aria-label="' + esc(UI.radarAria) + '">' +
        rings + spokes +
        '<polygon class="radar-area" points="' + areaPts + '"/>' +
        dots + labels +
        '</svg>';

      function selectAxis(id) {
        var ax = null;
        axes.forEach(function (a) { if (a.id === id) ax = a; });
        if (!ax) return;
        svgHost.querySelectorAll('.radar-dot').forEach(function (d) {
          d.classList.toggle('is-active', d.getAttribute('data-dot') === id);
        });
        pills.forEach(function (b) {
          var active = b.getAttribute('data-radar-btn') === id;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        if (outLabel) outLabel.textContent = ax.label;
        if (outScore) outScore.textContent = UI.radarCount(ax.count);
        if (outNote) outNote.textContent = ax.note;
        if (outLink) outLink.setAttribute('href', PROJECTS_URL + '?cat=' + encodeURIComponent(ax.id));
      }

      svgHost.querySelectorAll('.radar-dot').forEach(function (d) {
        d.addEventListener('click', function () {
          selectAxis(d.getAttribute('data-dot'));
        });
      });
      pills.forEach(function (b) {
        b.addEventListener('click', function () {
          selectAxis(b.getAttribute('data-radar-btn'));
        });
      });
      selectAxis(axes[0].id);
    });
  }

  // 5. Architecture Blueprint Drawer (shared across Home preview & Projects vault)
  var drawerEl = document.getElementById('blueprintDrawer');
  var lastDrawerFocus = null;

  function renderFlowSvg(steps) {
    if (!Array.isArray(steps) || !steps.length) return '';
    var count = steps.length;
    var boxW = 148;
    var gap = 28;
    var totalW = count * boxW + (count - 1) * gap + 16;
    var parts = [];
    var mobileParts = [];
    for (var i = 0; i < count; i++) {
      var x = 8 + i * (boxW + gap);
      var num = '0' + (i + 1);
      parts.push(
        '<rect class="bp-node" x="' + x + '" y="14" width="' + boxW + '" height="54" rx="8"/>' +
        '<text class="bp-num" x="' + (x + 12) + '" y="34">' + num + '</text>' +
        '<text class="bp-txt" x="' + (x + 12) + '" y="54">' + esc(steps[i]) + '</text>'
      );
      if (i < count - 1) {
        var ax = x + boxW + 4;
        parts.push('<path class="bp-arrow" d="M' + ax + ' 41h20m-6-5l6 5-6 5" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>');
      }
      mobileParts.push(
        '<li class="bp-step">' +
        '<span class="bp-step-num">' + num + '</span>' +
        '<span class="bp-step-txt">' + esc(steps[i]) + '</span>' +
        '</li>'
      );
      if (i < count - 1) {
        mobileParts.push('<li class="bp-step-arrow" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M7 14l5 5 5-5"/></svg></li>');
      }
    }
    return '<div class="bp-flow-desktop"><svg class="bp-svg" viewBox="0 0 ' + totalW + ' 82" role="img" aria-label="' + esc(UI.flow) + '">' + parts.join('') + '</svg></div>' +
      '<ol class="bp-flow-mobile" aria-label="' + esc(UI.flow) + '">' + mobileParts.join('') + '</ol>';
  }

  function closeDrawer() {
    if (!drawerEl || !drawerEl.classList.contains('is-open')) return;
    drawerEl.classList.remove('is-open', 'is-dragging');
    var panel = drawerEl.querySelector('.bp-panel');
    if (panel) panel.style.transform = '';
    drawerEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-modal');
    if (lastDrawerFocus && typeof lastDrawerFocus.focus === 'function') {
      lastDrawerFocus.focus();
    }
    lastDrawerFocus = null;
  }

  function openDrawer(itemId) {
    if (!drawerEl || !LAB || !Array.isArray(LAB.items)) return;
    var item = null;
    LAB.items.forEach(function (it) { if (it.id === itemId) item = it; });
    if (!item) return;

    lastDrawerFocus = document.activeElement;
    var body = drawerEl.querySelector('#blueprintBody');
    var titleEl = drawerEl.querySelector('#blueprintTitle');
    var kindEl = drawerEl.querySelector('#blueprintKind');
    var repoBtn = drawerEl.querySelector('#blueprintRepo');
    var estBtn = drawerEl.querySelector('#blueprintEst');

    if (kindEl) kindEl.textContent = item.kind === 'opensource' ? UI.opensource : UI.nda;
    if (titleEl) titleEl.textContent = item.title;
    if (body) {
      var outcomesHtml = (item.outcomes || []).map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('');
      var stackHtml = (item.stack || []).map(function (s) { return '<span class="stack-chip">' + esc(s) + '</span>'; }).join('');
      body.innerHTML =
        '<p class="bp-tagline">' + esc(item.tagline) + '</p>' +
        '<div class="bp-stats">' +
        '<div><span>' + esc(UI.delivery) + '</span><strong>' + esc(item.delivery) + '</strong></div>' +
        '<div><span>' + esc(UI.costRatio) + '</span><strong>' + esc(item.cost_ratio) + '</strong></div>' +
        '</div>' +
        '<div class="bp-section"><h3>' + esc(UI.flow) + '</h3><div class="bp-flow-scroll">' + renderFlowSvg(item.flow) + '</div></div>' +
        '<div class="bp-grid">' +
        '<div class="bp-section"><h3>' + esc(UI.problem) + '</h3><p>' + esc(item.problem) + '</p></div>' +
        '<div class="bp-section"><h3>' + esc(UI.solution) + '</h3><p>' + esc(item.solution) + '</p></div>' +
        '</div>' +
        '<div class="bp-section"><h3>' + esc(UI.outcomes) + '</h3><ul class="bp-list">' + outcomesHtml + '</ul></div>' +
        '<div class="bp-section"><h3>' + esc(UI.stack) + '</h3><div class="stack-row">' + stackHtml + '</div></div>';
    }
    if (repoBtn) {
      if (item.repoUrl) {
        repoBtn.href = item.repoUrl;
        repoBtn.hidden = false;
      } else {
        repoBtn.hidden = true;
      }
    }
    if (estBtn) {
      estBtn.href = SOLUTIONS_URL + '?preset=' + encodeURIComponent(item.preset || 'agent') + '#estimator';
    }

    drawerEl.setAttribute('aria-hidden', 'false');
    drawerEl.classList.add('is-open');
    document.body.classList.add('has-modal');
    var closeBtn = drawerEl.querySelector('[data-drawer-close]');
    if (closeBtn) closeBtn.focus();
  }

  function initDrawer() {
    if (!drawerEl) return;
    drawerEl.querySelectorAll('[data-drawer-close]').forEach(function (el) {
      el.addEventListener('click', closeDrawer);
    });
    document.addEventListener('click', function (ev) {
      var trg = ev.target.closest('[data-open-case]');
      if (!trg) return;
      ev.preventDefault();
      openDrawer(trg.getAttribute('data-open-case'));
    });

    // Header-only drag to dismiss on mobile (direct transform, no lag)
    var panel = drawerEl.querySelector('.bp-panel');
    var handle = drawerEl.querySelector('.bp-header');
    if (panel && handle) {
      var dragging = false;
      var startY = 0;
      var deltaY = 0;
      handle.addEventListener('pointerdown', function (ev) {
        if (window.innerWidth > 780) return;
        if (ev.target.closest('button, a')) return;
        dragging = true;
        startY = ev.clientY;
        deltaY = 0;
        panel.classList.add('is-dragging');
        if (handle.setPointerCapture) handle.setPointerCapture(ev.pointerId);
      });
      handle.addEventListener('pointermove', function (ev) {
        if (!dragging) return;
        deltaY = Math.max(0, ev.clientY - startY);
        panel.style.transform = 'translateY(' + deltaY + 'px)';
      });
      handle.addEventListener('pointerup', function () {
        if (!dragging) return;
        dragging = false;
        panel.classList.remove('is-dragging');
        if (deltaY > 110) {
          closeDrawer();
        } else {
          panel.style.transform = '';
        }
      });
      handle.addEventListener('pointercancel', function () {
        dragging = false;
        panel.classList.remove('is-dragging');
        panel.style.transform = '';
      });
    }
  }

  // 6. Portfolio Vault Filtering & Instant Search
  function initPortfolioVault() {
    var vault = document.querySelector('[data-portfolio-vault]');
    if (!vault || !LAB || !Array.isArray(LAB.items)) return;

    var grid = vault.querySelector('[data-vault-grid]');
    var chips = vault.querySelectorAll('[data-cat-btn]');
    var search = vault.querySelector('[data-vault-search]');
    var countEl = vault.querySelector('[data-vault-count]');
    var emptyEl = vault.querySelector('[data-vault-empty]');
    var resetBtn = vault.querySelector('[data-vault-reset]');

    var cat = 'all';
    var q = '';
    try {
      var params = new URLSearchParams(window.location.search);
      var initCat = params.get('cat');
      if (initCat) cat = initCat;
    } catch { /* ignore */ }

    var catExists = false;
    chips.forEach(function (c) {
      if (c.getAttribute('data-cat-btn') === cat) catExists = true;
    });
    if (!catExists) cat = 'all';

    function render() {
      var cards = grid.querySelectorAll('[data-case-card]');
      var visible = 0;
      var needle = q.trim().toLowerCase();
      cards.forEach(function (card) {
        var c = card.getAttribute('data-cat');
        var hay = (card.getAttribute('data-search') || '').toLowerCase();
        var matchCat = cat === 'all' || c === cat;
        var matchQ = !needle || hay.indexOf(needle) !== -1;
        var show = matchCat && matchQ;
        card.hidden = !show;
        if (show) visible++;
      });
      chips.forEach(function (b) {
        var active = b.getAttribute('data-cat-btn') === cat;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (countEl) countEl.textContent = UI.allCount(visible, cards.length);
      if (emptyEl) emptyEl.hidden = visible > 0;
    }

    chips.forEach(function (b) {
      b.addEventListener('click', function () {
        cat = b.getAttribute('data-cat-btn');
        render();
      });
    });
    if (search) {
      search.addEventListener('input', function () {
        q = search.value || '';
        render();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        cat = 'all';
        q = '';
        if (search) search.value = '';
        render();
      });
    }
    render();
  }

  // 7. Interactive Scope & Timeline Estimator
  function initEstimator() {
    var host = document.querySelector('[data-estimator]');
    if (!host || !LAB || !LAB.estimator) return;

    var cfg = LAB.estimator;
    var selected = { agent: true };
    var tierId = 'prod';
    var langId = LANG === 'ja' ? '2' : (LANG === 'en' ? '2' : '1');

    try {
      var params = new URLSearchParams(window.location.search);
      var preset = params.get('preset');
      if (preset) {
        cfg.modules.forEach(function (m) {
          if (m.id === preset) {
            selected = {};
            selected[preset] = true;
          }
        });
      }
    } catch { /* ignore */ }

    var modBtns = host.querySelectorAll('[data-est-mod]');
    var tierBtns = host.querySelectorAll('[data-est-tier]');
    var langBtns = host.querySelectorAll('[data-est-lang]');
    var directVal = host.querySelector('[data-est-direct]');
    var directSubVal = host.querySelector('[data-est-direct-sub]');
    var directBarVal = host.querySelector('[data-est-direct-bar]');
    var agencyVal = host.querySelector('[data-est-agency]');
    var saveVal = host.querySelector('[data-est-save]');
    var daysVal = host.querySelector('[data-est-days]');
    var daysSubVal = host.querySelector('[data-est-days-sub]');
    var barDirect = host.querySelector('[data-bar-direct]');
    var barAgency = host.querySelector('[data-bar-agency]');
    var stackHost = host.querySelector('[data-est-stack]');
    var copyBtn = host.querySelector('[data-est-copy]');
    var mailLink = host.querySelector('[data-est-mail]');
    var toast = host.querySelector('[data-est-toast]');
    var latestBrief = '';

    function calc() {
      var mods = cfg.modules.filter(function (m) { return Boolean(selected[m.id]); });
      if (!mods.length) {
        if (toast) toast.textContent = UI.pickOne;
        return;
      }
      var tier = cfg.tiers.filter(function (t) { return t.id === tierId; })[0] || cfg.tiers[1];
      var lg = cfg.langs.filter(function (l) { return l.id === langId; })[0] || cfg.langs[0];

      var days = 0;
      var stacks = [];
      mods.forEach(function (m) {
        days += m.days;
        (m.stack || []).forEach(function (s) {
          if (stacks.indexOf(s) === -1) stacks.push(s);
        });
      });

      var multiFactor = mods.length >= 3 ? 0.86 : (mods.length === 2 ? 0.92 : 1.0);
      var estDays = Math.max(2, Math.round(days * tier.daysMult * multiFactor) + lg.daysAdd);
      var protoDays = Math.max(2, Math.min(estDays, Math.round(estDays * 0.35)));
      var protoPct = Math.max(20, Math.min(80, Math.round((protoDays / estDays) * 100)));

      if (directVal) directVal.textContent = protoDays + UI.daysUnit;
      if (directSubVal) directSubVal.textContent = UI.protoSub;
      if (daysVal) daysVal.textContent = estDays + UI.daysUnit;
      if (daysSubVal) daysSubVal.textContent = UI.fullSub;
      if (agencyVal) agencyVal.textContent = UI.protoBarText(protoDays);
      if (directBarVal) directBarVal.textContent = UI.fullBarText(estDays);
      if (saveVal) saveVal.textContent = UI.badgeFmt(mods.length);
      if (barAgency) barAgency.style.width = protoPct + '%';
      if (barDirect) barDirect.style.width = '100%';
      if (stackHost) {
        stackHost.innerHTML = stacks.slice(0, 10).map(function (s) {
          return '<span class="stack-chip">' + esc(s) + '</span>';
        }).join('');
      }

      modBtns.forEach(function (b) {
        var id = b.getAttribute('data-est-mod');
        var on = Boolean(selected[id]);
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      tierBtns.forEach(function (b) {
        var on = b.getAttribute('data-est-tier') === tierId;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      langBtns.forEach(function (b) {
        var on = b.getAttribute('data-est-lang') === langId;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });

      var modNames = mods.map(function (m) { return m.label; }).join(' + ');
      latestBrief = [
        UI.briefTitle,
        UI.briefMods + modNames,
        UI.briefTier + tier.label,
        UI.briefLang + lg.label,
        UI.briefProto(protoDays),
        UI.briefDays + estDays + UI.daysUnit,
        UI.deliverablesVal
      ].join('\n');

      if (mailLink) {
        mailLink.href = 'mailto:qiaoyifeng@agent.qq.com?subject=' + encodeURIComponent(UI.mailSubject) + '&body=' + encodeURIComponent(latestBrief);
      }
      if (toast && toast.textContent === UI.pickOne) toast.textContent = '';
    }

    modBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-est-mod');
        if (selected[id]) {
          var remaining = Object.keys(selected).filter(function (k) { return selected[k]; }).length;
          if (remaining <= 1) {
            if (toast) toast.textContent = UI.pickOne;
            return;
          }
          delete selected[id];
        } else {
          selected[id] = true;
        }
        calc();
      });
    });
    tierBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        tierId = b.getAttribute('data-est-tier');
        calc();
      });
    });
    langBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        langId = b.getAttribute('data-est-lang');
        calc();
      });
    });
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(latestBrief, function (ok) {
          if (toast) toast.textContent = ok ? UI.copied : UI.copyFail;
        });
      });
    }
    calc();
  }

  // 8. Global Command Palette (Ctrl+K / Cmd+K)
  var cmdEl = document.getElementById('cmdPalette');
  var lastCmdFocus = null;

  function closeCmd() {
    if (!cmdEl || !cmdEl.classList.contains('is-open')) return;
    cmdEl.classList.remove('is-open');
    cmdEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-modal');
    if (lastCmdFocus && typeof lastCmdFocus.focus === 'function') lastCmdFocus.focus();
    lastCmdFocus = null;
  }

  function initCommandPalette() {
    var toggle = document.getElementById('cmdToggle');
    if (!cmdEl || !LAB) return;

    var input = cmdEl.querySelector('#cmdInput');
    var list = cmdEl.querySelector('#cmdList');
    var output = cmdEl.querySelector('#cmdOutput');
    var activeIdx = 0;
    var entries = [];

    var pages = LANG === 'en' ? [
      { label: 'Home', href: '/en/' },
      { label: 'Solutions & Timeline', href: '/en/solutions.html#estimator' },
      { label: 'Cases (20)', href: '/en/projects.html' },
      { label: 'Personal AI', href: '/en/personal-ai.html' },
      { label: 'China / Bozhou AI Guide', href: '/en/china-ai.html' },
      { label: 'About & Contact', href: '/en/about.html' }
    ] : (LANG === 'ja' ? [
      { label: 'ホーム', href: '/ja/' },
      { label: '開発範囲・期間', href: '/ja/solutions.html#estimator' },
      { label: '事例 (20)', href: '/ja/projects.html' },
      { label: '概要・連絡先', href: '/ja/about.html' }
    ] : [
      { label: '首页', href: '/' },
      { label: '方案与周期', href: '/solutions.html#estimator' },
      { label: '案例（20 项）', href: '/projects.html' },
      { label: '个人 AI 搭建方式', href: '/personal-ai.html' },
      { label: '亳州 AI 怎么选', href: '/bozhou-ai.html' },
      { label: '关于和联系', href: '/about.html' }
    ]);

    var term = LAB.terminal || {};
    var commands = LANG === 'en' ? [
      { key: 'whoami', group: UI.cmdActions, label: 'whoami — About Jason Qiao', run: function () { output.textContent = term.whoami || ''; } },
      { key: 'stack', group: UI.cmdActions, label: 'stack — 4 Layers of Work', run: function () { output.textContent = term.stack || ''; } },
      { key: 'cases', group: UI.cmdActions, label: 'cases — Case Overview', run: function () { output.textContent = term.cases || ''; } },
      { key: 'audit', group: UI.cmdActions, label: 'audit — Site Check Status', run: function () { output.textContent = term.audit || ''; } },
      { key: 'timeline', group: UI.cmdActions, label: 'timeline — Timeline Estimator', run: function () { output.textContent = term.timeline || ''; window.location.href = SOLUTIONS_URL + '#estimator'; } },
      { key: 'contact', group: UI.cmdActions, label: 'contact — Copy Email', run: function () { copyText('qiaoyifeng@agent.qq.com', function () { output.textContent = UI.copyEmail; }); } },
      { key: 'theme', group: UI.cmdActions, label: 'theme — Switch Light / Dark', run: function () { var tbtn = document.getElementById('themeToggle'); if (tbtn) tbtn.click(); output.textContent = UI.themeSwitched; } }
    ] : (LANG === 'ja' ? [
      { key: 'whoami', group: UI.cmdActions, label: 'whoami — Jason Qiao 概要', run: function () { output.textContent = term.whoami || ''; } },
      { key: 'stack', group: UI.cmdActions, label: 'stack — 4 つの作業層', run: function () { output.textContent = term.stack || ''; } },
      { key: 'cases', group: UI.cmdActions, label: 'cases — 事例一覧の概要', run: function () { output.textContent = term.cases || ''; } },
      { key: 'audit', group: UI.cmdActions, label: 'audit — 公開前チェック状況', run: function () { output.textContent = term.audit || ''; } },
      { key: 'timeline', group: UI.cmdActions, label: 'timeline — 期間シミュレーション', run: function () { output.textContent = term.timeline || ''; window.location.href = SOLUTIONS_URL + '#estimator'; } },
      { key: 'contact', group: UI.cmdActions, label: 'contact — メールをコピー', run: function () { copyText('qiaoyifeng@agent.qq.com', function () { output.textContent = UI.copyEmail; }); } },
      { key: 'theme', group: UI.cmdActions, label: 'theme — ライト・ダーク切替', run: function () { var tbtn = document.getElementById('themeToggle'); if (tbtn) tbtn.click(); output.textContent = UI.themeSwitched; } }
    ] : [
      { key: 'whoami', group: UI.cmdActions, label: 'whoami — 个人简介（Jason）', run: function () { output.textContent = term.whoami || ''; } },
      { key: 'stack', group: UI.cmdActions, label: 'stack — 四层工作方式', run: function () { output.textContent = term.stack || ''; } },
      { key: 'cases', group: UI.cmdActions, label: 'cases — 公开案例概览', run: function () { output.textContent = term.cases || ''; } },
      { key: 'audit', group: UI.cmdActions, label: 'audit — 本站检查情况', run: function () { output.textContent = term.audit || ''; } },
      { key: 'timeline', group: UI.cmdActions, label: 'timeline — 交付周期与标准', run: function () { output.textContent = term.timeline || ''; window.location.href = SOLUTIONS_URL + '#estimator'; } },
      { key: 'contact', group: UI.cmdActions, label: 'contact — 复制邮箱', run: function () { copyText('qiaoyifeng@agent.qq.com', function () { output.textContent = UI.copyEmail; }); } },
      { key: 'theme', group: UI.cmdActions, label: 'theme — 切换浅色 / 深色', run: function () { var tbtn = document.getElementById('themeToggle'); if (tbtn) tbtn.click(); output.textContent = UI.themeSwitched; } }
    ]);

    function buildEntries(query) {
      var q = (query || '').trim().toLowerCase();
      var res = [];
      commands.forEach(function (c) {
        if (!q || c.key.indexOf(q) !== -1 || c.label.toLowerCase().indexOf(q) !== -1) res.push(c);
      });
      pages.forEach(function (p) {
        if (!q || p.label.toLowerCase().indexOf(q) !== -1 || p.href.toLowerCase().indexOf(q) !== -1) {
          res.push({ group: UI.cmdPages, label: p.label, run: function () { window.location.href = p.href; } });
        }
      });
      (LAB.items || []).forEach(function (it) {
        var hay = (it.title + ' ' + it.tagline + ' ' + (it.stack || []).join(' ')).toLowerCase();
        if (q && hay.indexOf(q) !== -1) {
          res.push({ group: UI.cmdCases, label: it.title, run: function () { closeCmd(); openDrawer(it.id); } });
        }
      });
      if (!q) {
        (LAB.items || []).slice(0, 4).forEach(function (it) {
          res.push({ group: UI.cmdCases, label: it.title, run: function () { closeCmd(); openDrawer(it.id); } });
        });
      }
      return res;
    }

    function renderList(query) {
      entries = buildEntries(query);
      activeIdx = 0;
      if (!entries.length) {
        list.innerHTML = '<div class="cmd-empty">' + esc(UI.cmdEmpty) + '</div>';
        return;
      }
      list.innerHTML = entries.map(function (ent, i) {
        return '<button type="button" class="cmd-item' + (i === 0 ? ' is-selected' : '') + '" data-cmd-idx="' + i + '">' +
          '<span class="cmd-group">' + esc(ent.group) + '</span>' +
          '<span class="cmd-label">' + esc(ent.label) + '</span>' +
          '</button>';
      }).join('');
      list.querySelectorAll('.cmd-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(btn.getAttribute('data-cmd-idx'), 10);
          if (entries[idx]) entries[idx].run();
        });
      });
    }

    function syncSelected() {
      list.querySelectorAll('.cmd-item').forEach(function (btn, idx) {
        btn.classList.toggle('is-selected', idx === activeIdx);
      });
    }

    function openCmd() {
      lastCmdFocus = document.activeElement;
      if (input) {
        input.placeholder = UI.cmdPlaceholder;
        input.value = '';
      }
      if (output) output.textContent = '';
      renderList('');
      cmdEl.setAttribute('aria-hidden', 'false');
      cmdEl.classList.add('is-open');
      document.body.classList.add('has-modal');
      if (input) input.focus();
    }

    if (toggle) toggle.addEventListener('click', openCmd);
    cmdEl.querySelectorAll('[data-cmd-close]').forEach(function (el) {
      el.addEventListener('click', closeCmd);
    });
    if (input) {
      input.addEventListener('input', function () { renderList(input.value); });
      input.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowDown' && entries.length) {
          ev.preventDefault();
          activeIdx = (activeIdx + 1) % entries.length;
          syncSelected();
        } else if (ev.key === 'ArrowUp' && entries.length) {
          ev.preventDefault();
          activeIdx = (activeIdx - 1 + entries.length) % entries.length;
          syncSelected();
        } else if (ev.key === 'Enter' && entries.length) {
          ev.preventDefault();
          entries[activeIdx].run();
        }
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.isComposing || ev.keyCode === 229) return;
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault();
        if (cmdEl.classList.contains('is-open')) closeCmd();
        else openCmd();
      } else if (ev.key === 'Escape') {
        if (cmdEl.classList.contains('is-open')) closeCmd();
        else if (drawerEl && drawerEl.classList.contains('is-open')) closeDrawer();
      }
    });
  }

  initArchInspector();
  initSkillRadar();
  initDrawer();
  initPortfolioVault();
  initEstimator();
  initCommandPalette();
})();
