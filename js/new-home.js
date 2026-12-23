// New homepage (new-home.html). Used by that page only.
(() => {
  const root = document.querySelector('.hm');
  const main = document.querySelector('#main');
  const forPatients = main.querySelector('.pt');
  const forColleagues = main.querySelector('.col');
  const profile = main.querySelector('.me');

  // Patients or colleagues: changes the room inside the vault and puts that visitor's section first.
  function show(view, remember) {
    root.classList.toggle('patients', view === 'patients');
    root.classList.toggle('colleagues', view === 'colleagues');
    document.querySelectorAll('[data-view]').forEach(el => { el.hidden = el.dataset.view !== view; });
    document.querySelectorAll('[data-pick]').forEach(el => el.setAttribute('aria-pressed', el.dataset.pick === view));
    main.insertBefore(forColleagues, view === 'colleagues' ? forPatients : profile);
    if (remember) try { localStorage.setItem('rv-view', view); } catch {}
  }
  document.querySelectorAll('[data-pick]').forEach(el => { el.onclick = () => show(el.dataset.pick, true); });
  let saved = null;
  try { saved = localStorage.getItem('rv-view'); } catch {}
  if (location.hash === '#colleagues' || saved === 'colleagues') show('colleagues');

  // Latest insights come from the same list as the colleagues page, so the daily LinkedIn sync updates both.
  const latest = document.querySelector('#latest');
  fetch('js/edition-posts.js', {cache: 'no-cache'}).then(r => r.ok ? r.text() : Promise.reject()).then(source => {
    const posts = JSON.parse(source.match(/const rvSynced = (\[.*?\]);/s)[1]).slice(0, 3);
    if (posts.length < 3 || !posts.every(p => p.title && /^https:\/\/www\.linkedin\.com\//.test(p.url))) return;
    latest.replaceChildren(...posts.map(({title, url, day}) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const heading = document.createElement('h3');
      const date = document.createElement('p');
      link.href = url;
      heading.textContent = title;
      date.textContent = 'Posted ' + new Date(day + 'T12:00:00').toLocaleDateString('en-AU', {day: 'numeric', month: 'long'});
      link.append(heading, date);
      item.append(link);
      return item;
    }));
  }).catch(() => {}); // the posts written in the page stay

  // Search the questions in patients.html without leaving the homepage.
  const input = document.querySelector('#guide-search');
  const answers = document.querySelector('#answers');
  const count = document.querySelector('.count');
  const suggested = [...answers.children];
  const skip = new Set('a an and are can could do does for how i if in is it me my of on or the to what when which will with'.split(' '));
  let guide;
  const load = () => guide ??= fetch('patients.html').then(r => r.ok ? r.text() : Promise.reject()).then(html => {
    const page = new DOMParser().parseFromString(html, 'text/html');
    return [...page.querySelectorAll('details')].map(d => {
      const title = d.querySelector('summary')?.textContent.replace(/\s+/g, ' ').trim();
      const id = d.id || d.closest('[id]')?.id;
      return title && id && {title, id, text: d.textContent.toLowerCase()};
    }).filter(Boolean);
  }).catch(() => { guide = undefined; return null; });

  async function search() {
    const words = input.value.toLowerCase().match(/[\p{L}\d]+/gu)?.filter(w => w.length > 1 && !skip.has(w)) ?? [];
    if (!words.length) { answers.replaceChildren(...suggested); count.hidden = true; return; }
    const asked = input.value;
    const topics = await load();
    if (asked !== input.value || !topics) return;
    const found = topics.map(t => {
      const title = t.title.toLowerCase();
      const all = words.every(w => t.text.includes(w));
      const inTitle = new Set(title.match(/[\p{L}\d]+/gu));
      const score = words.reduce((n, w) => n + (inTitle.has(w) ? 5 : title.includes(w) ? 3 : 0), 1);
      return {...t, score: all ? score : 0};
    }).filter(t => t.score).sort((a, b) => b.score - a.score).slice(0, 6);
    count.hidden = false;
    count.textContent = found.length ? 'Best matches' : 'No matches. Try one word, such as “mask”, “driving” or “skin”.';
    answers.replaceChildren(...found.map(({title, id}) => {
      const item = suggested[0].cloneNode(true);
      const link = item.querySelector('a');
      link.href = 'patients.html#' + id;
      link.firstChild.textContent = title;
      return item;
    }));
  }
  input.onfocus = load;
  input.oninput = search;
  input.form.onsubmit = event => {
    event.preventDefault();
    const first = answers.querySelector('a');
    if (input.value.trim() && first) location.href = first.href;
  };
})();
