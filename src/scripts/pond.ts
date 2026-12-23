export function setupPond(pond: HTMLElement) {
  const layer = pond.querySelector<HTMLElement>('[data-ripple-layer]');
  const button = pond.querySelector<HTMLButtonElement>('[data-ripple-button]');
  if (!layer || !button) return;

  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const syncPreference = () => {
    button.hidden = preference.matches;
    if (preference.matches) layer.replaceChildren();
  };

  syncPreference();
  preference.addEventListener('change', syncPreference);

  pond.addEventListener('click', (event) => {
    if (preference.matches || !(event.target instanceof Element)) return;

    const isRippleButton = button.contains(event.target);
    if (!isRippleButton && (event.detail === 0 || event.target.closest('a, button'))) return;

    // Convert viewport coordinates into coordinates inside the pond.
    const bounds = layer.getBoundingClientRect();
    const x = isRippleButton ? bounds.width * 0.75 : event.clientX - bounds.left;
    const y = isRippleButton ? bounds.height * 0.48 : event.clientY - bounds.top;

    const ripple = document.createElement('span');
    ripple.className = 'pond-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    layer.append(ripple);
  });
}
