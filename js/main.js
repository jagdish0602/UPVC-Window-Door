const nav = document.querySelector('.topnav');
window.addEventListener('scroll', () => nav?.classList.toggle('scrolled', scrollY > 40));
const menuBtn = document.querySelector('.menu-btn'), mobile = document.querySelector('.mobile-panel');
menuBtn?.addEventListener('click', () => { mobile.classList.toggle('open'); menuBtn.textContent = mobile.classList.contains('open') ? '×' : '☰' });
document.querySelectorAll('.mobile-panel a, .mobile-close-btn').forEach(el => el.addEventListener('click', () => { mobile?.classList.remove('open'); if (menuBtn) menuBtn.textContent = '☰' }));
const heroImg = document.querySelector('#heroImage');
const heroImages = ['assets/images/hero-window.jpg', 'assets/images/hero-window.jpg', 'assets/images/hero-window.jpg'];
let heroIndex = 0;
let heroTimer = setInterval(() => changeHero(1), 4000);
function resetHeroTimer() { clearInterval(heroTimer); heroTimer = setInterval(() => changeHero(1), 4000) }
document.querySelector('.hero-arrow.left')?.addEventListener('click', () => { changeHero(-1); resetHeroTimer() });
document.querySelector('.hero-arrow.right')?.addEventListener('click', () => { changeHero(1); resetHeroTimer() });
function changeHero(dir) { if (!heroImg) return; heroIndex = (heroIndex + dir + heroImages.length) % heroImages.length; heroImg.style.opacity = '0'; setTimeout(() => { heroImg.src = heroImages[heroIndex]; heroImg.style.opacity = '1' }, 180) }
const customize = document.querySelector('.customizer'), fab = document.querySelector('.customize-fab');
fab?.addEventListener('click', () => customize.classList.add('open')); document.querySelector('.customizer .close')?.addEventListener('click', () => customize.classList.remove('open'));
document.querySelector('#accentPicker')?.addEventListener('input', e => document.documentElement.style.setProperty('--accent', e.target.value));
document.querySelector('#fontPicker')?.addEventListener('change', e => document.documentElement.style.setProperty('--serif', e.target.value));
document.querySelector('#heroTitle')?.addEventListener('input', e => { const t = document.querySelector('#heroTitleTarget'); if (t) t.innerHTML = e.target.value });
document.querySelector('#imagePicker')?.addEventListener('change', e => { const f = e.target.files[0]; if (f && heroImg) heroImg.src = URL.createObjectURL(f) });
const revealEls = document.querySelectorAll('.reveal'); const observer = new IntersectionObserver(entries => entries.forEach(x => { if (x.isIntersecting) { x.target.animate([{ opacity: 0, transform: 'translateY(25px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }); observer.unobserve(x.target) } }), { threshold: .12 }); revealEls.forEach(el => observer.observe(el));
document.querySelectorAll('.faq-q').forEach(btn => btn.addEventListener('click', () => { const a = btn.nextElementSibling; const open = a.style.maxHeight; a.style.maxHeight = open ? null : a.scrollHeight + 'px'; btn.querySelector('span').textContent = open ? '+' : '−' }));
document.querySelectorAll('.filter button').forEach(btn => btn.addEventListener('click', () => { document.querySelectorAll('.filter button').forEach(b => b.classList.remove('active')); btn.classList.add('active'); const f = btn.dataset.filter; document.querySelectorAll('.project-item').forEach(item => item.style.display = f === 'all' || item.dataset.category === f ? 'flex' : 'none') }));

// Split Text Reveal
const headings = document.querySelectorAll('h1, h2');
headings.forEach(heading => {
    let html = heading.innerHTML;
    let parts = html.split(/<br\s*\/?>/i);
    if (parts.length === 1) {
        const textWords = html.split(' ');
        if (textWords.length > 1) {
            const mid = Math.ceil(textWords.length / 2);
            const topHtml = textWords.slice(0, mid).join(' ');
            const bottomHtml = textWords.slice(mid).join(' ');
            heading.innerHTML = `<span class="split-heading"><span class="split-line top">${topHtml}</span> <span class="split-line bottom">${bottomHtml}</span></span>`;
        } else {
            heading.innerHTML = `<span class="split-heading"><span class="split-line top">${html}</span></span>`;
        }
    } else {
        const topHtml = parts[0];
        const bottomHtml = parts.slice(1).join('<br>');
        heading.innerHTML = `<span class="split-heading"><span class="split-line top">${topHtml}</span><br><span class="split-line bottom">${bottomHtml}</span></span>`;
    }
});
const headingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelector('.split-heading')?.classList.add('is-visible');
            headingObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.22 });
headings.forEach(h => headingObserver.observe(h));
