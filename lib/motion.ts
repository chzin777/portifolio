import { useEffect, useRef } from "react";

/** Pausa as animações CSS do elemento (classe .anim-off) enquanto ele está fora da tela. */
export function usePauseOffscreen<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle("anim-off", !entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

const START_DELAY = 2500;
const SAMPLE_MS = 1200;
const SLOW_FRAME = 28; // ms: abaixo de ~36 quadros por segundo

/** Mede a fluidez real logo após abrir; se a máquina não acompanha, a classe .lite desliga as animações contínuas. */
export function useLiteMode() {
  useEffect(() => {
    let raf = 0;
    const timer = setTimeout(() => {
      const frames: number[] = [];
      const start = performance.now();
      let last = start;
      const tick = (now: number) => {
        frames.push(now - last);
        last = now;
        if (now - start < SAMPLE_MS) {
          raf = requestAnimationFrame(tick);
          return;
        }
        frames.sort((a, b) => a - b);
        const median = frames[Math.floor(frames.length / 2)];
        if (!document.hidden && median > SLOW_FRAME) document.documentElement.classList.add("lite");
      };
      raf = requestAnimationFrame(tick);
    }, START_DELAY);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);
}
