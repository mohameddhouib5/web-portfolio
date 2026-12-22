function afficher(){
  const ids=['apropos','recherche','publications','parcours','contact'];
  const h=location.hash.slice(1), page=ids.includes(h)?h:'accueil';
  document.querySelector('aside').hidden=page!=='accueil';
  ids.forEach(i=>document.getElementById(i).hidden=i!==page);
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  scrollTo(0,0);
}
addEventListener('hashchange',afficher);afficher();