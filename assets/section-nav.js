(() => {
  const themeSwitch = document.querySelector('.theme-switch');
  function applyTheme(dark) {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeSwitch.setAttribute('aria-pressed', String(dark));
    themeSwitch.dataset.tip = dark ? 'Use light mode' : 'Use dark mode';
  }
  applyTheme(document.documentElement.dataset.theme === 'dark');
  themeSwitch.hidden = false;
  themeSwitch.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme !== 'dark');
    try {
      localStorage.setItem('theme', document.documentElement.dataset.theme);
    } catch { /* Storage may be disabled in a private window. */ }
  });

  const links = new Map(Array.from(document.querySelectorAll('.nav-links a'), a => [a.hash.slice(1), a]));
  const sections = Array.from(links.keys(), id => document.getElementById(id));
  let current;
  let pending = false;

  function update() {
    pending = false;
    const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 2;
    const active = sections.filter(section => section.getBoundingClientRect().top <= top).pop();
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const next = links.get(atEnd ? 'contact' : active?.id);
    if (next === current) return;
    current?.removeAttribute('aria-current');
    next?.setAttribute('aria-current', 'location');
    current = next;
  }

  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  update();

  // Without modal support the illustration remains part of the publication link.
  const study = document.getElementById('study');
  if (study?.showModal) {
    const body = study.querySelector('.study-body');
    const details = study.querySelector('.study-links a');
    details.addEventListener('click', () => study.close());
    study.addEventListener('click', event => {
      if (event.target !== study) return;
      const b = study.getBoundingClientRect();
      if (event.clientX < b.left || event.clientX > b.right ||
          event.clientY < b.top || event.clientY > b.bottom) study.close();
    });
    for (const link of document.querySelectorAll('.highlights .work-link')) {
      const note = document.getElementById(link.hash.replace('#pub-', 'study-'));
      if (!note) continue;
      const trigger = document.getElementById('study-trigger').content.firstElementChild.cloneNode(true);
      const name = link.querySelector('h3').textContent;
      trigger.setAttribute('aria-label', 'View findings for ' + name);
      trigger.prepend(link.querySelector('img'));
      link.before(trigger);
      trigger.addEventListener('click', () => {
        study.style.setProperty('--accent', getComputedStyle(trigger).getPropertyValue('--accent'));
        study.querySelector('.study-label').textContent = name + ' · ' + link.parentElement.querySelector('.outbound').textContent;
        body.replaceChildren(note.content.cloneNode(true));
        body.querySelector('h2').id = 'study-title';
        const bars = [...body.querySelectorAll('.study-bars dd')];
        if (bars.length) {
          const max = Math.max(...bars.map(bar => parseFloat(bar.textContent)));
          for (const bar of bars) bar.style.setProperty('--size', 100 * parseFloat(bar.textContent) / max + '%');
        }
        details.href = link.hash;
        study.showModal();
        study.scrollTop = 0;
      });
    }
  }

  // Leave every paper visible without JavaScript, including deep links.
  const tools = document.querySelector('.pub-tools');
  const search = tools.querySelector('#paper-search');
  const status = document.querySelector('.result-count');
  const buttons = [...tools.querySelectorAll('[data-topic]')];
  const papers = [...document.querySelectorAll('#paper-list .pub-card')];
  const actions = document.querySelector('#paper-permalink');
  const feedback = document.querySelector('#copy-feedback');
  const canonical = document.querySelector('link[rel="canonical"]').href;
  const dialog = document.querySelector('.citation');
  const entry = dialog.querySelector('pre');
  const download = dialog.querySelector('a');
  const copy = dialog.querySelector('.cite-actions button');

  // Read the marked-up citation, not the translated display labels or the reading copy.
  function showCitation(paper) {
    const authors = paper.querySelector('.authors').textContent.trim().replace(/[†‡]/g, '').replace(/\.$/, '').split(', ');
    const year = paper.querySelector('.venue').textContent.slice(-4);
    const key = authors[0].split(' ').pop() + year + paper.id.slice(4).replaceAll('-', '');
    const fields = {
      title: '{' + paper.querySelector('h3').textContent + '}',
      author: authors.join(' and '),
      year
    };
    for (const part of paper.querySelectorAll('[data-bib]')) {
      fields[part.dataset.bib] = part.textContent.replaceAll('–', '--');
    }
    const kind = fields.journal ? 'article' : fields.eprint ? 'misc' : 'inproceedings';
    if (fields.eprint) fields.archivePrefix = 'arXiv';
    if (paper.querySelector('.status-badge')) fields.note = 'Accepted';
    const url = new URL(paper.querySelector('.pub-links a').href);
    if (url.hostname === 'doi.org') fields.doi = url.pathname.slice(1);
    else fields.url = url.href;
    const lines = Object.entries(fields).map(([name, value]) => {
      const text = name === 'url' ? value : value.replace(/[&%#_$]/g, '\\$&');
      return '  ' + name + ' = {' + text + '}';
    });
    entry.textContent = '@' + kind + '{' + key + ',\n' + lines.join(',\n') + '\n}';
    download.href = 'data:application/x-bibtex;charset=utf-8,' + encodeURIComponent(entry.textContent);
    download.download = key + '.bib';
    copy.querySelector('span').textContent = 'Copy BibTeX';
    dialog.showModal();
    entry.scrollTop = 0;
  }

  copy.addEventListener('click', async () => {
    const text = entry.textContent;
    try {
      await navigator.clipboard.writeText(text);
      if (text === entry.textContent) copy.querySelector('span').textContent = 'Copied';
    } catch {
      window.prompt('BibTeX', text);
    }
  });

  function addPaperActions(paper, title) {
    const group = document.createElement('span');
    group.className = 'paper-actions';
    group.append(actions.content.cloneNode(true));
    const cite = group.querySelector('.cite-paper');
    cite.hidden = !dialog.showModal;
    cite.setAttribute('aria-label', 'Cite ' + title);
    cite.addEventListener('click', () => showCitation(paper));
    const button = group.querySelector('.copy-link');
    button.dataset.tip = 'Copy paper link';
    button.setAttribute('aria-label', 'Copy link to ' + title);
    const url = canonical + '#' + paper.id;
    let timer;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(url);
        button.classList.add('copied');
        button.dataset.tip = feedback.textContent = 'Link copied';
        clearTimeout(timer);
        timer = setTimeout(() => {
          button.classList.remove('copied');
          button.dataset.tip = 'Copy paper link';
          feedback.textContent = '';
        }, 2000);
      } catch {
        window.prompt('Paper link', url);
      }
    });
    paper.querySelector('.pub-links').append(group);
  }

  // Keep the CV's primary citation intact when the title opens a reading copy.
  for (const paper of document.querySelectorAll('.pub-card')) {
    const heading = paper.querySelector('h3');
    const source = paper.querySelector('.pub-links a[data-reading]') || paper.querySelector('.pub-links a');
    if (!source || !heading || heading.querySelector('a')) continue;
    const link = source.cloneNode(false);
    link.removeAttribute('data-reading');
    link.append(...heading.childNodes);
    heading.append(link);
    addPaperActions(paper, heading.textContent);
  }
  const years = [...document.querySelectorAll('.pub-year')].map(heading => ({
    heading,
    link: document.querySelector(`.pub-index a[href="#${heading.id}"]`),
    papers: papers.filter(p => p.querySelector('.venue').textContent.endsWith(heading.textContent))
  }));

  // Match "cu3d" and "CU-3D" alike, without including the resource link labels.
  function normalize(value) {
    return value.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '');
  }

  // Also find works published under a spelling variant of the profile name.
  const owner = document.querySelector('#name').textContent;
  const index = papers.map(paper => ({
    paper,
    topics: ['all', ...paper.dataset.topics.split(' ')],
    fields: [owner, paper.id.slice(4), ...Array.from(paper.querySelectorAll('h3, .pub-tags span, .authors, .meta, .desc'),
      el => el.textContent)].map(normalize)
  }));
  const clear = document.querySelector('.clear-filters');
  const areas = new Map();
  for (const link of document.querySelectorAll('.topic-link')) {
    const key = link.hash.slice('#papers-'.length);
    areas.set(link.hash, key);
    const count = index.filter(item => item.topics.includes(key)).length;
    const label = count + (count === 1 ? ' paper' : ' papers');
    link.querySelector('span').textContent = label;
    link.setAttribute('aria-label', label + ' on ' + link.closest('.focus-title').querySelector('h3').textContent);
    link.hidden = false;
  }
  let topic = 'all';
  function filterPapers() {
    const words = search.value.split(/\s+/).map(normalize).filter(Boolean);
    const counts = new Map(buttons.map(button => [button.dataset.topic, 0]));
    for (const { paper, topics, fields } of index) {
      const found = words.every(word => fields.some(field => field.includes(word)));
      if (found) for (const key of topics) counts.set(key, counts.get(key) + 1);
      paper.hidden = !found || !topics.includes(topic);
    }
    for (const button of buttons) {
      const key = button.dataset.topic;
      button.setAttribute('aria-pressed', key === topic);
      button.querySelector('span').textContent = counts.get(key);
    }
    for (const year of years) {
      year.heading.hidden = year.link.hidden = year.papers.every(paper => paper.hidden);
    }
    const count = counts.get(topic);
    clear.hidden = count !== 0;
    status.textContent = !count ? 'No matching publications.' :
      words.length ? count + (count === 1 ? ' publication' : ' publications') : '';
    schedule();
  }

  for (const button of buttons) {
    button.append(' ', document.createElement('span'));
    button.addEventListener('click', () => {
      topic = button.dataset.topic;
      filterPapers();
      // A shared topic URL should still describe the list after switching tabs.
      if (areas.has(location.hash) || location.hash === '#publications') {
        history.replaceState(null, '', topic === 'all' ? '#publications' : '#papers-' + topic);
      }
    });
  }
  search.addEventListener('input', filterPapers);

  function resetFilters(area = 'all') {
    search.value = '';
    topic = area;
    filterPapers();
  }

  clear.addEventListener('click', () => {
    resetFilters();
    if (areas.has(location.hash)) history.replaceState(null, '', '#publications');
    search.focus();
  });

  function revealTarget(hash) {
    if (areas.has(hash) || hash === '#publications') {
      resetFilters(areas.get(hash));
      return;
    }
    const target = document.getElementById(hash.slice(1));
    if (!target?.hidden || !target.matches('.pub-card, .pub-year')) return;
    resetFilters();
    target.scrollIntoView();
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#pub-"], a[href^="#papers-"], a[href="#publications"]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) revealTarget(link.hash);
  });
  window.addEventListener('hashchange', () => revealTarget(location.hash));
  filterPapers();
  tools.hidden = false;
  revealTarget(location.hash);
})();
