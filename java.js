// Animações com GSAP
document.addEventListener('DOMContentLoaded', () => {
  // Registrar ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Animação Hero
  gsap.from("#hero-title", { opacity: 0, y: 50, duration: 1, delay: 0.5 });
  gsap.from("#hero-subtitle", { opacity: 0, y: 50, duration: 1, delay: 1 });
  gsap.from("#hero-btn", { opacity: 0, y: 50, duration: 1, delay: 1.5 });

  // Animação Sobre
  gsap.from("#sobre h2", {
    scrollTrigger: "#sobre",
    opacity: 0,
    y: 50,
    duration: 1
  });
  gsap.from("#sobre p", {
    scrollTrigger: "#sobre",
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.2
  });

  // Animação Serviços
  gsap.from("#servicos h2", {
    scrollTrigger: "#servicos",
    opacity: 0,
    y: 50,
    duration: 1
  });
  gsap.from(".card", {
    scrollTrigger: "#servicos",
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2,
    delay: 0.2
  });

  // Animação Projetos
  gsap.from("#projetos h2", {
    scrollTrigger: "#projetos",
    opacity: 0,
    y: 50,
    duration: 1
  });
  gsap.from(".project", {
    scrollTrigger: "#projetos",
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2,
    delay: 0.2
  });

  // Animação Benefícios
  gsap.from("#beneficios h2", {
    scrollTrigger: "#beneficios",
    opacity: 0,
    y: 50,
    duration: 1
  });
  gsap.from("#beneficios li", {
    scrollTrigger: "#beneficios",
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.1,
    delay: 0.2
  });

  // Animação CTA
  gsap.from("#cta h2", {
    scrollTrigger: "#cta",
    opacity: 0,
    y: 50,
    duration: 1
  });
  gsap.from("#cta p", {
    scrollTrigger: "#cta",
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.2
  });
  gsap.from("#cta .btn-primary", {
    scrollTrigger: "#cta",
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.4
  });

  // Animação Footer
  gsap.from("#footer p", {
    scrollTrigger: "#footer",
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2
  });
});