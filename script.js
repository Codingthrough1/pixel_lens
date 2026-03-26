const hero = document.querySelector('.hero');
hero.addEventListener('mouseover', () => { hero.style.backgroundSize = '110%'; });
hero.addEventListener('mouseout', () => { hero.style.backgroundSize = '100%'; });