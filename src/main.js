const icon = (name, size = 18) => {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z"/>',
    book: '<path d="M4 5a3 3 0 0 1 3-3h13v17H7a3 3 0 0 0-3 3Z"/><path d="M4 5v17M8 6h8"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M17 9h4M3 15h4M17 15h4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    facebook: '<path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9c0-1 .4-1 1-1Z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/>',
    linkedin: '<path d="M6 9v11M6 5v.01M10 20V9h4v2c1-2 6-3 6 3v6M3 9h6"/>',
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.arrow}</svg>`
}
const mark = '<div class="mark" aria-hidden="true"><span></span><span></span><span></span><span></span></div>'
const navItems = [['Le laboratoire','laboratoire'],['Axes de recherche','axes'],['Projets','projets'],['Publications','publications'],['Actualités','actualites']]
const nav = navItems.map(([label,id]) => `<button data-go="${id}">${label}</button>`).join('')

const axes = [
  ['01','Images, mémoires & patrimoines','Documenter les gestes, les récits et les patrimoines vivants de l’Extrême-Nord.','book','ochre'],
  ['02','Cultures visuelles contemporaines','Interroger la photographie, le cinéma et les nouveaux usages numériques.','film','green'],
  ['03','Territoires & transformations','Observer les mutations sociales, urbaines et environnementales par l’image.','pin','red'],
]
const projects = [
  ['Film ethnographique','Gestes de terre','Mokolo · 2024','https://images.unsplash.com/photo-1629203849820-fdd70d49c38e?auto=format&fit=crop&w=1200&q=85'],
  ['Archives visuelles','Mémoires du marché','Maroua · 2023—25','https://images.unsplash.com/photo-1553084605-6942f4a22e16?auto=format&fit=crop&w=1200&q=85'],
  ['Recherche-création','Habiter le Sahel','Diamaré · 2025','https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&w=1200&q=85'],
]
const news = [
  ['18','JUIN','Séminaire','Filmer la parole : éthique, présence et restitution','14h00 · Campus de Kongola'],
  ['04','JUIL.','Projection','Regards croisés — sélection de films étudiants','18h30 · Institut des Beaux-Arts'],
  ['12','SEPT.','Appel à contributions','Images et savoirs situés dans le bassin du lac Tchad','Date limite de soumission'],
]

document.querySelector('#root').innerHTML = `
<div class="site-shell">
<header class="header">
  <a class="brand" href="#top" aria-label="Accueil LAVC">${mark}<span class="brand-copy"><strong>LAVC</strong><small>Université de Maroua</small></span></a>
  <nav class="nav" aria-label="Navigation principale">${nav}<button class="mobile-contact" data-go="contact">Nous contacter</button></nav>
  <div class="header-actions"><button class="icon-btn" aria-label="Rechercher">${icon('search')}</button><button class="contact-btn" data-go="contact">Contact ${icon('arrow',16)}</button><button class="menu-btn" aria-label="Ouvrir le menu">${icon('menu',24)}</button></div>
</header>
<main>
<section class="hero" id="top"><div class="hero-photo"></div><div class="hero-overlay"></div><div class="hero-pattern"></div>
  <div class="hero-content"><div class="eyebrow"><span></span> Laboratoire de recherche · Université de Maroua</div><h1>Voir autrement.<br><em>Comprendre ensemble.</em></h1><p>Nous explorons les sociétés et les cultures par l’image, au croisement de la recherche, de la création et de la transmission.</p><div class="hero-ctas"><button class="primary-btn" data-go="laboratoire">Découvrir le laboratoire ${icon('arrow')}</button><button class="play-btn" data-go="projets"><span>${icon('play',23)}</span> Voir nos films</button></div></div>
  <div class="hero-index"><span>MAROUA</span><b>10°35'N</b><span>CAMEROUN</span></div><button class="scroll-cue" data-go="laboratoire"><span></span> DÉFILER</button>
