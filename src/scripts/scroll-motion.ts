import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function setupScrollMotion() {
  gsap.registerPlugin(ScrollTrigger);

  // GSAP reverts these animations if the visitor switches to reduced motion.
  const motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    for (const section of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
      gsap.from(section, {
        y: 24,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 90%', once: true },
      });
    }

    const hero = document.querySelector<HTMLElement>('[data-pond]');
    const image = hero?.querySelector<HTMLElement>('[data-pond-image]');
    if (hero && image) {
      gsap.to(image, {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
    }
  });
}
