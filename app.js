(function () {
  'use strict';

  var D = window.APP_DATA;
  var QS = D.questions;
  var EXPS = D.experiments;
  var RULES = D.rules;
  var KEY = 'exp-dent-mcq-v1';

  var state = {
    view: 'quiz',
    answers: {},   // { questionArrayIndex: chosenOriginalOptionIndex }
    revealed: {},  // { questionArrayIndex: true }
    order: [],
    perm: {},      // { questionArrayIndex: [original option indexes in display order] }
    cur: 0,
    filter: 'all'
  };

  var el = {
    tabQuiz: document.getElementById('tabQuiz'),
    tabRules: document.getElementById('tabRules'),
    tabExp: document.getElementById('tabExp'),
    tabMistakes: document.getElementById('tabMistakes'),
    badge: document.getElementById('mistakeBadge'),
    counter: document.getElementById('counter'),
    answered: document.getElementById('answeredCount'),
    progress: document.getElementById('progressFill'),
    quizView: document.getElementById('quizView'),
    qChip: document.getElementById('qChip'),
    qLec: document.getElementById('qLec'),
    qDerived: document.getElementById('qDerived'),
    qText: document.getElementById('qText'),
    options: document.getElementById('options'),
    feedback: document.getElementById('feedback'),
    explainBtn: document.getElementById('explainBtn'),
    explainBox: document.getElementById('explainBox'),
    explainAns: document.getElementById('explainAns'),
    explainText: document.getElementById('explainText'),
    rulesView: document.getElementById('rulesView'),
    rulesList: document.getElementById('rulesList'),
    expView: document.getElementById('expView'),
    expList: document.getElementById('expList'),
    mistakesView: document.getElementById('mistakesView'),
    mistakesSummary: document.getElementById('mistakesSummary'),
    mistakeFilters: document.getElementById('mistakeFilters'),
    mistakesList: document.getElementById('mistakesList'),
    navbar: document.getElementById('navbar'),
    prev: document.getElementById('prevBtn'),
    next: document.getElementById('nextBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    aboutBtn: document.getElementById('aboutBtn'),
    clearBtn: document.getElementById('clearBtn'),
    clearModal: document.getElementById('clearModal'),
    cancelClear: document.getElementById('cancelClear'),
    confirmClear: document.getElementById('confirmClear'),
    aboutModal: document.getElementById('aboutModal'),
    aboutClose: document.getElementById('aboutClose')
  };

  /* ---------------- storage ---------------- */

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var o = JSON.parse(raw);
      if (o && typeof o === 'object') {
        state.answers = o.answers || {};
        state.revealed = o.revealed || {};
      }
    } catch (e) { /* ignore corrupt storage */ }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ answers: state.answers, revealed: state.revealed }));
    } catch (e) { /* storage full or blocked */ }
  }

  /* ---------------- shuffle ---------------- */

  function shuffled(arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function newShuffle() {
    state.order = shuffled(QS.map(function (q, i) { return i; }));
    state.perm = {};
    QS.forEach(function (q, i) { state.perm[i] = shuffled([0, 1, 2, 3]); });
    state.cur = 0;
  }

  function reshuffleQuestion(i) {
    state.perm[i] = shuffled([0, 1, 2, 3]);
  }

  /* ---------------- helpers ---------------- */

  function label(i) { return 'ABCD'.charAt(i) + ')'; }
  function expById(id) {
    for (var i = 0; i < EXPS.length; i++) { if (EXPS[i].id === id) return EXPS[i]; }
    return null;
  }
  function answeredCount() {
    var n = 0, k;
    for (k in state.answers) { if (Object.prototype.hasOwnProperty.call(state.answers, k)) n++; }
    return n;
  }
  function correctCount() {
    var n = 0, k;
    for (k in state.answers) {
      if (!Object.prototype.hasOwnProperty.call(state.answers, k)) continue;
      if (state.answers[k] === QS[+k].a) n++;
    }
    return n;
  }
  function wrongList() {
    var out = [], k;
    for (k in state.answers) {
      if (!Object.prototype.hasOwnProperty.call(state.answers, k)) continue;
      if (state.answers[k] !== QS[+k].a) out.push(+k);
    }
    out.sort(function (a, b) { return a - b; });
    return out;
  }
  function isAnswered(i) { return state.answers[i] !== undefined && state.answers[i] !== null; }
  function isRevealed(i) { return !!state.revealed[i]; }

  function terms(html) {
    return String(html).replace(/\[\[([^|\]]+)\|((?:[^\]]|\](?!\]))+)\]\]/g, function (m, a, b) {
      return '<button type="button" class="term" data-def="' + encodeURIComponent(b) + '">' + a + '</button>';
    });
  }

  /* ---------------- views ---------------- */

  function showView(v) {
    state.view = v;
    el.quizView.hidden = v !== 'quiz';
    el.rulesView.hidden = v !== 'rules';
    el.expView.hidden = v !== 'exp';
    el.mistakesView.hidden = v !== 'mistakes';
    el.navbar.hidden = v !== 'quiz';
    document.body.classList.toggle('no-nav', v !== 'quiz');
    [el.tabQuiz, el.tabRules, el.tabExp, el.tabMistakes].forEach(function (t) {
      t.classList.remove('is-active');
    });
    if (v === 'quiz') el.tabQuiz.classList.add('is-active');
    if (v === 'rules') el.tabRules.classList.add('is-active');
    if (v === 'exp') el.tabExp.classList.add('is-active');
    if (v === 'mistakes') el.tabMistakes.classList.add('is-active');
    if (v === 'mistakes') renderMistakes();
    if (v === 'rules') renderRules();
    if (v === 'exp') renderExps();
    window.scrollTo(0, 0);
  }

  function renderMeta() {
    var total = QS.length, ans = answeredCount(), ok = correctCount(), no = wrongList().length;
    el.badge.textContent = String(no);
    el.progress.style.width = (total ? Math.round(ans / total * 100) : 0) + '%';
    if (state.view === 'quiz') {
      el.counter.textContent = 'سؤال ' + (state.cur + 1) + ' من ' + total;
    } else if (state.view === 'mistakes') {
      el.counter.textContent = 'الأخطاء: ' + no;
    } else if (state.view === 'rules') {
      el.counter.textContent = 'بصمجة: ' + RULES.length + ' قاعدة';
    } else {
      el.counter.textContent = 'التجارب: ' + EXPS.length;
    }
    el.answered.textContent = 'مُجاب ' + ans + '/' + total + ' · صح ' + ok + ' · غلط ' + no;
  }

  function renderQuiz() {
    var i = state.order[state.cur];
    if (i === undefined) { newShuffle(); i = state.order[state.cur]; }
    var q = QS[i];
    var exp = expById(q.e);

    el.qChip.textContent = 'Q' + q.n;
    el.qLec.textContent = exp ? ('التجربة ' + exp.num + ' · ' + exp.ar) : '';
    el.qLec.style.direction = 'rtl';
    el.qDerived.hidden = !q.d;

    el.qText.textContent = q.q;

    var chosen = state.answers[i];
    var answered = isAnswered(i);
    var perm = state.perm[i] || [0, 1, 2, 3];

    el.options.innerHTML = '';
    perm.forEach(function (orig, pos) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt';
      b.setAttribute('data-orig', String(orig));
      b.innerHTML = '<span class="ol">' + label(pos) + '</span><span class="ot">' +
        q.o[orig].replace(/</g, '&lt;') + '</span>';
      if (answered) {
        b.disabled = true;
        if (orig === q.a) b.classList.add('correct');
        else if (orig === chosen) b.classList.add('wrong');
        else b.classList.add('dim');
      }
      b.addEventListener('click', function () { answer(i, orig); });
      el.options.appendChild(b);
    });

    el.feedback.className = 'feedback';
    if (!answered) {
      el.feedback.textContent = '';
    } else if (chosen === q.a) {
      el.feedback.className = 'feedback ok';
      el.feedback.textContent = 'صح ✔';
    } else {
      el.feedback.className = 'feedback no';
      el.feedback.textContent = 'غلط ✘ — الإجابة الصح: ' + label(perm.indexOf(q.a)) + ' ' + q.o[q.a];
    }

    el.explainBtn.disabled = false;
    el.explainBtn.textContent = isRevealed(i) ? 'إخفاء الشرح' : 'الشرح';
    renderExplain(i);

    el.prev.disabled = state.cur === 0;
    el.next.disabled = state.cur >= QS.length - 1;
    el.next.textContent = state.cur >= QS.length - 1 ? 'آخر سؤال' : 'التالي';
    renderMeta();
  }

  function explanationMarkup(html) {
    var source = String(html || '');
    // Future explanations can supply their own explicit step markup.
    if (/class=["'][^"']*\bexplain-steps\b/.test(source)) return source;

    // Present existing text as one step per sentence without changing its wording.
    var steps = source.split(/(?<=[.!?؟])(?=\s+[\u0600-\u06FF])/u);
    return '<div class="explain-steps">' + steps.map(function (step) {
      return '<div class="explain-step">' + step.replace(/class="en"/g, 'class="en explain-equation"') + '</div>';
    }).join('') + '</div>';
  }

  function renderExplain(i) {
    var q = QS[i];
    if (!isRevealed(i)) {
      el.explainBox.hidden = true;
      return;
    }
    el.explainBox.hidden = false;
    var perm = state.perm[i] || [0, 1, 2, 3];
    el.explainAns.textContent = label(perm.indexOf(q.a)) + ' ' + q.o[q.a];
    el.explainText.innerHTML = explanationMarkup(q.x);
  }

  function answer(i, orig) {
    if (isAnswered(i)) return;
    state.answers[i] = orig;
    var q = QS[i];
    if (orig !== q.a) {
      state.revealed[i] = true;   // wrong answer → explanation appears automatically
    }
    save();
    renderQuiz();
    if (orig !== q.a) {
      // keep the explanation in view on small screens
      setTimeout(function () {
        if (el.explainBox && !el.explainBox.hidden) {
          el.explainBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      }, 60);
    }
  }

  function toggleExplain() {
    var i = state.order[state.cur];
    state.revealed[i] = !state.revealed[i];
    save();
    el.explainBtn.textContent = isRevealed(i) ? 'إخفاء الشرح' : 'الشرح';
    renderExplain(i);
  }

  function go(delta) {
    var n = state.cur + delta;
    if (n < 0 || n >= QS.length) return;
    state.cur = n;
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function jumpTo(arrIndex) {
    var pos = state.order.indexOf(arrIndex);
    if (pos === -1) { newShuffle(); pos = state.order.indexOf(arrIndex); }
    if (pos === -1) return;
    state.cur = pos;
    showView('quiz');
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function resolveAnswer(arrIndex) {
    delete state.answers[arrIndex];
    delete state.revealed[arrIndex];
    reshuffleQuestion(arrIndex);
    save();
    jumpTo(arrIndex);
  }

  /* ---------------- rules ---------------- */

  function renderRules() {
    if (el.rulesList.childElementCount) return;
    var html = '';
    RULES.forEach(function (r, idx) {
      var refs = r.q.map(function (n) { return '<button type="button" class="qref" data-n="' + n + '">Q' + n + '</button>'; }).join('');
      html += '<div class="rule">' +
        '<div class="rule-key"><span class="rule-num">' + (idx + 1) + '</span>' +
        '<span class="key-en">' + r.k + '</span></div>' +
        '<div class="rule-ans"><span class="ans-label">اختار</span> ' + r.a + '</div>' +
        '<div class="rule-txt">' + r.t + '</div>' +
        '<div class="rule-qs">' + refs + '</div></div>';
    });
    el.rulesList.innerHTML = html;
    el.rulesList.addEventListener('click', function (ev) {
      var t = ev.target.closest ? ev.target.closest('.qref') : null;
      if (!t) return;
      var n = t.getAttribute('data-n');
      for (var i = 0; i < QS.length; i++) {
        if (String(QS[i].n) === String(n)) { jumpTo(i); return; }
      }
    });
  }

  /* ---------------- experiments ---------------- */

  function renderExps() {
    if (el.expList.childElementCount) return;
    var html = '';
    EXPS.forEach(function (e) {
      html += '<div class="exp" data-id="' + e.id + '">' +
        '<button type="button" class="exp-head" aria-expanded="false">' +
          '<span class="exp-num">' + e.num + '</span>' +
          '<span class="exp-titles"><span class="exp-ar">' + e.ar + '</span><br><span class="exp-en">' + e.en + '</span></span>' +
        '</button>' +
        '<div class="exp-body" hidden>' +
          '<div class="exp-sec"><h3>الهدف</h3><p>' + terms(e.goal) + '</p></div>' +
          '<div class="exp-sec"><h3>الفكرة</h3><p>' + terms(e.idea) + '</p></div>' +
          '<div class="exp-sec"><h3>القانون</h3><p>' + terms(e.law) + '</p></div>' +
          '<div class="exp-sec"><h3>اللي بنقيسه</h3><p>' + terms(e.measure) + '</p></div>' +
          '<div class="exp-sec"><h3>الاستنتاج والنتائج</h3><p>' + terms(e.result) + '</p></div>' +
          (e.note ? '<div class="exp-sec exp-note"><h3>ملاحظة امتحان</h3><p>' + terms(e.note) + '</p></div>' : '') +
        '</div></div>';
    });
    el.expList.innerHTML = html;

    el.expList.addEventListener('click', function (ev) {
      var term = ev.target.closest ? ev.target.closest('.term') : null;
      if (term) {
        var next = term.nextElementSibling;
        if (next && next.classList && next.classList.contains('defbox')) {
          next.hidden = !next.hidden;
          return;
        }
        var box = document.createElement('span');
        box.className = 'defbox';
        box.textContent = decodeURIComponent(term.getAttribute('data-def') || '');
        term.parentNode.insertBefore(box, term.nextSibling);
        return;
      }
      var head = ev.target.closest ? ev.target.closest('.exp-head') : null;
      if (!head) return;
      var card = head.parentNode;
      var body = card.querySelector('.exp-body');
      var open = card.classList.toggle('is-open');
      body.hidden = !open;
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------------- mistakes ---------------- */

  function renderMistakes() {
    var wrong = wrongList();
    el.mistakesSummary.textContent = wrong.length
      ? (wrong.length + ' سؤال غلط من ' + QS.length + ' — اضغط «حلّه تاني» تحلّه من جديد.')
      : 'مفيش أخطاء لحد الآن.';

    // filters
    var counts = { all: wrong.length };
    EXPS.forEach(function (e) { counts[e.id] = 0; });
    wrong.forEach(function (i) { counts[QS[i].e] = (counts[QS[i].e] || 0) + 1; });
    var chips = '<button type="button" class="chip' + (state.filter === 'all' ? ' is-active' : '') + '" data-f="all">الكل (' + counts.all + ')</button>';
    EXPS.forEach(function (e) {
      if (!counts[e.id]) return;
      chips += '<button type="button" class="chip' + (state.filter === e.id ? ' is-active' : '') + '" data-f="' + e.id + '">' + e.num + '. ' + e.ar + ' (' + counts[e.id] + ')</button>';
    });
    el.mistakeFilters.innerHTML = wrong.length ? chips : '';

    var list = wrong.filter(function (i) { return state.filter === 'all' || QS[i].e === state.filter; });
    if (!list.length) {
      el.mistakesList.innerHTML = '<p class="empty">' + (wrong.length ? 'مفيش أخطاء في القسم ده.' : 'ابدأ تحل الأسئلة، وأي سؤال تغلط فيه هيتسجل هنا بإجابتك والصح والشرح.') + '</p>';
      renderMeta();
      return;
    }
    var html = '';
    list.forEach(function (i) {
      var q = QS[i], exp = expById(q.e), chosen = state.answers[i];
      html += '<div class="m-card"><div class="m-body">' +
        '<div class="m-title">Q' + q.n + ' · التجربة ' + exp.num + ' · ' + exp.ar + '</div>' +
        '<div class="m-q">' + q.q.replace(/</g, '&lt;') + '</div>' +
        '<div class="m-chosen">إجابتك: ' + q.o[chosen] + '</div>' +
        '<div class="m-right">الصح: ' + q.o[q.a] + '</div>' +
        '<div class="m-exp">' + q.x + '</div>' +
        '<button type="button" class="m-jump" data-i="' + i + '">حلّه تاني</button>' +
        '</div></div>';
    });
    el.mistakesList.innerHTML = html;
    renderMeta();
  }

  /* ---------------- wiring ---------------- */

  el.tabQuiz.addEventListener('click', function () { showView('quiz'); });
  el.tabRules.addEventListener('click', function () { showView('rules'); });
  el.tabExp.addEventListener('click', function () { showView('exp'); });
  el.tabMistakes.addEventListener('click', function () { showView('mistakes'); });
  el.prev.addEventListener('click', function () { go(-1); });
  el.next.addEventListener('click', function () { go(1); });
  el.explainBtn.addEventListener('click', toggleExplain);
  el.shuffleBtn.addEventListener('click', function () {
    newShuffle();
    renderQuiz();
    window.scrollTo(0, 0);
  });

  el.mistakeFilters.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('.chip') : null;
    if (!t) return;
    state.filter = t.getAttribute('data-f');
    renderMistakes();
  });
  el.mistakesList.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('.m-jump') : null;
    if (!t) return;
    resolveAnswer(+t.getAttribute('data-i'));
  });

  el.aboutBtn.addEventListener('click', function () {
    el.aboutModal.hidden = false;
    document.body.classList.add('is-locked');
  });
  el.aboutClose.addEventListener('click', function () {
    el.aboutModal.hidden = true;
    document.body.classList.remove('is-locked');
  });
  el.clearBtn.addEventListener('click', function () {
    el.clearModal.hidden = false;
    document.body.classList.add('is-locked');
  });
  el.cancelClear.addEventListener('click', function () {
    el.clearModal.hidden = true;
    document.body.classList.remove('is-locked');
  });
  el.confirmClear.addEventListener('click', function () {
    state.answers = {};
    state.revealed = {};
    save();
    el.clearModal.hidden = true;
    document.body.classList.remove('is-locked');
    newShuffle();
    showView('quiz');
    renderQuiz();
  });

  // keyboard (desktop)
  document.addEventListener('keydown', function (ev) {
    if (state.view !== 'quiz') return;
    if (ev.key === 'ArrowLeft') go(1);
    if (ev.key === 'ArrowRight') go(-1);
  });

  /* ---------------- boot ---------------- */

  load();
  newShuffle();
  showView('quiz');
  renderQuiz();
})();
