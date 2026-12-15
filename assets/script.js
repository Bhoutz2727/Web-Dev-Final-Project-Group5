//Hamburger menu

const navToggler = document.querySelector('.navbar-toggler');
const mainNav = document.getElementById('mainNav');

function setMenu(open) {
  mainNav.classList.toggle('show', open);
  navToggler.setAttribute('aria-expanded', String(open));
}

navToggler.addEventListener('click', () => {
  setMenu(!mainNav.classList.contains('show'));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mainNav.classList.contains('show')) {
    setMenu(false);
    navToggler.focus();
  }
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});
  
  
//Dropdwon menus

const questions = document.querySelectorAll('.dropdown-question');

questions.forEach(button => {
    button.addEventListener('click', () => {
    const item = button.parentElement;
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.program-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.dropdown-question').setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
        item.classList.add('open');
        button.setAttribute('aria-expanded', 'true');
    }
});
});
