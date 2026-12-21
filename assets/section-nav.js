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
  const filters = document.querySelector('.pub-filters');
  const buttons = [...filters.querySelectorAll('button')];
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

  function matches(paper, topic) {
    return topic === 'all' || paper.dataset.topics.split(' ').includes(topic);
  }

  function select(topic) {
    for (const button of buttons) button.setAttribute('aria-pressed', button.dataset.topic === topic);
    for (const paper of papers) paper.hidden = !matches(paper, topic);
    for (const year of years) {
      year.heading.hidden = year.link.hidden = year.papers.every(paper => paper.hidden);
    }
    schedule();
  }

  for (const button of buttons) {
    const count = document.createElement('span');
    count.textContent = papers.filter(p => matches(p, button.dataset.topic)).length;
    button.append(' ', count);
    button.addEventListener('click', () => select(button.dataset.topic));
  }

  function revealTarget(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target?.hidden || !target.matches('.pub-card, .pub-year')) return;
    select('all');
    target.scrollIntoView();
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#pub-"], a[href^="#papers-"]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) revealTarget(link.hash);
  });
  window.addEventListener('hashchange', () => revealTarget(location.hash));
  filters.hidden = false;
})();
