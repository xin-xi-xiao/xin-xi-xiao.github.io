(() => {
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

  // Leave every paper visible without JavaScript, including deep links.
  const tools = document.querySelector('.pub-tools');
  const search = tools.querySelector('#paper-search');
  const status = document.querySelector('.result-count');
  const buttons = [...tools.querySelectorAll('[data-topic]')];
  const papers = [...document.querySelectorAll('#paper-list .pub-card')];
  // Keep the CV's primary citation intact when the title opens a reading copy.
  for (const paper of document.querySelectorAll('.pub-card')) {
    const heading = paper.querySelector('h3');
    const source = paper.querySelector('.pub-links a[data-reading]') || paper.querySelector('.pub-links a');
    if (!source || !heading || heading.querySelector('a')) continue;
    const link = source.cloneNode(false);
    link.removeAttribute('data-reading');
    link.append(...heading.childNodes);
    heading.append(link);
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

  const index = papers.map(paper => ({
    paper,
    topics: ['all', ...paper.dataset.topics.split(' ')],
    fields: [paper.id.slice(4), ...Array.from(paper.querySelectorAll('h3, .venue, .authors, .meta, .desc'),
      el => el.textContent)].map(normalize)
  }));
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
    status.textContent = !count ? 'No matching publications.' :
      words.length ? count + (count === 1 ? ' publication' : ' publications') : '';
    schedule();
  }

  for (const button of buttons) {
    button.append(' ', document.createElement('span'));
    button.addEventListener('click', () => {
      topic = button.dataset.topic;
      filterPapers();
    });
  }
  search.addEventListener('input', filterPapers);

  function resetFilters() {
    search.value = '';
    topic = 'all';
    filterPapers();
  }

  document.querySelector('.selected a[href="#publications"]').addEventListener('click', resetFilters);

  function revealTarget(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target?.hidden || !target.matches('.pub-card, .pub-year')) return;
    resetFilters();
    target.scrollIntoView();
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#pub-"], a[href^="#papers-"]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) revealTarget(link.hash);
  });
  window.addEventListener('hashchange', () => revealTarget(location.hash));
  filterPapers();
  tools.hidden = false;
  revealTarget(location.hash);
})();
