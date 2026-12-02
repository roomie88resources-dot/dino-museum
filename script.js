const exhibits = [
  {
    id: 'trex', name: 'Tyrannosaurus rex', nickname: '“Sue”', period: 'cretaceous', age: '67–66 Ma', ma: 66.5,
    length: '12.3 m', diet: 'Carnivore', museum: 'Field Museum', city: 'Chicago, USA',
    blurb: 'Found in South Dakota in 1990 and named after its discoverer, Sue Hendrickson, this is one of the largest and most complete T. rex skeletons ever found — about 90% of the bone by volume.'
  },
  {
    id: 'triceratops', name: 'Triceratops', nickname: '', period: 'cretaceous', age: '68–66 Ma', ma: 67,
    length: '8–9 m', diet: 'Herbivore', museum: 'Museum of Science', city: 'Boston, USA',
    blurb: 'Three horns and a huge bony frill made Triceratops one of the last — and most recognisable — dinosaurs. It shared its world with T. rex right up to the mass extinction.'
  },
  {
    id: 'stegosaurus', name: 'Stegosaurus stenops', nickname: '“Sophie”', period: 'jurassic', age: '~150 Ma', ma: 150,
    length: '5.6 m', diet: 'Herbivore', museum: 'Natural History Museum', city: 'London, UK',
    blurb: 'Sophie is the most complete Stegosaurus skeleton ever found. Dug up in Wyoming, she has been studied in detail to understand how these plated dinosaurs moved and fed.'
  },
  {
    id: 'giraffatitan', name: 'Giraffatitan brancai', nickname: 'formerly Brachiosaurus', period: 'jurassic', age: '~150 Ma', ma: 152,
    length: '22 m long · 13.3 m tall', diet: 'Herbivore', museum: 'Museum für Naturkunde', city: 'Berlin, Germany',
    blurb: 'Excavated at Tendaguru, Tanzania, between 1909 and 1913, this giant towers over the Berlin atrium as the tallest mounted dinosaur skeleton in the world.'
  },
  {
    id: 'diplodocus', name: 'Diplodocus carnegii', nickname: '“Dippy”', period: 'jurassic', age: '154–152 Ma', ma: 154,
    length: '26 m', diet: 'Herbivore', museum: 'Kelvingrove Art Gallery and Museum', city: 'Glasgow, UK',
    blurb: 'A cast of the Carnegie Museum original, Dippy was gifted to London in 1905. Here it is on its UK tour in 2019, neck stretching between the chandeliers of Kelvingrove.'
  },
  {
    id: 'archaeopteryx', name: 'Archaeopteryx lithographica', nickname: 'Berlin specimen', period: 'jurassic', age: '~150 Ma', ma: 149,
    length: '0.5 m', diet: 'Carnivore', museum: 'Museum für Naturkunde', city: 'Berlin, Germany',
    blurb: 'Feathers, teeth and a bony tail, pressed into fine Bavarian limestone. Found in the 1870s, this is perhaps the most famous fossil in the world — a snapshot of the link between dinosaurs and birds.'
  },
  {
    id: 'allosaurus', name: 'Allosaurus fragilis', nickname: '', period: 'jurassic', age: '155–145 Ma', ma: 153,
    length: '8.5 m', diet: 'Carnivore', museum: 'Muséum national d’Histoire naturelle', city: 'Paris, France',
    blurb: 'The top predator of the Late Jurassic, around 80 million years before T. rex. Its skull was lightly built, with blade-like serrated teeth for slicing.'
  },
  {
    id: 'spinosaurus', name: 'Spinosaurus aegyptiacus', nickname: '', period: 'cretaceous', age: '99–93 Ma', ma: 96,
    length: '~15 m', diet: 'Fish-eater', museum: 'National Geographic Museum', city: 'Washington, D.C., USA',
    blurb: 'A life-size reconstruction built from fossils found in Morocco’s Kem Kem beds. With its tall sail and crocodile-like snout, Spinosaurus spent much of its life hunting in rivers.'
  },
  {
    id: 'parasaurolophus', name: 'Parasaurolophus cyrtocristatus', nickname: '', period: 'cretaceous', age: '~75 Ma', ma: 75,
    length: '~7 m', diet: 'Herbivore', museum: 'Field Museum', city: 'Chicago, USA',
    blurb: 'A duck-billed dinosaur with a hollow, curving head crest. Air passages inside the crest may have worked like a trombone, letting herds call to each other across the floodplain.'
  }
];

