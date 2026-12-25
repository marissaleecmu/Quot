const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const views = { home: 'homeView', explore: 'exploreView', shelves: 'shelvesView', profile: 'profileView', leaderboard: 'leaderboardView' };
const toastEl = $('#toast');
let toastTimer;
function toast(message) { toastEl.textContent = message; toastEl.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400); }
function showView(name) {
  const target = views[name] ? name : 'home';
  Object.values(views).forEach(id => $('#' + id).classList.add('hidden'));
  $('#' + views[target]).classList.remove('hidden');
  $$('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.view === target));
  $('#crumb').textContent = target === 'leaderboard' ? 'Leaderboard' : target[0].toUpperCase() + target.slice(1);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (target === 'explore') renderExplore();
  if (target === 'shelves') renderShelves();
  if (target === 'profile') renderProfileBooks();
  if (target === 'leaderboard') renderFullLeaders();
}
$$('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));

const books = [
  { title: 'Tomorrow, and Tomorrow, and Tomorrow', author: 'Gabrielle Zevin', cover: 'cover-green', label: 'TOMORROW, AND' },
  { title: 'Writers & Lovers', author: 'Lily King', cover: 'cover-peach', label: 'Writers<br>& Lovers' },
  { title: 'Sea of Tranquility', author: 'Emily St. John Mandel', cover: 'cover-lilac', label: 'Sea of<br>Tranquility' },
  { title: 'The Creative Act', author: 'Rick Rubin', cover: 'cover-navy', label: 'THE<br>CREATIVE<br>ACT' },
  { title: 'Crying in H Mart', author: 'Michelle Zauner', cover: 'cover-crying', label: 'CRYING<br>IN H MART' },
  { title: 'Braiding Sweetgrass', author: 'Robin Wall Kimmerer', cover: 'cover-sage', label: 'BRAIDING<br>SWEETGRASS' }
];
const shelfData = [
  { name: 'Currently reading', description: 'A few stories keeping me company right now.', items: ['Writers & Lovers', 'The Creative Act', 'Braiding Sweetgrass'], count: 3, tone: 'green', type: 'Books', isPublic: true },
  { name: 'Want to read', description: 'For the next quiet morning, long flight, and everything after.', items: ['Sea of Tranquility', 'Crying in H Mart', 'Tomorrow, and Tomorrow, and Tomorrow'], count: 12, tone: 'gold', type: 'Books', isPublic: true },
  { name: 'Read in 2024', description: 'The stories that made this year feel a little bigger.', items: ['Tomorrow, and Tomorrow, and Tomorrow', 'Crying in H Mart', 'Braiding Sweetgrass'], count: 48, tone: 'peach', type: 'Books', isPublic: true },
  { name: 'Words to return to', description: 'Essays and sentences I want to keep close.', items: ['On noticing the ordinary', 'The Creative Act', 'Small wonders'], count: 9, tone: 'lavender', type: 'Articles & newsletters', isPublic: false },
  { name: 'Sunday reading', description: 'A stack for slower days and another cup of tea.', items: ['Writers & Lovers', 'Braiding Sweetgrass', 'Sea of Tranquility'], count: 7, tone: 'peach', type: 'Anything I want to keep', isPublic: true },
  { name: 'Good things in my inbox', description: 'Newsletters that make the internet feel human.', items: ['The Marginalian', 'Dense Discovery', 'A newsletter about rest'], count: 5, tone: 'lavender', type: 'Articles & newsletters', isPublic: false }
];
const coverByTitle = title => books.find(b => b.title === title) || { cover: title.includes('Creative') ? 'cover-navy' : 'cover-sage', label: title.split(' ').slice(0, 2).join('<br>').toUpperCase() };
function coverMarkup(book, cls = 'book-thumb') { const b = typeof book === 'string' ? coverByTitle(book) : book; return `<div class="${cls} ${b.cover}">${b.label || ''}</div>`; }
function renderShelves(filter = 'All shelves') {
  const grid = $('#shelfGrid');
  if (!grid) return;
  const filtered = shelfData.filter(s => filter === 'All shelves' || (filter === 'Books' ? s.type === 'Books' : s.type !== 'Books'));
  grid.innerHTML = filtered.map((s, index) => `<article class="shelf-card"><div class="shelf-card-top"><span class="shelf-icon ${s.tone}">▤</span><button class="post-more" aria-label="Shelf options">···</button></div><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.description)}</p><div class="shelf-preview">${s.items.slice(0, 3).map(item => coverMarkup(item)).join('')}</div><div class="shelf-card-foot"><span class="avatar avatar-small avatar-me">M</span> ${s.count} ${s.type === 'Books' ? s.count === 1 ? 'book' : 'books' : 'saved'}<span class="shelf-private">${s.isPublic ? '◉ Public' : '♧ Private'}</span></div></article>`).join('') + `<button class="shelf-card add-card" id="addShelfCard"><div><span>＋</span><b>Make a new shelf</b><small>Give the good stuff a home</small></div></button>`;
  $('#addShelfCard').addEventListener('click', () => $('#shelfDialog').showModal());
}
function renderProfileBooks() {
  const host = $('#profileBooks');
  if (!host) return;
  const picks = [books[1], books[3], books[5], books[2]];
  host.innerHTML = picks.map((b, i) => `<article class="profile-book"><div class="book-cover ${b.cover}"><span class="cover-kicker">${i === 0 ? 'A NOVEL' : 'A GOOD READ'}</span><b>${b.label}</b><small>${b.author.toUpperCase()}</small></div><h4>${b.title}</h4><p>${b.author}</p><span>${['Page 146 · reading', '32% · reading', '★ 4.6 · finished', '★ 4.8 · finished'][i]}</span></article>`).join('');
}
const trends = [
  { title: 'Tomorrow, and Tomorrow, and Tomorrow', author: 'Gabrielle Zevin', friends: '8 friends read this', color: 'cover-green', people: ['J', 'A'] },
  { title: 'Crying in H Mart', author: 'Michelle Zauner', friends: '5 friends read this', color: 'cover-crying', people: ['S', 'J'] },
  { title: 'The Creative Act', author: 'Rick Rubin', friends: '4 friends reading now', color: 'cover-navy', people: ['A', 'S'] },
  { title: 'Braiding Sweetgrass', author: 'Robin Wall Kimmerer', friends: '3 friends saved this', color: 'cover-sage', people: ['J', 'A'] }
];
function renderExplore(query = '') {
  const list = $('#trendingList');
  if (!list) return;
  const q = query.toLowerCase().trim();
  const items = trends.filter(b => `${b.title} ${b.author}`.toLowerCase().includes(q));
  list.innerHTML = items.length ? items.map((b, i) => `<article class="trend-row"><span class="trend-rank">0${i + 1}</span>${coverMarkup({ cover: b.color, label: b.title.split(' ').slice(0, 3).join('<br>').toUpperCase() }, 'trend-cover')}<div class="trend-copy"><h3>${b.title}</h3><p>${b.author}</p></div><div class="trend-social"><span class="avatar avatar-small ${b.people[0] === 'A' ? 'avatar-blue' : b.people[0] === 'S' ? 'avatar-lilac' : 'avatar-olive'}">${b.people[0]}</span><span class="avatar avatar-small avatar-lilac overlap">${b.people[1]}</span><small>${b.friends}</small></div><button class="trend-add" data-book="${b.title}">＋ Save</button></article>`).join('') : `<div class="shelf-card"><p>No friend reads match yet. Try a different title or browse the full circle.</p></div>`;
  $('#exploreSuggestions').innerHTML = [books[2], books[4]].map(b => `<article class="explore-book">${coverMarkup(b, 'book-cover')}<div><span class="match-pill">${b === books[2] ? '94%' : '91%'} for you</span><h3>${b.title}</h3><p>${b.author}</p><button data-book="${b.title}">＋ Add to Want to read</button></div></article>`).join('');
  $$('[data-book]', list.parentElement).forEach(button => button.addEventListener('click', () => saveBook(button.dataset.book)));
}
function renderFullLeaders() {
  const people = [
    ['Sofia Reyes', 'avatar-lilac', 'S', '1,284', '18 books finished'], ['Maya Chen', 'avatar-me', 'M', '986', '12 day reading streak'], ['Jordan Lee', 'avatar-olive', 'J', '842', 'A little ahead of last week'], ['Alex Morgan', 'avatar-blue', 'A', '716', '4 friends reading along'], ['Priya Shah', 'avatar-rust', 'P', '603', 'Finding time every day']
  ];
  $('#fullLeaders').innerHTML = people.map((p, i) => `<div class="full-leader-row ${p[0] === 'Maya Chen' ? 'is-you' : ''}"><span class="full-leader-rank">0${i + 1}</span><span class="avatar ${p[1]}">${p[2]}</span><div class="full-leader-info"><b>${p[0]} ${p[0] === 'Maya Chen' ? '<small>YOU</small>' : ''}</b><small>${p[4]}</small></div><div class="full-leader-pages">${p[3]}<small>pages this week</small></div></div>`).join('');
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
function saveBook(title) {
  const shelf = shelfData.find(s => s.name === 'Want to read');
  if (!shelf.items.includes(title)) { shelf.items.unshift(title); shelf.count++; }
  toast(`Added “${title}” to Want to read`);
  $$('.save-book,[data-book]').filter(el => el.dataset.book === title).forEach(el => { if (el.tagName === 'BUTTON') { el.textContent = '✓ Saved'; el.classList.add('saved'); } });
  renderShelves($('#shelfGrid')?.dataset.filter || 'All shelves');
}
$$('[data-book]').forEach(button => button.addEventListener('click', () => saveBook(button.dataset.book)));
$$('[data-react]').forEach(button => button.addEventListener('click', () => { const count = $('span', button); const liked = button.classList.toggle('liked'); button.firstChild.textContent = liked ? '♥ ' : '♡ '; count.textContent = String(Number(count.textContent) + (liked ? 1 : -1)); }));
$$('.follow-shelf').forEach(button => button.addEventListener('click', () => { button.textContent = '✓ Shelf saved'; button.classList.add('saved'); toast('Sofia’s shelf is on your shelves'); }));
$('#openPost').addEventListener('click', () => $('#postDialog').showModal());
$('#composerPrompt').addEventListener('click', () => $('#postDialog').showModal());
$('#composerPhoto').addEventListener('click', () => { $('#postDialog').showModal(); toast('Add a photo to your update'); });
$('#composerSend').addEventListener('click', () => $('#postDialog').showModal());
let attachedPhoto = '';
$('#pickPhoto').addEventListener('click', () => $('#photoInput').click());
$('#photoInput').addEventListener('change', event => {
  const file = event.target.files?.[0]; if (!file) return;
  const reader = new FileReader(); reader.onload = () => { attachedPhoto = reader.result; $('#photoPreview').innerHTML = `<img src="${attachedPhoto}" alt="Selected reading update photo"><button type="button" aria-label="Remove photo">×</button>`; $('#photoPreview').classList.remove('hidden'); $('#photoPreview button').addEventListener('click', () => { attachedPhoto = ''; event.target.value = ''; $('#photoPreview').classList.add('hidden'); $('#photoPreview').innerHTML = ''; }); }; reader.readAsDataURL(file);
});
$('#publishPost').addEventListener('click', event => {
  const text = $('#postText').value.trim();
  if (!text && !attachedPhoto) { event.preventDefault(); $('#postText').focus(); toast('Add a thought or reading moment first'); return; }
  const article = document.createElement('article'); article.className = 'post-card';
  article.innerHTML = `<div class="post-head"><span class="avatar avatar-me">M</span><div class="post-author"><b>Maya Chen</b><span>shared a reading moment <i>·</i> just now</span></div><button class="post-more">···</button></div><div class="post-body">${text ? `<p>${escapeHtml(text).replace(/\n/g, '<br>')}</p>` : ''}${attachedPhoto ? `<img class="post-photo" src="${attachedPhoto}" alt="Photo shared with a reading update">` : ''}</div><div class="post-actions"><button class="reaction" data-react>♡ <span>0</span></button><button class="comment-action">▱ <span>Comment</span></button><button class="share-action">↗</button></div>`;
  $('#feedList').prepend(article); article.querySelector('[data-react]').addEventListener('click', () => { const b = article.querySelector('[data-react]'); b.classList.toggle('liked'); b.firstChild.textContent = b.classList.contains('liked') ? '♥ ' : '♡ '; b.querySelector('span').textContent = b.classList.contains('liked') ? '1' : '0'; }); $('#postText').value = ''; attachedPhoto = ''; $('#photoInput').value = ''; $('#photoPreview').classList.add('hidden'); $('#photoPreview').innerHTML = ''; setTimeout(() => toast('Your update is in the feed'), 80);
});
$('#pickBook').addEventListener('click', () => { $('#postText').value += ( $('#postText').value ? '\n' : '' ) + 'Reading: '; $('#postText').focus(); });
$('#pickRating').addEventListener('click', () => { $('#postText').value += ( $('#postText').value ? '\n' : '' ) + 'Rating: ★★★★☆'; $('#postText').focus(); });
$('#newShelf').addEventListener('click', () => $('#shelfDialog').showModal());
$('#addShelf').addEventListener('click', () => $('#shelfDialog').showModal());
$('#createShelf').addEventListener('click', event => {
  const name = $('#shelfName').value.trim(); if (!name) { event.preventDefault(); $('#shelfName').focus(); toast('Give your shelf a name first'); return; }
  shelfData.push({ name, description: $('#shelfDescription').value.trim() || 'A little collection of things worth keeping.', items: [], count: 0, type: $('#shelfType').value, isPublic: $('#shelfPublic').checked, tone: ['green', 'peach', 'lavender', 'gold'][shelfData.length % 4] });
  $('#shelfName').value = ''; $('#shelfDescription').value = ''; setTimeout(() => { renderShelves(); toast(`“${name}” is ready for its first save`); }, 50);
});
$$('.shelf-tabs>button:not(.shelf-view-toggle)').forEach(tab => tab.addEventListener('click', () => { $$('.shelf-tabs>button').forEach(t => t.classList.remove('selected')); tab.classList.add('selected'); const label = tab.childNodes[0].textContent.trim(); $('#shelfGrid').dataset.filter = label; renderShelves(label); }));
$('#searchInput').addEventListener('input', event => renderExplore(event.target.value));
$('#updateProgress').addEventListener('click', () => toast('Progress updated · Page 147'));
$('#feedFilter').addEventListener('click', event => { const button = event.currentTarget; button.innerHTML = button.textContent.includes('Following') ? 'Following · friends <span>⌄</span>' : 'Following <span>⌄</span>'; toast('Your feed is tuned to your circle'); });
$('#editProfile').addEventListener('click', () => $('#editDialog').showModal());
$('#saveProfile').addEventListener('click', () => setTimeout(() => toast('Profile details saved'), 60));
$('#loadMore').addEventListener('click', () => toast('You’ve seen the latest from your circle'));
$$('.map-cloud button').forEach(button => button.addEventListener('click', () => { showView('profile'); toast(`Following the thread: ${button.textContent}`); }));
$$('.map-node').forEach(button => button.addEventListener('click', () => toast(`${button.querySelector('b').textContent}: books and ideas connected`)));
$$('.post-more').forEach(button => button.addEventListener('click', () => toast('Post options')));
$$('.comment-action').forEach(button => button.addEventListener('click', () => toast('Comments are ready to join')));
$$('.share-action,.follow-share').forEach(button => button.addEventListener('click', () => toast('Profile link copied')));
$$('.edit-note').forEach(button => button.addEventListener('click', () => $('#editDialog').showModal()));
document.addEventListener('keydown', event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); showView('explore'); $('#searchInput').focus(); } });
renderShelves(); renderProfileBooks(); renderExplore(); renderFullLeaders();
