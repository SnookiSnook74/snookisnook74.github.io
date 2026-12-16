// Simulate two views against an empty cache. No live requests are sent.
const toggle = document.getElementById('toggle');
const source = document.getElementById('from');
const result = document.getElementById('result');

function compareViews(useCache) {
  const cache = new Set();
  let requests = 0;
  function view(photo) {
    if (useCache && cache.has(photo)) return 'cache';
    requests += 1;
    cache.add(photo);
    return 'network';
  }
  view('fuji');
  const second = view('fuji');
  return { second, requests };
}

function refresh(enabled) {
  const { second, requests } = compareViews(enabled);
  toggle.setAttribute('aria-checked', String(enabled));
  source.textContent = source.dataset[second];
  result.textContent = result.dataset[requests === 1 ? 'pass' : 'fail'];
  result.classList.toggle('fail', requests !== 1);
}
toggle.addEventListener('click', () => refresh(toggle.getAttribute('aria-checked') !== 'true'));
refresh(true);
toggle.hidden = false;
document.getElementById('hint').hidden = false;
