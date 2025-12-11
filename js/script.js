document.addEventListener('DOMContentLoaded', function() {
  // Initialize Lenis for smooth scrolling
  const lenis = new Lenis({
    smooth: true,
    direction: 'vertical',
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  // Update ScrollTrigger on Lenis scroll
  lenis.on('scroll', ScrollTrigger.update);

  gsap.registerPlugin(ScrollTrigger);

  const sections = gsap.utils.toArray('.photo-section');

  sections.forEach((section, index) => {
    const bg = section.dataset.bg;
    section.style.backgroundImage = `url(${bg})`;

    // Initial scale
    gsap.set(section, { scale: 1.05 });

    // Fade-in and translateY on enter
    gsap.to(section.querySelector('.content'), {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });

    // Zoom out on scroll
    ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.set(section, { scale: 1.05 - (progress * 0.05) });
      }
    });
  });
});