let credits = {};
const grid = document.getElementById('grid');
const lightbox = document.getElementById('lightbox');

function creditLine(id) {
  const c = credits[id];
  if (!c) return '';
  return `Photo: ${c.artist} · ${c.license}`;
}

function renderGrid(filter = 'all') {
  grid.innerHTML = '';
  exhibits.filter(e => filter === 'all' || e.period === filter).forEach((e, i) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.style.animationDelay = `${i * 60}ms`;
    card.innerHTML = `
      <button class="frame" aria-label="Enlarge photo of ${e.name}">
        <img src="images/${e.id}.jpg" alt="${e.name} ${e.nickname} at the ${e.museum}, ${e.city}" loading="lazy">
      </button>
      <div class="placard">
        <p class="where">${e.museum} · ${e.city}</p>
        <h3><i>${e.name}</i> ${e.nickname ? `<span>${e.nickname}</span>` : ''}</h3>
        <dl>
          <div><dt>Lived</dt><dd>${e.age}</dd></div>
          <div><dt>Size</dt><dd>${e.length}</dd></div>
          <div><dt>Diet</dt><dd>${e.diet}</dd></div>
        </dl>
        <p class="blurb">${e.blurb}</p>
        <p class="credit">${creditLine(e.id)}</p>
      </div>`;
    card.querySelector('.frame').addEventListener('click', () => openLightbox(e));
    grid.appendChild(card);
  });
}

function openLightbox(e) {
  const c = credits[e.id] || {};
  lightbox.querySelector('img').src = `images/${e.id}.jpg`;
  lightbox.querySelector('img').alt = `${e.name} at the ${e.museum}`;
  lightbox.querySelector('.lb-text').innerHTML =
    `<strong><i>${e.name}</i> ${e.nickname}</strong> — ${e.museum}, ${e.city}<br>
     <small>Photo: ${c.artist || ''} · ${c.licenseUrl ? `<a href="${c.licenseUrl}" target="_blank" rel="noopener">${c.license}</a>` : (c.license || '')} · <a href="${c.page}" target="_blank" rel="noopener">source</a></small>`;
  lightbox.showModal();
}
lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', ev => { if (ev.target === lightbox) lightbox.close(); });

document.querySelectorAll('.chip').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGrid(btn.dataset.filter);
}));

function renderTimeline() {
  const start = 252, end = 66;
  const markers = document.getElementById('markers');
  [...exhibits].sort((a, b) => b.ma - a.ma).forEach((e, i) => {
    const pct = ((start - e.ma) / (start - end)) * 100;
    const m = document.createElement('div');
    m.className = 'tl-row marker-row';
    m.innerHTML = `<span class="label"><i>${e.name.split(' ')[0]}</i> <small>${e.age}</small></span>
      <div class="track"><span class="dot" style="left:${pct}%"></span></div>`;
    markers.appendChild(m);
  });
}

function renderCredits() {
  const list = document.getElementById('credit-list');
  exhibits.forEach(e => {
    const c = credits[e.id];
    if (!c) return;
    const li = document.createElement('li');
    li.innerHTML = `<a href="${c.page}" target="_blank" rel="noopener">${c.title}</a>
      <span>by ${c.artist}, ${c.licenseUrl ? `<a href="${c.licenseUrl}" target="_blank" rel="noopener">${c.license}</a>` : c.license}</span>`;
    list.appendChild(li);
  });
}

fetch('images/credits.json').then(r => r.json()).then(data => { credits = data; })
  .catch(() => {})
  .finally(() => { renderGrid(); renderTimeline(); renderCredits(); });
