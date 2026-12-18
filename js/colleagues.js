(() => {
  const dialog = document.querySelector('#library');
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('.matches');
  const filters = dialog.querySelector('.filters');
  const reader = document.querySelector('.reader');
  const progress = reader.querySelector('.progress');
  const hero = document.querySelector('.hero');
  const entries = [];
  let filter = 'All';

  const normalize = text => text.toLowerCase().replace(/[-–\s]+/g, '');
  for (const item of document.querySelectorAll('.coll-link, .app-card, .conf-row')) {
    const link = item.matches('a') ? item : item.querySelector('a');
    const category = item.dataset.atlas ? 'Contouring atlas' : item.closest('[data-group]')?.dataset.group || item.closest('details').querySelector('summary').firstChild.textContent;
    const name = item.querySelector('.coll-link__name, .app-card__name, .conf-row__name');
    const title = name.firstChild.textContent.trim();
    const type = item.matches('.app-card') ? 'Apps' : item.closest('#c-conf') ? 'Meetings' : 'Links';
    const text = normalize(category + ' ' + item.textContent + ' ' + (item.querySelector('time')?.dateTime || ''));
    entries.push({ title, category, type, text, link, item });
  }

  for (const link of document.querySelectorAll('[data-review], [data-event] div a')) {
    if (link.dataset.review === 'LinkedIn' && window.insights) continue;
    const item = link.closest('[data-event]') || link;
    const category = link.dataset.review || item.dataset.event;
    const title = (link.querySelector('span') || link).textContent.trim();
    const text = normalize(category + ' ' + item.textContent + ' ' + (item.querySelector('time')?.dateTime || ''));
    entries.push({ title, category, type: link.closest('.episode') ? 'Videos' : link.dataset.review ? 'Links' : 'Meetings', text, link, item });
  }

  const siteTerms = {
    Prostate:/prostate|noderisk|psma/,
    Breast:/breast|sabcs/,
    Lung:/lung|nsclc|sclc|thoracic/,
    'Head & neck':/head (&|and) neck|oropharyn|nasopharyn/,
    CNS:/brain|glioma|meningioma|neurooncology|\bcns\b/,
    GI:/rectal|anal cancer|colorectal|gastrointestinal|oesophageal|hepato|liver/,
    Gynaecological:/gynaec|gynec|endometrial|cervical cancer|ovarian/
  };
  for (const entry of entries) {
    entry.sites = Object.keys(siteTerms).filter(site => siteTerms[site].test(entry.text));
    entry.text += ' ' + normalize(entry.sites.join(' '));
  }
  // The category names match eviQ's radiation oncology directory.
  const protocols = {
    Prostate:['Urogenital'], Breast:['Breast'], Lung:['Respiratory'],
    'Head & neck':['Head and neck'], CNS:['Neurological'],
    GI:['Colorectal','Upper gastrointestinal'], Gynaecological:['Gynaecological']
  };
  for (const [site, groups] of Object.entries(protocols)) {
    for (const group of groups) {
      const link = document.createElement('a');
      link.href = 'https://www.eviq.org.au/radiation-oncology/' + group.toLowerCase().replaceAll(' ', '-');
      link.target = '_blank';
      const title = 'eviQ · ' + group + ' protocols';
      entries.push({title, category:'Radiation oncology', type:'Links', link, sites:[site],
        text:normalize(site + ' ' + title + ' guidelines')});
    }
    const diagnoses = {GI:'gastrointestinal', CNS:'central nervous system', 'Head & neck':'head and neck'};
    const link = document.createElement('a');
    link.href = 'https://clinicaltrials.gov/search?' + new URLSearchParams({
      cond:(diagnoses[site] || site) + ' cancer', intr:'radiotherapy'
    });
    link.target = '_blank';
    const title = 'ClinicalTrials.gov · ' + site + ' trials';
    entries.push({title, category:'Trial search', type:'Links', link, sites:[site], text:normalize(title)});
  }
  for (const post of window.insights?.archive || []) {
    const link = document.createElement('a');
    link.href = '#post-' + post.id;
    entries.push({title:post.title, category:'Clinical insights', type:'Posts', link, sites:post.tags,
      text:normalize([post.title,post.text,...post.tags].join(' '))});
  }
  // Keep native disclosures for readers without JavaScript.
  const toolList = document.querySelector('#calculators .resource-list');
  const panels = [...toolList.querySelectorAll('details')];
  const topics = {'c-rert':'Re-irradiation', 'c-prostate':'Prostate risk', 'c-dose':'Dose constraints', 'c-sbrt':'SBRT & drugs'};
  const switcher = document.getElementById('tool-category');
  switcher.hidden = false;
  for (const panel of panels) {
    panel.open = true;
    panel.querySelector('summary').hidden = true;
    const featured = panel.querySelector('.clinical-tool');
    featured.querySelector(".coll-link__name").dataset.topic = topics[panel.id];
  }
  function chooseTopic(id) {
    switcher.value = id;
    for (const panel of panels) panel.hidden = !!id && panel.id !== id;
    toolList.classList.toggle('featured', !id);
  }
  for (const [id, label] of Object.entries({'':'Featured tools', ...topics})) {
    switcher.add(new Option(label, id));
  }
  switcher.onchange = () => {
    const id = switcher.value;
    history.replaceState(null, '', '#' + (id || 'calculators'));
    chooseTopic(id);
  };
  toolList.classList.add('interactive');
  chooseTopic('');

  const eventButtons = document.querySelectorAll('.event-filters [data-type]');
  const local = document.querySelector('#australia');
  const monthPicker = document.querySelector('.months');
  const reset = document.querySelector('#clear-events');
  const eventList = document.querySelector('.events');
  const events = [...eventList.children];
  const expand = document.createElement('button');
  expand.className = 'expand-events';
  eventList.after(expand);
  let selected = '', month = '', australia = false;
  for (const item of events) item.dataset.month = item.querySelector('time').dateTime.slice(5,7);
  for (let index = 0; index < 12; index++) {
    const value = String(index + 1).padStart(2, '0');
    const button = document.createElement('button');
    button.textContent = new Date(2027, index).toLocaleString('en-AU', {month:'short'});
    button.dataset.month = value;
    button.onclick = () => {
      month = month === value ? '' : value;
      showEvents();
    };
    monthPicker.append(button);
  }
  let fullCalendar = false;
  function showEvents() {
    document.querySelector('#calendar').classList.toggle('compact', !fullCalendar);
    const eligible = events.filter(event => (!selected || event.dataset.event === selected)
      && (!australia || event.dataset.country === 'Australia'));
    for (const button of monthPicker.children) {
      button.disabled = !eligible.some(event => event.dataset.month === button.dataset.month);
      if (button.disabled && button.dataset.month === month) month = '';
      button.setAttribute('aria-pressed', month === button.dataset.month);
    }
    const matches = eligible.filter(event => !month || event.dataset.month === month);
    const visible = fullCalendar ? matches : matches.slice(0, 3);
    for (const event of events) event.hidden = !visible.includes(event);
    document.querySelector('#event-count').textContent = matches.length + (matches.length === 1 ? ' event' : ' events') + ' · ' + (month ? new Date(2027, Number(month)-1).toLocaleString('en-AU', {month:'long'}) : 'All months');
    reset.hidden = !month && !selected && !australia;
    expand.setAttribute('aria-expanded', fullCalendar);
    expand.textContent = fullCalendar ? 'Show fewer events' : 'View full calendar (' + events.length + ' events)';
  }
  reset.onclick = () => {
    month = '';
    australia = false;
    local.setAttribute('aria-pressed', false);
    eventButtons[0].click();
    eventButtons[0].focus({preventScroll:true});
  };
  local.onclick = () => {
    australia = !australia;
    local.setAttribute('aria-pressed', australia);
    showEvents();
  };
  for (const button of eventButtons) {
    button.onclick = () => {
      for (const option of eventButtons) option.setAttribute('aria-pressed', option === button);
      selected = button.dataset.type;
      showEvents();
    };
  }
  expand.onclick = () => {
    fullCalendar = !fullCalendar;
    if (!fullCalendar) {
      month = selected = '';
      australia = false;
      local.setAttribute('aria-pressed', false);
      eventButtons.forEach(button => button.setAttribute('aria-pressed', !button.dataset.type));
    }
    showEvents();
    document.querySelector('#calendar').scrollIntoView();
    if (fullCalendar) monthPicker.querySelector('button:enabled')?.focus({preventScroll:true});
  };
  showEvents();

  // Bookmarks stay in the reader's browser.
  const storageKey = 'radoncvault.resources';
  const saved = new Set();
  try {
    for (const id of JSON.parse(localStorage.getItem(storageKey) || '[]')) {
      if (entries.some(entry => entry.link?.href === id)) saved.add(id);
    }
  } catch { /* Bookmarks can still be used for this visit. */ }
  let savedOnly = false;
  const savedButtons = document.querySelectorAll('.saved-open');
  const libraryHeading = document.getElementById('libraryHeading');
  const savedStatus = document.createElement('p');
  savedStatus.setAttribute('role', 'status');
  savedStatus.className = 'bookmark-status';
  results.before(savedStatus);
  function showSavedCount() {
    for (const button of savedButtons) {
      button.hidden = false;
      button.querySelector('span').textContent = saved.size;
    }
  }
  showSavedCount();
  for (const button of savedButtons) button.onclick = () => openSearch(true);
  function addBookmark(anchor, link, title) {
    const row = document.createElement('div');
    row.className = 'result-row';
    const button = document.createElement('button');
    button.className = 'bookmark';
    button.setAttribute('aria-label', 'Save ' + title);
    button.setAttribute('aria-pressed', saved.has(link.href));
    button.textContent = saved.has(link.href) ? '★' : '☆';
    button.onclick = () => {
      const removing = saved.has(link.href);
      if (removing) saved.delete(link.href);
      else saved.add(link.href);
      button.setAttribute('aria-pressed', !removing);
      button.textContent = removing ? '☆' : '★';
      savedStatus.textContent = removing ? 'Removed from saved resources' : 'Saved on this device';
      try { localStorage.setItem(storageKey, JSON.stringify([...saved])); }
      catch { savedStatus.textContent = 'Changes will last for this visit only.'; }
      showSavedCount();
      if (savedOnly) {render(); input.focus();}
    };
    row.append(anchor, button);
    results.append(row);
  }

  function render() {
    const site = Object.keys(siteTerms).find(name => name.toLowerCase() === input.value.trim().toLowerCase());
    const words = (site ? '' : input.value.trim()).split(/\s+/).map(normalize);
    const matches = entries.filter(entry => (!site || entry.sites.includes(site)) && (!savedOnly || saved.has(entry.link.href)) && (filter === 'All' || filter === entry.type)
      && words.every(word => entry.text.includes(word)));
    dialog.querySelector('.resultLabel').textContent = matches.length + (matches.length === 1 ? ' result' : ' results');
    results.replaceChildren();
    results.scrollTop = 0;
    if (!matches.length) {
      const message = document.createElement('p');
      message.textContent = savedOnly && !saved.size ? 'Use the star beside a search result to save it on this device.' : 'Try another name or choose All to search every category.';
      results.append(message);
    }
    for (const {title, category, link, type, item} of matches) {
      const a = document.createElement('a');
      const label = document.createElement('span');
      const group = document.createElement('small');
      group.textContent = category;
      label.append(group, title);
      const arrow = document.createElement('i');
      if (type === 'Apps') {
        a.href = '#' + item.id;
        arrow.className = 'go';
      } else {
        a.href = link.getAttribute('href');
        a.target = link.target;
        a.rel = 'noopener';
        arrow.className = link.getAttribute('href').startsWith('#') ? 'go' : 'up';
      }
      a.append(label, arrow);
      addBookmark(a, link, title);
    }
  }

  document.querySelectorAll('.app-card').forEach((card, i) => card.id = 'clinical-app-' + (i + 1));
  for (const type of ['All', 'Links', 'Apps', 'Videos', 'Posts', 'Meetings']) {
    const button = document.createElement('button');
    button.textContent = type;
    button.setAttribute('aria-pressed', type === filter);
    button.onclick = () => {
      filters.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', false);
      button.setAttribute('aria-pressed', true);
      filter = type;
      render();
    };
    filters.append(button);
  }

  function openSearch(onlySaved = false, query = '') {
    savedOnly = onlySaved;
    libraryHeading.textContent = savedOnly ? 'Saved resources' : 'Clinical resources';
    savedStatus.textContent = '';
    input.value = query;
    filters.firstElementChild.click();
    dialog.showModal();
    input.focus();
  }
  document.querySelectorAll('[data-site]').forEach(button => {
    button.onclick = () => openSearch(false, button.textContent);
  });
  input.addEventListener('input', render);
  document.querySelectorAll('[data-library]').forEach(button => button.onclick = () => openSearch());
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  document.addEventListener('keydown', event => {
    if (event.key === "Escape" && dialog.open) {
      event.preventDefault();
      dialog.close();
      return;
    }
    if (event.target.matches('input,textarea,select,[contenteditable]')) return;
    if (event.key === '/' && !dialog.open && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      openSearch();
    }
  });

  const weekly = document.querySelector('.weekly');
  const episodes = [...weekly.querySelectorAll('.episode')];
  const controls = weekly.querySelector('.episode-controls');
  const [previousVideo, nextVideo] = controls.querySelectorAll('button');
  let currentVideo = 0;
  const playlist = document.createElement('div');
  playlist.className = 'playlist';
  const showAll = document.createElement('button');
  showAll.className = 'show-episodes';
  let allEpisodes = false;
  episodes.forEach((episode,i) => {
    const video = episode.querySelector('video');
    const meta = episode.querySelector('.episode-meta');
    function duration() {
      if (meta && Number.isFinite(video.duration)) {
        const seconds = Math.round(video.duration);
        meta.textContent = [episode.dataset.siteLabel,episode.dataset.date,
          Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0')].filter(Boolean).join(' · ');
      }
    }
    duration();
    video.addEventListener('loadedmetadata',duration);
    const button = document.createElement('button');
    const poster = document.createElement('img');
    poster.src = video.poster;
    poster.alt = '';
    poster.loading = 'lazy';
    poster.decoding = 'async';
    poster.width = 720;
    poster.height = 1280;
    button.append(poster,episode.querySelector('a').textContent);
    button.onclick = () => { showVideo(i); weekly.scrollIntoView(); video.focus({preventScroll:true}); };
    playlist.append(button);
  });
  function drawPlaylist() {
    let count = 0;
    [...playlist.children].forEach((button,i) => {
      button.hidden = i === currentVideo || (++count > 3 && !allEpisodes);
    });
    showAll.textContent = allEpisodes ? 'Show fewer episodes' : 'View all episodes';
    showAll.setAttribute('aria-expanded', allEpisodes);
  }
  showAll.onclick = () => { allEpisodes = !allEpisodes; drawPlaylist(); };


  function showVideo(index) {
    currentVideo = (index + episodes.length) % episodes.length;
    episodes.forEach((episode, i) => {
      episode.hidden = i !== currentVideo;
      if (episode.hidden) episode.querySelector('video').pause();
    });
    drawPlaylist();
    const title = episodes[currentVideo].querySelector('a').textContent;
    controls.querySelector('output').textContent = 'Video ' + (currentVideo + 1) + ' of ' + episodes.length;
    controls.querySelector('output').setAttribute('aria-label', title);
  }
  if (episodes.length > 1) {
    weekly.setAttribute('aria-roledescription', 'carousel');
    controls.hidden = false;
    weekly.append(playlist);
    if (episodes.length > 4) weekly.append(showAll);
    showVideo(0);
    previousVideo.onclick = () => showVideo(currentVideo - 1);
    nextVideo.onclick = () => showVideo(currentVideo + 1);
    controls.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      showVideo(currentVideo + (event.key === 'ArrowLeft' ? -1 : 1));
    });
    let start;
    weekly.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
      // Preserve native player controls and seeking.
      if (event.target.matches('video') && start &&
          start.clientY > event.target.getBoundingClientRect().bottom - 65) start = null;
    }, {passive:true});
    weekly.addEventListener('touchend', event => {
      if (!start) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.clientX;
      if (Math.abs(dx) > Math.max(55, 2 * Math.abs(end.clientY - start.clientY))) {
        showVideo(currentVideo + (dx < 0 ? 1 : -1));
      }
      start = null;
    });
  }

  function reveal(hash) {
    if (/^#post-\d+$/.test(hash)) {
      window.insights?.reveal(Number(hash.slice(6)));
      return;
    }
    const target = document.getElementById(hash.slice(1));
    if (target?.matches('.episode video')) {
      showVideo(episodes.indexOf(target.closest('.episode')));
      weekly.scrollIntoView({block:'center'});
      return;
    }
    if (target === toolList.parentElement || panels.includes(target)) {
      chooseTopic(topics[target.id] ? target.id : '');
      toolList.parentElement.scrollIntoView();
      return;
    }
    const collection = target?.closest('.collection');
    if (collection) collection.open = true;
    const details = target?.closest('details');
    if (!details) return;
    details.open = true;
    if (target === details) details.querySelector('summary').focus({preventScroll:true});
    target.scrollIntoView();
  }
  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    if (dialog.open) dialog.close();
    if (anchor.hash === location.hash) { event.preventDefault(); reveal(anchor.hash); document.getElementById(anchor.hash.slice(1))?.scrollIntoView(); }
    else if (topics[anchor.hash.slice(1)]) chooseTopic(anchor.hash.slice(1));
  });
  window.addEventListener('hashchange', () => reveal(location.hash));
  reveal(location.hash);

  const index = document.getElementById('directory-index');
  const mobileMenu = document.querySelector('.index-toggle');
  const indexLinks = [...index.querySelectorAll('a')];
  const sections = indexLinks.map(link => document.querySelector(link.hash));
  function closeIndex() {
    index.classList.remove('expanded');

    mobileMenu.setAttribute('aria-expanded', 'false');
  }
  mobileMenu.onclick = () => {
    if (index.classList.contains('expanded')) return closeIndex();

    index.classList.add('expanded');
    mobileMenu.setAttribute('aria-expanded', true);
    indexLinks[0].focus({preventScroll:true});
  };
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && index.classList.contains('expanded')) {
      closeIndex();
      mobileMenu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!mobileMenu.contains(event.target)) closeIndex();
  });
  let active = -1;
  function updateReader() {
    reader.hidden = scrollY < hero.querySelector('header').offsetHeight;
    if (reader.hidden) closeIndex();
    const at = sections.reduce((last, section, i) => section.getBoundingClientRect().top < 125 ? i : last, 0);
    if (at !== active) {
      indexLinks[active]?.removeAttribute('aria-current');
      indexLinks[at].setAttribute('aria-current', 'location');
      active = at;
    }
    progress.style.transform = 'scaleX(' + scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) + ')';
  }
  window.matchMedia('(max-width:960px)').addEventListener('change', closeIndex);
  window.addEventListener('scroll', updateReader, {passive:true});
  new ResizeObserver(updateReader).observe(document.body);
})();
