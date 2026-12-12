/* TUGO.DEV V16: interactive portfolio visuals. */
(() => {
  'use strict';

  const projectSkills = {
    mind: ['react', 'ai'],
    sigma: ['node', 'websockets'],
    brat: ['css', 'javascript'],
    liquid: ['css'],
    weather: ['react', 'javascript'],
    thing: ['php', 'mysql']
  };
  const localeRefreshers = [];

  function setCopy(element, en, mn) {
    element.dataset.copyEn = en;
    element.dataset.copyMn = mn;
    element.textContent = document.documentElement.lang === 'mn' ? mn : en;
  }

  function addCopyElement(parent, tag, className, en, mn) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    setCopy(element, en, mn);
    parent.append(element);
    return element;
  }

  function applyLocale(locale) {
    const lang = locale === 'mn' ? 'mn' : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-copy-en]').forEach((element) => {
      element.textContent = element.dataset[lang === 'mn' ? 'copyMn' : 'copyEn'];
    });
    document.querySelectorAll('[data-aria-en]').forEach((element) => {
      element.setAttribute('aria-label', element.dataset[lang === 'mn' ? 'ariaMn' : 'ariaEn']);
    });
    localeRefreshers.forEach((refresh) => refresh(lang));
  }

  function addImpactMetric() {
    const metrics = document.querySelector('.impact-metrics');
    if (!metrics || metrics.querySelector('[data-v16-metric]')) return;
    const tile = document.createElement('span');
    tile.className = 'metric-tile glass-surface';
    tile.dataset.v16Metric = '';
    tile.style.setProperty('--metric-i', '3');
    tile.tabIndex = 0;
    tile.dataset.ariaEn = '60 percent growth in outreach';
    tile.dataset.ariaMn = 'Оролцогчдод хүрэх хүртээмж 60 хувиар өссөн';
    const value = document.createElement('b');
    value.textContent = '60%';
    tile.append(value);
    addCopyElement(tile, 'small', '', 'Outreach growth', 'Хүртээмжийн өсөлт');
    metrics.append(tile);
  }

  function addJourneyCaption() {
    const map = document.querySelector('.map-shell');
    const mapImage = map?.querySelector('.world-map');
    if (!map || !mapImage || map.querySelector('.journey-caption')) return;
    const caption = document.createElement('p');
    caption.className = 'journey-caption';
    const beacon = document.createElement('span');
    beacon.className = 'journey-beacon';
    beacon.setAttribute('aria-hidden', 'true');
    caption.append(beacon);
    addCopyElement(caption, 'span', '', 'Mongolia → Taiwan · Computer Science', 'Монгол Улс → Тайвань · Компьютерын шинжлэх ухаан');
    mapImage.before(caption);
  }

  function createDemoShell(projectId, title, titleMn, note, noteMn) {
    const section = document.createElement('section');
    section.className = 'project-demo';
    section.setAttribute('aria-labelledby', `demo-title-${projectId}`);
    const heading = document.createElement('div');
    heading.className = 'project-demo-heading';
    const titleElement = document.createElement('h4');
    titleElement.id = `demo-title-${projectId}`;
    setCopy(titleElement, title, titleMn);
    heading.append(titleElement);
    addCopyElement(heading, 'p', '', note, noteMn);
    section.append(heading);
    return section;
  }

  function addFlashcardDemo(article) {
    const demo = createDemoShell(
      'mind',
      'Try a sample flashcard',
      'Жишээ давтлагын картыг туршиж үзээрэй',
      'A local example; no study data is sent or saved.',
      'Орон нутгийн жишээ бөгөөд сургалтын мэдээлэл илгээхгүй, хадгалахгүй.'
    );
    const card = document.createElement('div');
    card.className = 'flashcard-demo';
    const prompt = document.createElement('p');
    prompt.className = 'flashcard-prompt';
    const answerButton = document.createElement('button');
    answerButton.className = 'demo-control';
    answerButton.type = 'button';
    answerButton.setAttribute('aria-expanded', 'false');
    let revealed = false;
    function refresh(locale) {
      setCopy(
        prompt,
        revealed ? 'HyperText Markup Language.' : 'What does HTML stand for?',
        revealed ? 'HyperText Markup Language.' : 'HTML гэдэг нь ямар үгийн товчлол вэ?'
      );
      setCopy(
        answerButton,
        revealed ? 'Show question' : 'Reveal answer',
        revealed ? 'Асуултыг харуулах' : 'Хариултыг харуулах'
      );
      answerButton.setAttribute('aria-expanded', String(revealed));
      answerButton.lang = locale;
    }
    answerButton.addEventListener('click', () => {
      revealed = !revealed;
      refresh(document.documentElement.lang);
    });
    refresh(document.documentElement.lang);
    card.append(prompt, answerButton);
    demo.append(card);
    article.querySelector('.project-trigger')?.after(demo);
    localeRefreshers.push(refresh);
  }

  function addTimerDemo(article) {
    const demo = createDemoShell(
      'sigma',
      'Run a focus timer',
      'Төвлөрөх таймер ажиллуулах',
      'A 25-minute timer on this page only; it does not sync.',
      'Зөвхөн энэ хуудсанд ажиллах 25 минутын таймер бөгөөд синк хийхгүй.'
    );
    const timer = document.createElement('div');
    timer.className = 'timer-demo';
    const output = document.createElement('output');
    output.className = 'timer-output';
    output.setAttribute('role', 'timer');
    output.setAttribute('aria-live', 'off');
    output.dataset.ariaEn = '25-minute focus timer';
    output.dataset.ariaMn = '25 минутын төвлөрөх таймер';
    const controls = document.createElement('div');
    controls.className = 'timer-controls';
    const buttons = {};
    [['start', 'Start', 'Эхлүүлэх'], ['pause', 'Pause', 'Түр зогсоох'], ['reset', 'Reset', 'Шинэчлэх']].forEach(([key, en, mn]) => {
      const button = document.createElement('button');
      button.className = 'demo-control';
      button.type = 'button';
      setCopy(button, en, mn);
      buttons[key] = button;
      controls.append(button);
    });
    let remaining = 25 * 60;
    let deadline = 0;
    let interval = 0;
    function render() {
      const minutes = Math.floor(remaining / 60).toString().padStart(2, '0');
      const seconds = (remaining % 60).toString().padStart(2, '0');
      output.textContent = `${minutes}:${seconds}`;
    }
    function stop() {
      if (interval) window.clearInterval(interval);
      interval = 0;
      remaining = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
      render();
    }
    buttons.start.addEventListener('click', () => {
      if (interval || remaining <= 0) return;
      deadline = performance.now() + remaining * 1000;
      interval = window.setInterval(() => {
        remaining = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
        render();
        if (remaining === 0) {
          window.clearInterval(interval);
          interval = 0;
        }
      }, 250);
    });
    buttons.pause.addEventListener('click', () => {
      if (interval) stop();
    });
    buttons.reset.addEventListener('click', () => {
      if (interval) window.clearInterval(interval);
      interval = 0;
      remaining = 25 * 60;
      render();
    });
    render();
    timer.append(output, controls);
    demo.append(timer);
    article.querySelector('.project-trigger')?.after(demo);
  }

  function addRankingDemo(article) {
    const demo = createDemoShell(
      'thing',
      'Try a sample ranking',
      'Жишээ эрэмбэлэлтийг туршиж үзээрэй',
      'Choose a sample option. Nothing is submitted or saved.',
      'Жишээ сонголт хийнэ үү. Юу ч илгээгдэхгүй, хадгалагдахгүй.'
    );
    const options = document.createElement('div');
    options.className = 'ranking-options';
    const status = document.createElement('p');
    status.className = 'demo-status';
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('role', 'status');
    const choices = [
      { en: 'Design', mn: 'Дизайн' },
      { en: 'Travel', mn: 'Аялал' },
      { en: 'Food', mn: 'Хоол' }
    ];
    let selected = -1;
    function refresh(locale) {
      Array.from(options.children).forEach((button, index) => {
        button.setAttribute('aria-pressed', String(index === selected));
      });
      if (selected < 0) {
        setCopy(status, 'Your selection will appear here.', 'Таны сонголт энд харагдана.');
      } else {
        const choice = choices[selected];
        setCopy(
          status,
          `Sample choice: ${choice.en}. Nothing was saved.`,
          `Жишээ сонголт: ${choice.mn}. Юу ч хадгалаагүй.`
        );
      }
      status.lang = locale;
    }
    choices.forEach((choice, index) => {
      const button = document.createElement('button');
      button.className = 'demo-choice';
      button.type = 'button';
      button.setAttribute('aria-pressed', 'false');
      setCopy(button, choice.en, choice.mn);
      button.addEventListener('click', () => {
        selected = index;
        refresh(document.documentElement.lang);
      });
      options.append(button);
    });
    refresh(document.documentElement.lang);
    demo.append(options, status);
    article.querySelector('.project-trigger')?.after(demo);
    localeRefreshers.push(refresh);
  }

  function setupConstellation() {
    const field = document.querySelector('.constellation-field');
    if (!field) return;
    const svg = field.querySelector('.constellation-lines');
    const projectNodes = Array.from(field.querySelectorAll('[data-project-node]'));
    const skillNodes = Array.from(field.querySelectorAll('[data-skill-filter]'));
    let activeSkill = 'all';
    const paths = [];

    Object.entries(projectSkills).forEach(([project, skills]) => {
      const target = projectNodes.find((node) => node.dataset.projectNode === project);
      if (!target) return;
      skills.forEach((skill) => {
        const source = skillNodes.find((node) => node.dataset.skillFilter === skill);
        if (!source) return;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.classList.add('constellation-link');
        path.dataset.skill = skill;
        path.dataset.project = project;
        svg.append(path);
        paths.push({ path, source, target, skill, project });
      });
    });

    function drawConnections() {
      const bounds = field.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      svg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
      paths.forEach(({ path, source, target }) => {
        const sourceBounds = source.getBoundingClientRect();
        const targetBounds = target.getBoundingClientRect();
        const startX = sourceBounds.right - bounds.left;
        const startY = sourceBounds.top + sourceBounds.height / 2 - bounds.top;
        const endX = targetBounds.left - bounds.left;
        const endY = targetBounds.top + targetBounds.height / 2 - bounds.top;
        const curve = Math.max(20, (endX - startX) * .42);
        path.setAttribute('d', `M${startX},${startY} C${startX + curve},${startY} ${endX - curve},${endY} ${endX},${endY}`);
      });
    }

    function selectSkill(skill) {
      activeSkill = skill;
      skillNodes.forEach((node) => {
        const selected = node.dataset.skillFilter === activeSkill;
        node.setAttribute('aria-pressed', String(selected));
      });
      projectNodes.forEach((node) => {
        const connected = node.dataset.connects.split(' ').includes(activeSkill);
        node.classList.toggle('is-muted', activeSkill !== 'all' && !connected);
      });
      paths.forEach(({ path, skill: pathSkill }) => {
        path.classList.toggle('is-muted', activeSkill !== 'all' && pathSkill !== activeSkill);
        path.classList.toggle('is-connected', activeSkill !== 'all' && pathSkill === activeSkill);
      });
    }

    skillNodes.forEach((node) => {
      node.addEventListener('click', () => {
        const selected = node.dataset.skillFilter;
        selectSkill(selected === 'all' || selected === activeSkill ? 'all' : selected);
      });
    });
    selectSkill('all');
    window.requestAnimationFrame(drawConnections);
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(drawConnections);
      observer.observe(field);
      skillNodes.forEach((node) => observer.observe(node));
      projectNodes.forEach((node) => observer.observe(node));
    } else {
      window.addEventListener('resize', drawConnections, { passive: true });
    }
  }

  function setupComparison(card, index) {
    const chooser = card.querySelector('.case-choose');
    const thumbnails = Array.from(card.querySelectorAll('.case-thumb img'));
    if (!chooser || thumbnails.length < 2) return;
    const site = chooser.querySelector('[data-set-site]')?.dataset.setSite || `site-${index}`;
    const panelId = `page-comparison-${site}`;
    const toggle = document.createElement('button');
    toggle.className = 'case-comparison-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', panelId);
    const panel = document.createElement('div');
    panel.className = 'case-comparison-panel';
    panel.id = panelId;
    panel.hidden = true;
    const frame = document.createElement('div');
    frame.className = 'comparison-frame';
    const baseImage = document.createElement('img');
    baseImage.src = thumbnails[0].getAttribute('src');
    baseImage.alt = '';
    baseImage.setAttribute('aria-hidden', 'true');
    const overlayImage = document.createElement('img');
    overlayImage.className = 'comparison-overlay';
    overlayImage.src = thumbnails[1].getAttribute('src');
    overlayImage.alt = '';
    overlayImage.setAttribute('aria-hidden', 'true');
    const divider = document.createElement('span');
    divider.className = 'comparison-divider';
    divider.setAttribute('aria-hidden', 'true');
    const range = document.createElement('input');
    range.className = 'comparison-range';
    range.type = 'range';
    range.min = '15';
    range.max = '85';
    range.value = '50';
    range.setAttribute('aria-valuetext', '50% revealed');
    range.dataset.ariaEn = 'Reveal between homepage and interior page';
    range.dataset.ariaMn = 'Нүүр болон дотор хуудасны хооронд харуулах';
    const labels = document.createElement('div');
    labels.className = 'comparison-labels';
    addCopyElement(labels, 'span', '', 'Homepage', 'Нүүр хуудас');
    addCopyElement(labels, 'span', '', 'Interior page', 'Дотор хуудас');
    addCopyElement(
      panel,
      'p',
      'comparison-caption',
      'Compare the homepage with an interior page; this is not a before-and-after redesign.',
      'Нүүр хуудсыг дотор хуудастай харьцуулна; энэ нь шинэчлэлийн өмнөх ба дараах харьцуулалт биш.'
    );
    frame.append(baseImage, overlayImage, divider, range);
    panel.prepend(frame, labels);
    chooser.append(toggle);
    chooser.after(panel);

    let activeLocale = 'en';
    function updateToggle(locale) {
      activeLocale = locale;
      const isOpen = !panel.hidden;
      setCopy(toggle, isOpen ? 'Hide comparison' : 'Compare pages', isOpen ? 'Харьцуулалтыг нуух' : 'Хуудсуудыг харьцуулах');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.lang = locale;
      updateRange();
    }
    function updateRange() {
      frame.style.setProperty('--split', `${range.value}%`);
      range.setAttribute('aria-valuetext', activeLocale === 'mn' ? `${range.value} хувийг харуулж байна` : `${range.value}% revealed`);
    }
    toggle.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      updateToggle(document.documentElement.lang);
      if (!panel.hidden) range.focus();
    });
    range.addEventListener('input', updateRange);
    updateRange();
    updateToggle(document.documentElement.lang);
    localeRefreshers.push(updateToggle);
  }

  function init() {
    addImpactMetric();
    addJourneyCaption();
    setupConstellation();
    document.querySelectorAll('.case-study').forEach(setupComparison);

    const demos = [
      ['mind', addFlashcardDemo],
      ['sigma', addTimerDemo],
      ['thing', addRankingDemo]
    ];
    demos.forEach(([project, addDemo]) => {
      const article = document.querySelector(`.project-card[data-project="${project}"]`);
      if (article && !article.querySelector('.project-demo')) addDemo(article);
    });

    const previousSetLang = setLang;
    setLang = function (locale) {
      previousSetLang(locale);
      applyLocale(locale);
    };
    applyLocale(document.documentElement.lang);
  }

  init();
})();