</section>
<section class="intro section-pad" id="laboratoire"><div class="section-label">À propos du LAVC <span></span></div><div class="intro-grid"><h2>Un espace de recherche<br>ancré dans son <em>territoire</em></h2><div class="intro-copy"><p>Le Laboratoire d’Anthropologie Visuelle et Culturelle réunit chercheurs, artistes et étudiants autour d’une conviction : les images ne sont pas de simples illustrations, mais des formes de connaissance à part entière.</p><a href="#axes">Notre histoire et notre mission ${icon('arrow',17)}</a></div></div><div class="stats"><div><strong>18</strong><span>chercheurs<br>associés</span></div><div><strong>06</strong><span>projets<br>en cours</span></div><div><strong>42</strong><span>films & archives<br>accessibles</span></div><div><strong>09</strong><span>partenaires<br>académiques</span></div></div></section>
<section class="axes section-pad" id="axes"><div class="axes-head"><div><div class="section-label light">Nos axes de recherche <span></span></div><h2>Explorer par l’image</h2></div><p>Trois champs complémentaires pour penser les liens entre regards, sociétés et territoires.</p></div><div class="axes-grid">${axes.map(([n,t,d,i,c])=>`<article class="axis-card ${c}"><div class="axis-top"><span>${n}</span>${icon(i,30)}</div><h3>${t}</h3><p>${d}</p><button aria-label="Découvrir ${t}">${icon('arrow')}</button></article>`).join('')}</div></section>
<section class="projects section-pad" id="projets"><div class="projects-head"><div><div class="section-label">Projets récents <span></span></div><h2>Terrains, films<br>& récits</h2></div><button class="text-btn">Tous les projets ${icon('arrow',17)}</button></div><div class="project-grid">${projects.map(([tag,title,place,img],i)=>`<article class="project-card p${i+1}"><img src="${img}" alt=""><div class="project-shade"></div><div class="project-copy"><span>${tag}</span><h3>${title}</h3><p>${place}</p></div><button aria-label="Voir ${title}">${icon('arrow',24)}</button></article>`).join('')}</div></section>
<section class="quote-band"><div class="quote-art">${mark}</div><blockquote>« Filmer, c’est entrer en relation — avec un lieu, une mémoire, une voix. »</blockquote><span>— Manifeste du laboratoire</span></section>
<section class="news section-pad" id="actualites"><div class="news-head"><div><div class="section-label">Agenda & actualités <span></span></div><h2>Au laboratoire</h2></div><button class="text-btn">Toutes les actualités ${icon('arrow',17)}</button></div><div class="news-list">${news.map(([day,month,type,title,meta])=>`<article><div class="date"><strong>${day}</strong><span>${month}</span></div><div class="news-copy"><span>${type}</span><h3>${title}</h3><p>${icon('calendar',14)} ${meta}</p></div><button aria-label="Lire ${title}">${icon('arrow',22)}</button></article>`).join('')}</div></section>
<section class="publications section-pad" id="publications"><div class="publication-visual"><div class="book-cover"><small>CAHIERS DU LAVC · N°04</small>${mark}<strong>REGARDS<br>SITUÉS</strong><span>Images, mémoires<br>et territoires</span></div></div><div class="publication-copy"><div class="section-label light">Dernière publication <span></span></div><h2>Regards situés</h2><h3>Images, mémoires et territoires</h3><p>Ce quatrième numéro des Cahiers du LAVC rassemble des recherches menées au Cameroun et dans le bassin du lac Tchad, et interroge les manières de produire des savoirs avec — et par — les images.</p><div class="publication-meta"><span>${icon('book',17)} 212 pages</span><span>Parution 2025</span></div><button class="primary-btn pale">Découvrir la publication ${icon('arrow')}</button></div></section>
<section class="join section-pad" id="contact"><div class="join-pattern"></div><div><div class="section-label light">Collaborer avec nous <span></span></div><h2>Une idée, un terrain,<br>un projet à partager ?</h2></div><div><p>Le laboratoire accueille les collaborations scientifiques, artistiques et pédagogiques. Écrivons ensemble de nouvelles manières de voir.</p><a href="mailto:lavc@univ-maroua.cm">Nous écrire ${icon('arrow')}</a></div></section>
</main>
<footer><div class="footer-main"><div class="footer-brand"><a class="brand" href="#top">${mark}<span class="brand-copy"><strong>LAVC</strong><small>Université de Maroua</small></span></a><p>Laboratoire d’Anthropologie<br>Visuelle et Culturelle</p></div><div><h4>Navigation</h4>${navItems.slice(0,4).map(([l,id])=>`<button data-go="${id}">${l}</button>`).join('')}</div><div><h4>Ressources</h4><button>Archives audiovisuelles</button><button>Cahiers du LAVC</button><button>Espace étudiants</button><button>Appels & opportunités</button></div><div><h4>Nous trouver</h4><p>${icon('pin',15)} Campus de Kongola<br>Maroua, Extrême-Nord<br>Cameroun</p><p>${icon('mail',15)} lavc@univ-maroua.cm</p></div></div><div class="footer-bottom"><span>© 2026 LAVC — Université de Maroua</span><span>Mentions légales · Politique de confidentialité</span><div>${icon('facebook',16)}${icon('instagram',16)}${icon('linkedin',16)}</div></div></footer>
</div>`

const header = document.querySelector('.header')
const navEl = document.querySelector('.nav')
const menuButton = document.querySelector('.menu-btn')
let menuOpen = false
const toggleMenu = () => {
  menuOpen = !menuOpen
  navEl.classList.toggle('open', menuOpen)
  menuButton.innerHTML = icon(menuOpen ? 'close' : 'menu', 24)
  menuButton.setAttribute('aria-label', menuOpen ? 'Fermer le menu' : 'Ouvrir le menu')
}
menuButton.addEventListener('click', toggleMenu)
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => {
  document.getElementById(button.dataset.go)?.scrollIntoView({ behavior:'smooth' })
  if (menuOpen) toggleMenu()
}))
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 30), { passive:true })
