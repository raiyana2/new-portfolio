declare module 'vanta/dist/vanta.clouds.min.js' {
  import type { WebGLRenderer } from 'three';

  interface CloudsOptions {
    el: HTMLElement;
    THREE: typeof import('three');
    backgroundColor?: number;
    skyColor?: number;
    cloudColor?: number;
    cloudShadowColor?: number;
    sunColor?: number;
    sunGlareColor?: number;
    sunlightColor?: number;
    speed?: number;
    mouseControls: boolean;
    touchControls: boolean;
    gyroControls: boolean;
    minHeight: number;
    minWidth: number;
  }

  export interface CloudsEffect {
    renderer?: WebGLRenderer | null;
    destroy(): void;
  }

  type CloudsFactory = (options: CloudsOptions) => CloudsEffect;
  const clouds: CloudsFactory | { default: CloudsFactory };
  export default clouds;
}
