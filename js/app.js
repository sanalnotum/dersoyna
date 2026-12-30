/**
 * Kar Zirvesi Matematik 3D — Ana Uygulama Denetleyicisi (v2)
 * - Profesyonel Matematik Yazım Motoru (MathFmt) entegrasyonu
 * - Kişisel isimler olmadan Kış Sporu Tarzı/Takımı + Canlı 3D Vitrin Önizlemesi
 * - Mobil & PC tam oyun içi kontrol (Duraklat, Devam, Yeniden Başla, Senaryo Değiştir, Ana Sayfa)
 * - Dikey telefonlar için dokun-yakınlaştır (Zoom) SVG diyagramları
 */
(function () {
  const KZ = window.KarZirvesi;
  const fmt = (text) => KZ.MathFmt.format(text);
  const STORAGE_KEY = 'kar_zirvesi_3d_progress_v2';
  const GUIDE_SEEN_KEY = 'kar_zirvesi_3d_guide_seen_v2';

  const LEVEL_KEY = 'kar_zirvesi_3d_level_v3';

  const SCENARIO_ICONS = {
    ski: '⛷️',
    sled: '🛷',
    snowball: '❄️',
    climb: '🧗'
  };

  function loadLevel() {
    try {
      const v = localStorage.getItem(LEVEL_KEY);
      if (v === 'middle' || v === 'high') return v;
    } catch (e) {}
    return 'middle';
  }

  const state = {
    currentView: 'home',
    activeLevel: loadLevel(),
    selectedGrade: null,
    selectedTopicIds: new Set(),
    studyIndex: 0,
    hideExamplesSol: false,
    scenarioId: 'ski',
    styleId: 'simsek',
    targetQuestions: 8,
    questionPool: [],
    currentQuestion: null,
    sessionAnswered: 0,
    sessionCorrect: 0,
    topicStats: {},
    pausedFromQuiz: false,
    deferredInstallPrompt: null,
    progress: loadProgress()
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { totalSolved: 0, totalCorrect: 0, bestScore: 0, gradeBest: {} };
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress)); } catch (e) {}
  }

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    let el = document.querySelector('.toast-msg');
    if (el) el.remove();
    el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function openSvgZoom(svgHtml) {
    if (!svgHtml) return;
    $('zoom-body').innerHTML = svgHtml;
    $('zoom-modal').classList.remove('hidden');
  }

  // ============================================================
  // EKRAN GEÇİŞLERİ
  // ============================================================
  function showView(viewName) {
    state.currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = $(`view-${viewName}`);
    if (target) target.classList.add('active');

    const isPlaying = viewName === 'playing';
    $('top-bar').classList.toggle('hidden', isPlaying);
    $('app-shell').classList.toggle('hidden', isPlaying);
    $('game-hud').classList.toggle('hidden', !isPlaying);
    document.body.classList.toggle('playing-3d', isPlaying);

    if (viewName === 'setup') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      KZ.Game3D.showPreview(state.scenarioId, state.styleId);
      KZ.Audio.setMusicMode('menu');
    } else if (!isPlaying) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (KZ.Game3D.getMode() !== 'backdrop') {
        KZ.Game3D.stopToBackdrop();
      }
      KZ.Audio.setMusicMode('menu');
    }
  }

  // ============================================================
  // 1. ANA SAYFA (KADEME & SINIF SEÇİMİ — ORTAOKUL 5-8 / LİSE 9-12)
  // ============================================================
  function setActiveLevel(lvl) {
    state.activeLevel = lvl === 'high' ? 'high' : 'middle';
    try { localStorage.setItem(LEVEL_KEY, state.activeLevel); } catch (e) {}
    renderHome();
  }

  function renderHome() {
    const tabMid = $('tab-level-middle');
    const tabHigh = $('tab-level-high');
    if (tabMid && tabHigh) {
      const isHigh = state.activeLevel === 'high';
      tabMid.classList.toggle('active', !isHigh);
      tabMid.setAttribute('aria-selected', String(!isHigh));
      tabHigh.classList.toggle('active', isHigh);
      tabHigh.setAttribute('aria-selected', String(isHigh));
    }

    const grid = $('grade-grid');
    grid.innerHTML = '';

    const GRADE_THEMES = {
      5: { grad: 'linear-gradient(145deg, #0ea5e9 0%, #0369a1 100%)', edge: '#075985', short: 'Maarif Modeli' },
      6: { grad: 'linear-gradient(145deg, #10b981 0%, #047857 100%)', edge: '#065f46', short: 'Maarif Modeli' },
      7: { grad: 'linear-gradient(145deg, #f59e0b 0%, #c2410c 100%)', edge: '#9a3412', short: 'Maarif Modeli' },
      8: { grad: 'linear-gradient(145deg, #f43f5e 0%, #be123c 100%)', edge: '#881337', short: 'LGS Müfredatı' },
      9: { grad: 'linear-gradient(145deg, #6366f1 0%, #3730a3 100%)', edge: '#312e81', short: 'Maarif · Ortak' },
      10: { grad: 'linear-gradient(145deg, #14b8a6 0%, #0f766e 100%)', edge: '#115e59', short: 'Maarif Modeli' },
      11: { grad: 'linear-gradient(145deg, #f97316 0%, #c2410c 100%)', edge: '#9a3412', short: 'Maarif Modeli' },
      12: { grad: 'linear-gradient(145deg, #ec4899 0%, #9d174d 100%)', edge: '#831843', short: 'YKS / AYT' }
    };

    const gradesToShow = state.activeLevel === 'high' ? [9, 10, 11, 12] : [5, 6, 7, 8];

    gradesToShow.forEach((g) => {
      const data = KZ.Curriculum[g];
      if (!data) return;
      const theme = GRADE_THEMES[g];
      const qCount = data.topics.reduce((acc, t) => acc + t.questions.length, 0);
      const best = state.progress.gradeBest[g] || 0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'grade-card';
      btn.id = `btn-grade-${g}`;
      btn.style.setProperty('--card-grad', theme.grad);
      btn.style.setProperty('--card-edge', theme.edge);
      btn.innerHTML = `
        <div class="grade-card-top">
          <span class="grade-num-badge">${g}. Sınıf</span>
          <span class="grade-go-arrow">▶</span>
        </div>
        <span class="grade-model">${theme.short}</span>
        <span class="grade-meta">${data.topics.length} Konu · ${qCount} Soru</span>
        <span class="grade-progress">${best > 0 ? `🏆 Rekor: ${best}` : '✨ 2. Yazılı Hazırlık'}</span>
      `;
      btn.addEventListener('click', () => {
        KZ.Audio.unlock();
        KZ.Audio.sfx.click();
        selectGrade(g);
      });
      grid.appendChild(btn);
    });

    const statsEl = $('home-stats-summary');
    if (state.progress.totalSolved > 0) {
      const acc = Math.round((state.progress.totalCorrect / state.progress.totalSolved) * 100);
      statsEl.textContent = `🏅 Çözülen: ${state.progress.totalSolved} Soru (%${acc} Başarı) · Rekor: ${state.progress.bestScore}`;
    } else {
      statsEl.textContent = '320 Yazılı Sorusu · 120 Çözümlü Örnek';
    }
  }

  function selectGrade(g) {
    state.selectedGrade = g;
    state.activeLevel = g >= 9 ? 'high' : 'middle';
    const data = KZ.Curriculum[g];
    state.selectedTopicIds = new Set(data.topics.map((t) => t.id));
    renderTopics();
    showView('topics');
  }

  // ============================================================
  // 2. KONU SEÇİMİ EKRANI
  // ============================================================
  function renderTopics() {
    const data = KZ.Curriculum[state.selectedGrade];
    $('topics-model-tag').textContent = `${data.modelBadge} · ${data.examTitle}`;
    $('topics-heading').textContent = `${data.title} — Konu Seçimi`;

    const list = $('topic-list');
    list.innerHTML = '';

    data.topics.forEach((topic) => {
      const isSelected = state.selectedTopicIds.has(topic.id);
      const item = document.createElement('div');
      item.className = `topic-item ${isSelected ? 'selected' : ''}`;
      item.setAttribute('role', 'checkbox');
      item.setAttribute('aria-checked', String(isSelected));
      item.tabIndex = 0;

      const codes = topic.outcomes.map((o) => o.split(' ')[0]).join(', ');
      item.innerHTML = `
        <span class="topic-check">${isSelected ? '✓' : ''}</span>
        <div>
          <span class="topic-theme">${topic.theme}</span>
          <span class="topic-title">${topic.title}</span>
          <span class="topic-codes">${codes} · ${topic.workedExamples.length} Çözümlü Örnek · ${topic.questions.length} Soru</span>
        </div>
      `;

      const toggle = () => {
        KZ.Audio.sfx.click();
        if (state.selectedTopicIds.has(topic.id)) state.selectedTopicIds.delete(topic.id);
        else state.selectedTopicIds.add(topic.id);
        renderTopics();
      };

      item.addEventListener('click', toggle);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
      list.appendChild(item);
    });

    $('selected-count-badge').textContent = `${state.selectedTopicIds.size} / ${data.topics.length} konu seçili`;
  }

  function getSelectedTopics() {
    const data = KZ.Curriculum[state.selectedGrade];
    return data.topics.filter((t) => state.selectedTopicIds.has(t.id));
  }

  // ============================================================
  // 3. GÖRSELLİ ÇALIŞMA EKRANI (Profesyonel Ders Notları + Matematik Yazımı)
  // ============================================================
  function openStudyHub(initialTopicId = null) {
    const selected = getSelectedTopics();
    if (!selected.length) {
      showToast('Lütfen çalışmak için en az 1 konu seç!');
      return;
    }
    state.studyIndex = 0;
    state.hideExamplesSol = false;
    if (initialTopicId) {
      const idx = selected.findIndex((t) => t.id === initialTopicId);
      if (idx >= 0) state.studyIndex = idx;
    }
    renderStudyHub();
    showView('study');
  }

  function renderStudyHub() {
    const data = KZ.Curriculum[state.selectedGrade];
    const selected = getSelectedTopics();
    if (state.studyIndex >= selected.length) state.studyIndex = 0;
    const topic = selected[state.studyIndex];

    $('study-grade-tag').textContent = `${data.title} · ${data.modelBadge}`;
    $('study-heading').textContent = topic.title;

    const tabsEl = $('study-tabs');
    tabsEl.innerHTML = '';
    selected.forEach((t, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `study-tab ${idx === state.studyIndex ? 'active' : ''}`;
      btn.textContent = `${idx + 1}. ${t.title}`;
      btn.addEventListener('click', () => {
        KZ.Audio.sfx.click();
        state.studyIndex = idx;
        renderStudyHub();
      });
      tabsEl.appendChild(btn);
    });

    const svgHtml = KZ.Visuals.getTopicSvg(topic.id);

    $('study-content').innerHTML = `
      <div class="study-section-box">
        <h3>🎯 MEB Resmi Öğrenme Çıktıları / Kazanımlar</h3>
        <ul class="outcome-list">
          ${topic.outcomes.map((o) => `<li>${fmt(o)}</li>`).join('')}
        </ul>
      </div>

      <div class="study-section-box">
        <h3>📐 Konu Özeti ve Görsel Şema</h3>
        <p style="margin:0 0 10px; line-height:1.65; color:#334155;">${fmt(topic.summary)}</p>
        ${svgHtml ? `
          <div class="visual-frame" id="study-svg-frame" title="Yakınlaştırmak için dokun">
            ${svgHtml}
            <div class="zoom-hint-badge">🔍 Şekli büyütmek için üzerine dokun</div>
          </div>
        ` : ''}
      </div>

      <div class="study-section-box">
        <h3>⭐ Altın Ders Notları</h3>
        <ul class="notes-list">
          ${topic.notes.map((n) => `<li>${fmt(n)}</li>`).join('')}
        </ul>
      </div>

      ${topic.pitfalls && topic.pitfalls.length ? `
      <div class="study-section-box">
        <h3>⚠️ Yazılıda Sık Yapılan Hatalar (Tuzaklara Dikkat!)</h3>
        <ul class="pitfall-list">
          ${topic.pitfalls.map((p) => `<li>${fmt(p)}</li>`).join('')}
        </ul>
      </div>` : ''}

      <div class="study-section-box">
        <h3>🧮 Formüller ve Kurallar</h3>
        <div class="formula-grid">
          ${topic.formulas.map((f) => `
            <div class="formula-card">
              <span class="formula-label">${f.label}</span>
              <div class="formula-expr">${fmt(f.expr)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="study-section-box">
        <div class="study-box-head">
          <h3>✍️ Adım Adım Çözümlü Yazılı Örnekleri (${topic.workedExamples.length} Örnek)</h3>
          <button id="btn-toggle-sols" class="btn-secondary-sm" type="button">
            ${state.hideExamplesSol ? '👁️ Çözümleri Göster' : '🙈 Çözümleri Gizle (Kendin Dene)'}
          </button>
        </div>
        ${topic.workedExamples.map((ex, i) => `
          <div class="example-card">
            <p class="example-q">Örnek ${i + 1}: ${fmt(ex.q)}</p>
            <div class="example-sol-wrap ${state.hideExamplesSol ? 'hidden-sol' : ''}">
              <ol class="example-steps">
                ${ex.steps.map((s) => `<li>${fmt(s)}</li>`).join('')}
              </ol>
              <div class="example-answer">✓ Sonuç: ${fmt(ex.answer)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    const svgFrame = $('study-svg-frame');
    if (svgFrame) {
      svgFrame.addEventListener('click', () => openSvgZoom(svgHtml));
    }

    const solToggle = $('btn-toggle-sols');
    if (solToggle) {
      solToggle.addEventListener('click', () => {
        KZ.Audio.sfx.click();
        state.hideExamplesSol = !state.hideExamplesSol;
        renderStudyHub();
      });
    }

    $('btn-study-prev').disabled = state.studyIndex === 0;
    $('btn-study-next').disabled = state.studyIndex >= selected.length - 1;
  }

  // ============================================================
  // 4. 3D OYUN HAZIRLIK EKRANI (Tarz/Takım Seçimi + Canlı 3D Vitrin)
  // ============================================================
  function openGameSetup() {
    const selected = getSelectedTopics();
    if (!selected.length) {
      showToast('Lütfen yarışmak için en az 1 konu seç!');
      return;
    }
    const data = KZ.Curriculum[state.selectedGrade];
    $('setup-topic-summary').textContent = `${data.title} · ${selected.length} Konu Seçili`;
    renderSetupCards();
    showView('setup');
  }

  function updatePreviewLabel() {
    const st = KZ.Game3D.STYLES[state.styleId];
    const sc = KZ.Game3D.SCENARIOS[state.scenarioId];
    $('preview-active-label').textContent = `${st.icon} ${st.name} · ${sc.name}`;
  }

  function renderSetupCards() {
    const scenGrid = $('scenario-grid');
    scenGrid.innerHTML = '';
    Object.values(KZ.Game3D.SCENARIOS).forEach((sc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `scenario-card ${state.scenarioId === sc.id ? 'selected' : ''}`;
      btn.innerHTML = `
        <span class="scenario-icon">${SCENARIO_ICONS[sc.id] || '❄️'}</span>
        <strong>${sc.name}</strong>
        <p>${sc.desc}</p>
      `;
      btn.addEventListener('click', () => {
        KZ.Audio.sfx.click();
        state.scenarioId = sc.id;
        renderSetupCards();
        KZ.Game3D.showPreview(state.scenarioId, state.styleId);
      });
      scenGrid.appendChild(btn);
    });

    const styleGrid = $('style-grid');
    styleGrid.innerHTML = '';
    Object.values(KZ.Game3D.STYLES).forEach((st) => {
      const hex = '#' + st.jacket.toString(16).padStart(6, '0');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `char-card ${state.styleId === st.id ? 'selected' : ''}`;
      btn.innerHTML = `
        <div class="char-swatch" style="background:${hex};">${st.icon}</div>
        <strong>${st.name}</strong>
        <span>${st.tag}</span>
      `;
      btn.addEventListener('click', () => {
        KZ.Audio.sfx.click();
        state.styleId = st.id;
        renderSetupCards();
        KZ.Game3D.showPreview(state.scenarioId, state.styleId);
      });
      styleGrid.appendChild(btn);
    });

    document.querySelectorAll('.length-btn').forEach((b) => {
      b.classList.toggle('selected', Number(b.dataset.count) === state.targetQuestions);
    });

    updatePreviewLabel();
  }

  // ============================================================
  // 5. CANLI 3D OYUN VE SORU KAPISI DÖNGÜSÜ
  // ============================================================
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuestionPool() {
    const selected = getSelectedTopics();
    const pool = [];
    selected.forEach((t) => {
      t.questions.forEach((q) => {
        pool.push({ ...q, topicId: t.id, topicTitle: t.title });
      });
    });
    return shuffle(pool);
  }

  function launch3DGame() {
    KZ.Audio.unlock();
    KZ.Audio.sfx.boost();

    state.questionPool = buildQuestionPool();
    state.sessionAnswered = 0;
    state.sessionCorrect = 0;
    state.topicStats = {};
    state.pausedFromQuiz = false;

    const sc = KZ.Game3D.SCENARIOS[state.scenarioId];
    $('btn-touch-action').textContent = sc.actionLabel;
    $('hud-dist-lbl').textContent = state.scenarioId === 'climb' ? 'İRTİFA' : 'MESAFE';

    showView('playing');
    KZ.Audio.setMusicMode('action');
    KZ.Game3D.startGame(state.scenarioId, state.styleId, state.targetQuestions);
  }

  function updateHud(info) {
    $('hud-score').textContent = info.score;
    $('hud-dist').textContent = `${info.distance} m`;
    $('hud-q-progress').textContent = `${info.questionsAnswered}/${info.targetQuestions}`;
    $('hud-hearts').textContent = '❤️'.repeat(info.hearts) + '🤍'.repeat(Math.max(0, 3 - info.hearts));

    const comboEl = $('hud-combo');
    if (info.combo >= 2) {
      comboEl.textContent = `🔥 x${info.combo}`;
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }

    const bannerEl = $('hud-banner');
    if (info.boostActive) {
      bannerEl.textContent = '⚡ TURBO HIZ & BUZ KALKANI AKTİF!';
      bannerEl.classList.remove('hidden');
    } else if (info.shieldActive) {
      bannerEl.textContent = '🛡️ BUZ KALKANI AKTİF!';
      bannerEl.classList.remove('hidden');
    } else {
      bannerEl.classList.add('hidden');
    }
  }

  function openQuestionGate() {
    if (!state.questionPool.length) state.questionPool = buildQuestionPool();
    const q = state.questionPool.pop();
    state.currentQuestion = q;

    KZ.Audio.setMusicMode('quiz');

    $('quiz-topic-badge').textContent = q.topicTitle;
    $('quiz-step-badge').textContent = `Soru ${state.sessionAnswered + 1} / ${state.targetQuestions}`;
    $('quiz-q-text').innerHTML = fmt(q.q);

    const visEl = $('quiz-visual');
    if (q.visual) {
      const qSvg = KZ.Visuals.renderQuestionVisual(q.visual);
      visEl.innerHTML = `${qSvg}<div class="zoom-hint-badge">🔍 Şekli büyütmek için dokun</div>`;
      visEl.classList.remove('hidden');
      visEl.onclick = () => openSvgZoom(qSvg);
    } else {
      visEl.innerHTML = '';
      visEl.classList.add('hidden');
      visEl.onclick = null;
    }

    $('quiz-hint-box').classList.add('hidden');
    $('quiz-hint-box').innerHTML = `💡 <strong>İpucu:</strong> ${fmt(q.hint)}`;
    $('btn-quiz-hint').classList.remove('hidden');
    $('quiz-feedback').classList.add('hidden');

    const optsEl = $('quiz-options');
    optsEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.innerHTML = `<span class="opt-letter">${letters[idx]}</span><span>${fmt(optText)}</span>`;
      btn.addEventListener('click', () => handleAnswer(idx, btn));
      optsEl.appendChild(btn);
    });

    $('quiz-modal').classList.remove('hidden');
  }

  function handleAnswer(chosenIdx, btnEl) {
    const q = state.currentQuestion;
    const isCorrect = chosenIdx === q.answer;
    const allBtns = Array.from(document.querySelectorAll('#quiz-options .quiz-opt'));
    allBtns.forEach((b) => (b.disabled = true));

    allBtns[q.answer].classList.add('correct');
    if (!isCorrect) {
      btnEl.classList.add('wrong');
      KZ.Audio.sfx.wrong();
    } else {
      KZ.Audio.sfx.correct();
    }

    state.sessionAnswered++;
    if (isCorrect) state.sessionCorrect++;

    if (!state.topicStats[q.topicId]) {
      state.topicStats[q.topicId] = { title: q.topicTitle, ok: 0, total: 0 };
    }
    state.topicStats[q.topicId].total++;
    if (isCorrect) state.topicStats[q.topicId].ok++;

    state.progress.totalSolved++;
    if (isCorrect) state.progress.totalCorrect++;
    saveProgress();

    const fbTitle = $('quiz-feedback-title');
    fbTitle.className = `feedback-title ${isCorrect ? 'ok' : 'no'}`;
    fbTitle.textContent = isCorrect
      ? '🎉 Harika! Doğru Cevap — Turbo Hız + Buz Kalkanı Kazandın!'
      : '❄️ Yanlış Cevap — Çözümü İnceleyip Devam Et!';

    $('quiz-feedback-explain').innerHTML = `📝 <strong>Çözüm:</strong> ${fmt(q.explain)}`;
    $('quiz-feedback').classList.remove('hidden');
    $('btn-quiz-hint').classList.add('hidden');
    $('btn-quiz-continue').dataset.correct = isCorrect ? '1' : '0';
  }

  function continueAfterQuiz() {
    const isCorrect = $('btn-quiz-continue').dataset.correct === '1';
    $('quiz-modal').classList.add('hidden');
    KZ.Audio.setMusicMode('action');
    KZ.Game3D.onQuizResult(isCorrect);
  }

  function showResults(summary) {
    KZ.Audio.setMusicMode('menu');
    const acc = state.sessionAnswered > 0
      ? Math.round((state.sessionCorrect / state.sessionAnswered) * 100)
      : 0;

    if (summary.score > state.progress.bestScore) state.progress.bestScore = summary.score;
    const prevGradeBest = state.progress.gradeBest[state.selectedGrade] || 0;
    if (summary.score > prevGradeBest) state.progress.gradeBest[state.selectedGrade] = summary.score;
    saveProgress();

    const stars = acc >= 85 && summary.won ? 3 : acc >= 55 ? 2 : 1;
    $('result-trophy').textContent = summary.won ? '🏆' : '⛷️';
    $('result-title').textContent = summary.won ? 'Zirveye Ulaştın, Şampiyon!' : 'Harika Bir Yazılı Provasıydı!';
    $('result-stars').textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);

    $('res-score').textContent = summary.score;
    $('res-accuracy').textContent = `%${acc}`;
    $('res-dist').textContent = `${summary.distance} m`;
    $('res-correct').textContent = `${state.sessionCorrect}/${state.sessionAnswered}`;

    const bdEl = $('result-topic-breakdown');
    bdEl.innerHTML = '';
    let weakestTopicId = null;
    let weakestRatio = 2;

    Object.entries(state.topicStats).forEach(([tid, st]) => {
      const ratio = st.ok / st.total;
      if (ratio < weakestRatio) { weakestRatio = ratio; weakestTopicId = tid; }
      const row = document.createElement('div');
      row.className = 'breakdown-row';
      row.innerHTML = `
        <span>${st.title}</span>
        <span class="breakdown-pill ${ratio >= 0.7 ? 'good' : 'warn'}">${st.ok}/${st.total} Doğru</span>
      `;
      bdEl.appendChild(row);
    });

    $('btn-res-study').dataset.weakTopic = weakestTopicId || '';
    $('result-modal').classList.remove('hidden');
  }

  // ============================================================
  // KLAVYE VE DOKUNMATİK KONTROLLER
  // ============================================================
  function bindInputs() {
    window.addEventListener('keydown', (e) => {
      if (!$('zoom-modal').classList.contains('hidden')) {
        if (e.key === 'Escape') $('zoom-modal').classList.add('hidden');
        return;
      }
      if (state.currentView !== 'playing') return;
      if (!$('quiz-modal').classList.contains('hidden')) {
        if (e.key === 'Enter' && !$('quiz-feedback').classList.contains('hidden')) {
          continueAfterQuiz();
        } else if (e.key === 'Escape') {
          openPauseModal(true);
        }
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault(); KZ.Game3D.moveLeft();
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault(); KZ.Game3D.moveRight();
      } else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault(); KZ.Game3D.actionPrimary();
      } else if (e.key === 'Escape') {
        togglePauseModal();
      }
    });

    let touchStartX = 0, touchStartY = 0;
    const canvasWrap = $('canvas-3d');
    canvasWrap.addEventListener('touchstart', (e) => {
      if (state.currentView !== 'playing' || KZ.Game3D.getMode() !== 'playing') return;
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    canvasWrap.addEventListener('touchend', (e) => {
      if (state.currentView !== 'playing' || KZ.Game3D.getMode() !== 'playing') return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) KZ.Game3D.moveLeft();
        else KZ.Game3D.moveRight();
      } else if (dy < -30 || (Math.abs(dx) < 16 && Math.abs(dy) < 16)) {
        KZ.Game3D.actionPrimary();
      }
    }, { passive: true });

    $('btn-touch-left').addEventListener('pointerdown', (e) => { e.preventDefault(); KZ.Game3D.moveLeft(); });
    $('btn-touch-right').addEventListener('pointerdown', (e) => { e.preventDefault(); KZ.Game3D.moveRight(); });
    $('btn-touch-action').addEventListener('pointerdown', (e) => { e.preventDefault(); KZ.Game3D.actionPrimary(); });
  }

  function openPauseModal(fromQuiz = false) {
    state.pausedFromQuiz = fromQuiz;
    if (fromQuiz) $('quiz-modal').classList.add('hidden');
    $('pause-modal').classList.remove('hidden');
    KZ.Game3D.setPaused(true);
  }

  function resumeFromPause() {
    $('pause-modal').classList.add('hidden');
    if (state.pausedFromQuiz) {
      state.pausedFromQuiz = false;
      $('quiz-modal').classList.remove('hidden');
    } else {
      KZ.Game3D.setPaused(false);
    }
  }

  function togglePauseModal() {
    const pm = $('pause-modal');
    if (pm.classList.contains('hidden')) openPauseModal(false);
    else resumeFromPause();
  }

  // ============================================================
  // PWA VE ÇEVRİMDIŞI SERVICE WORKER
  // ============================================================
  function initPWA() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
    });

    const handleInstallClick = async () => {
      KZ.Audio.sfx.click();
      if (state.deferredInstallPrompt) {
        state.deferredInstallPrompt.prompt();
        const choice = await state.deferredInstallPrompt.userChoice;
        state.deferredInstallPrompt = null;
        if (choice.outcome === 'accepted') showToast('🎉 Uygulama ana ekranına eklendi!');
      } else {
        $('install-modal').classList.remove('hidden');
      }
    };

    $('btn-install-pwa').addEventListener('click', handleInstallClick);
    if ($('btn-home-install')) $('btn-home-install').addEventListener('click', handleInstallClick);

    $('btn-close-install').addEventListener('click', () => $('install-modal').classList.add('hidden'));
  }

  function syncAudioButtons() {
    const mOn = KZ.Audio.isMusicOn();
    const sOn = KZ.Audio.isSfxOn();
    $('btn-toggle-music').classList.toggle('muted', !mOn);
    $('btn-toggle-sfx').classList.toggle('muted', !sOn);
    $('btn-hud-music').textContent = mOn ? '🎵' : '🔇';
    $('btn-hud-sfx').textContent = sOn ? '🔊' : '🔈';
  }

  function openGuideModal() { $('guide-modal').classList.remove('hidden'); }
  function closeGuideModal() {
    $('guide-modal').classList.add('hidden');
    try { localStorage.setItem(GUIDE_SEEN_KEY, '1'); } catch (e) {}
  }

  function init() {
    KZ.Game3D.init($('canvas-3d'), {
      onHud: updateHud,
      onGateTrigger: openQuestionGate,
      onFinish: showResults
    });

    renderHome();
    bindInputs();
    initPWA();
    syncAudioButtons();

    const unlockOnce = () => {
      KZ.Audio.unlock();
      KZ.Audio.setMusicMode(state.currentView === 'playing' ? 'action' : 'menu');
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce, { passive: true });

    // Üst bar ve kademe sekme butonları
    $('btn-brand-home').addEventListener('click', () => { KZ.Audio.sfx.click(); renderHome(); showView('home'); });
    if ($('tab-level-middle')) {
      $('tab-level-middle').addEventListener('click', () => { KZ.Audio.unlock(); KZ.Audio.sfx.click(); setActiveLevel('middle'); });
    }
    if ($('tab-level-high')) {
      $('tab-level-high').addEventListener('click', () => { KZ.Audio.unlock(); KZ.Audio.sfx.click(); setActiveLevel('high'); });
    }
    $('btn-open-guide').addEventListener('click', () => { KZ.Audio.sfx.click(); openGuideModal(); });
    $('btn-full-guide-inline').addEventListener('click', () => { KZ.Audio.sfx.click(); openGuideModal(); });
    $('btn-close-guide-x').addEventListener('click', closeGuideModal);
    $('btn-guide-ok').addEventListener('click', () => { KZ.Audio.unlock(); KZ.Audio.sfx.click(); closeGuideModal(); });

    $('btn-toggle-music').addEventListener('click', () => { KZ.Audio.unlock(); KZ.Audio.toggleMusic(); syncAudioButtons(); });
    $('btn-hud-music').addEventListener('click', () => { KZ.Audio.unlock(); KZ.Audio.toggleMusic(); syncAudioButtons(); });
    $('btn-toggle-sfx').addEventListener('click', () => { KZ.Audio.unlock(); KZ.Audio.toggleSfx(); syncAudioButtons(); });
    $('btn-hud-sfx').addEventListener('click', () => { KZ.Audio.unlock(); KZ.Audio.toggleSfx(); syncAudioButtons(); });

    // Zoom modal kapatma
    $('btn-close-zoom').addEventListener('click', () => $('zoom-modal').classList.add('hidden'));
    $('zoom-modal').addEventListener('click', (e) => {
      if (e.target === $('zoom-modal')) $('zoom-modal').classList.add('hidden');
    });

    // Konu seçimi butonları
    $('btn-back-home').addEventListener('click', () => { KZ.Audio.sfx.click(); renderHome(); showView('home'); });
    $('btn-select-all').addEventListener('click', () => {
      KZ.Audio.sfx.click();
      state.selectedTopicIds = new Set(KZ.Curriculum[state.selectedGrade].topics.map((t) => t.id));
      renderTopics();
    });
    $('btn-clear-all').addEventListener('click', () => { KZ.Audio.sfx.click(); state.selectedTopicIds.clear(); renderTopics(); });
    $('btn-go-study').addEventListener('click', () => { KZ.Audio.sfx.click(); openStudyHub(); });
    $('btn-go-setup').addEventListener('click', () => { KZ.Audio.sfx.click(); openGameSetup(); });

    // Çalışma ekranı butonları
    $('btn-study-back').addEventListener('click', () => { KZ.Audio.sfx.click(); showView('topics'); });
    $('btn-study-to-game').addEventListener('click', () => { KZ.Audio.sfx.click(); openGameSetup(); });
    $('btn-study-play-bottom').addEventListener('click', () => { KZ.Audio.sfx.click(); openGameSetup(); });
    $('btn-study-prev').addEventListener('click', () => {
      if (state.studyIndex > 0) { KZ.Audio.sfx.click(); state.studyIndex--; renderStudyHub(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    });
    $('btn-study-next').addEventListener('click', () => {
      const selected = getSelectedTopics();
      if (state.studyIndex < selected.length - 1) { KZ.Audio.sfx.click(); state.studyIndex++; renderStudyHub(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    });

    // Oyun kurulum ekranı
    $('btn-setup-back').addEventListener('click', () => { KZ.Audio.sfx.click(); showView('topics'); });
    $('btn-setup-study').addEventListener('click', () => { KZ.Audio.sfx.click(); openStudyHub(); });
    $('btn-launch-3d').addEventListener('click', launch3DGame);
    document.querySelectorAll('.length-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        KZ.Audio.sfx.click();
        state.targetQuestions = Number(btn.dataset.count);
        renderSetupCards();
      });
    });

    // Soru, Duraklat, Çıkış & Sonuç modalları
    $('btn-quiz-hint').addEventListener('click', () => { KZ.Audio.sfx.click(); $('quiz-hint-box').classList.remove('hidden'); });
    $('btn-quiz-continue').addEventListener('click', continueAfterQuiz);
    $('btn-quiz-menu').addEventListener('click', () => { KZ.Audio.sfx.click(); openPauseModal(true); });

    $('btn-hud-pause').addEventListener('click', () => { KZ.Audio.sfx.click(); togglePauseModal(); });
    $('btn-hud-home').addEventListener('click', () => { KZ.Audio.sfx.click(); openPauseModal(false); });
    $('btn-resume-game').addEventListener('click', () => { KZ.Audio.sfx.click(); resumeFromPause(); });
    $('btn-restart-game').addEventListener('click', () => {
      $('pause-modal').classList.add('hidden');
      $('quiz-modal').classList.add('hidden');
      launch3DGame();
    });
    $('btn-pause-setup').addEventListener('click', () => {
      $('pause-modal').classList.add('hidden');
      $('quiz-modal').classList.add('hidden');
      openGameSetup();
    });
    $('btn-pause-study').addEventListener('click', () => {
      $('pause-modal').classList.add('hidden');
      $('quiz-modal').classList.add('hidden');
      openStudyHub();
    });
    $('btn-quit-game').addEventListener('click', () => {
      $('pause-modal').classList.add('hidden');
      $('quiz-modal').classList.add('hidden');
      renderHome();
      showView('home');
    });

    $('btn-replay').addEventListener('click', () => { $('result-modal').classList.add('hidden'); launch3DGame(); });
    $('btn-res-study').addEventListener('click', () => {
      const weak = $('btn-res-study').dataset.weakTopic;
      $('result-modal').classList.add('hidden');
      openStudyHub(weak || null);
    });
    $('btn-res-home').addEventListener('click', () => { $('result-modal').classList.add('hidden'); renderHome(); showView('home'); });

    let seen = false;
    try { seen = localStorage.getItem(GUIDE_SEEN_KEY) === '1'; } catch (e) {}
    if (!seen) openGuideModal();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
