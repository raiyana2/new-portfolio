import type { CloudsEffect } from 'vanta/dist/vanta.clouds.min.js';

export function setupClouds(hero: HTMLElement) {
  const layer = hero.querySelector<HTMLElement>('[data-pond-clouds]');
  if (!layer) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let effect: CloudsEffect | undefined;
  let loading = false;

  const stop = () => {
    hero.removeAttribute('data-clouds-active');
    if (!effect) return;

    const renderer = effect.renderer;
    renderer?.domElement.removeEventListener('webglcontextlost', stop);
    effect.destroy();
    renderer?.dispose();
    effect = undefined;
  };

  const sync = async () => {
    if (!motion.matches) {
      stop();
      return;
    }
    if (effect || loading) return;

    loading = true;
    try {
      const [{ default: vanta }, three] = await Promise.all([
        import('vanta/dist/vanta.clouds.min.js'),
        import('three'),
      ]);
      if (!motion.matches || !layer.isConnected) return;

      // Vanta's UMD build can wrap the factory in a second default export.
      const clouds = typeof vanta === 'function' ? vanta : vanta.default;
      const candidate = clouds({
        el: layer,
        THREE: three,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
      });
      const renderer = candidate.renderer;
      if (!renderer || !layer.contains(renderer.domElement)) {
        renderer?.dispose();
        return;
      }

      effect = candidate;
      renderer.domElement.addEventListener('webglcontextlost', stop, { once: true });
      hero.setAttribute('data-clouds-active', '');
    } catch {
      // The pond illustration remains visible if the effect cannot load.
      layer.replaceChildren();
    } finally {
      loading = false;
    }
  };

  motion.addEventListener('change', sync);
  void sync();
}
