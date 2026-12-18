(() => {
  const cover = document.querySelector('.hero');
  const images = [...cover.querySelectorAll('.skyline')];
  const captions = cover.querySelectorAll('.caption');
  const controls = cover.querySelector('.landscape-controls');
  const choices = controls.querySelectorAll('[aria-pressed]');
  const playback = controls.querySelector('.playback');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !motion.matches;
  let visible = false;
  let current = 0;
  let timer;

  function show(index) {
    current = index;
    images.forEach((image, i) => {
      image.setAttribute('aria-hidden', i !== index);
      captions[i].hidden = i !== index;
      choices[i].setAttribute('aria-pressed', i === index);
    });
  }

  function schedule() {
    clearInterval(timer);
    playback.setAttribute('aria-label', playing ? 'Pause landscapes' : 'Play landscapes');
    playback.classList.toggle('paused', !playing);
    if (playing && visible && !document.hidden && !document.querySelector('dialog[open]')) {
      timer = setInterval(() => show((current + 1) % images.length), 9000);
    }
  }

  Promise.all(images.slice(1).map(image => image.decode())).then(() => {
    controls.hidden = false;
    choices.forEach((button, index) => button.onclick = () => {
      playing = false;
      show(index);
      schedule();
    });
    playback.onclick = () => { playing = !playing; schedule(); };
    motion.addEventListener('change', () => { playing = !motion.matches; schedule(); });
    document.addEventListener('visibilitychange', schedule);
    new MutationObserver(schedule).observe(document.querySelector('#ai'), {attributes:true, attributeFilter:['open']});
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(cover);
    schedule();
  }).catch(() => images.slice(1).forEach(image => image.remove()));
})();
