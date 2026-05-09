const loader = document.getElementById('loader');
window.addEventListener('load', () => { setTimeout(() => loader.classList.add('hidden'), 650); });

const mainNav = document.getElementById('mainNav');
const mobileToggle = document.getElementById('mobileToggle');
const overlayBg = document.getElementById('overlayBg');

const closeMobileMenu = () => {
  mainNav.classList.remove('open');
  mobileToggle.classList.remove('active');
  document.body.classList.remove('menu-open');
  overlayBg.classList.remove('active');
};

mobileToggle.addEventListener('click', (event) => {
  event.stopPropagation();
  mainNav.classList.toggle('open');
  mobileToggle.classList.toggle('active');
  document.body.classList.toggle('menu-open');
  overlayBg.classList.toggle('active');
});

document.addEventListener('click', (event) => {
  if (window.innerWidth < 900 && !event.target.closest('nav') && !event.target.closest('#mobileToggle')) {
    closeMobileMenu();
  }
});

overlayBg.addEventListener('click', () => closeMobileMenu());

const resetHeroVisibility = () => {
  const heroEls = document.querySelectorAll('.hero-content, .hero-content h1, .hero-content p, .hero-buttons .btn, .stats .stat');
  heroEls.forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
};

const runAnimations = () => {
  if (typeof gsap === 'undefined') {
    resetHeroVisibility();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.brand', {opacity:0, y:-15, duration:.7, ease:'power2.out', delay:.4});
  gsap.from('.nav-inner a', {opacity:0, y:-10, duration:.5, stagger:.06, delay:.5, ease:'power2.out'});

  gsap.from('.hero h1', {opacity:0, y:30, duration:1.2, delay:.9, ease:'expo.out'});
  gsap.from('.hero p', {opacity:0, y:25, duration:.85, delay:1.05, ease:'power2.out'});
  gsap.from('.hero-buttons .btn', {opacity:0, y:20, duration:.8, delay:1.2, stagger:0.12, ease:'power2.out'});
  gsap.from('.stats .stat', {opacity:0, y:18, duration:.9, delay:1.35, stagger:0.12, ease:'power2.out'});

  gsap.utils.toArray('section, .card, .service-card, .project, .feature, .contact-card').forEach(el => {
    gsap.from(el, {duration:1.1, opacity:0, y:22, delay:.1, ease:'power2.out', scrollTrigger:{trigger:el, start:'top 85%', toggleActions:'play none none none'}});
  });

  ScrollTrigger.refresh();
};

document.addEventListener('DOMContentLoaded', () => {
  resetHeroVisibility();
  runAnimations();
});

const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
const particles = [];

const vector = () => ({x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx:(Math.random()*0.8-0.4), vy:(Math.random()*0.9-0.5), size:(Math.random()*1.5+0.5)});

const adjust = () => {
  canvas.width = innerWidth; canvas.height = innerHeight;
};

const create = () => {while (particles.length < 120) particles.push(vector());};

const draw = () => {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = 'rgba(3, 9, 27, .25)';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  particles.forEach((p,i)=>{
    p.x += p.vx; p.y += p.vy;
    if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if(p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(8, 220, 255, .86)';
    ctx.fill();

    for(let j=i+1;j<particles.length;j++){
      const q = particles[j];
      const dx = p.x - q.x, dy = p.y - q.y, dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<110){
        ctx.strokeStyle = `rgba(10,211,255,${(1-dist/110)*0.13})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x,p.y);
        ctx.lineTo(q.x,q.y);
        ctx.stroke();
      }
    }
  });
  requestAnimationFrame(draw);
};

adjust(); create(); draw();
window.addEventListener('resize', () => {adjust(); create();});

const form = document.getElementById('contactForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('.submit-btn');
  btn.textContent='Enviando...';
  setTimeout(() => {
    btn.textContent='Mensagem enviada';
    form.reset();
    setTimeout(()=>btn.textContent='Enviar mensagem',1400);
  },1200);
});

document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 14;
  const y = (e.clientY / window.innerHeight - 0.5) * 14;
  document.querySelector('.hero-content').style.transform = `translate(${x}px, ${y}px)`;
});