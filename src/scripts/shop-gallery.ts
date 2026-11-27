import type { ShopProduct } from '../data/shop';

export class ShopGallery extends HTMLElement {
  connectedCallback() {
    const entries: NonNullable<ShopProduct['gallery']> = JSON.parse(this.dataset.images!);
    const image = this.querySelector('img')!;
    const controls = this.querySelector<HTMLElement>('.gallery-controls')!;
    const color = this.querySelector<HTMLElement>('[data-color]')!;
    const pause = this.querySelector<HTMLButtonElement>('[data-pause]')!;
    const error = this.querySelector<HTMLElement>('.gallery-error')!;
    const card = this.closest('article')!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    let index = 0;
    let paused = motion.matches;
    let visible = false;
    let hovered = card.matches(':hover');
    let focused = card.contains(document.activeElement);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let request = 0;
    const loaded = new Map<string, Promise<void>>();
    const canCycle = () => !paused && visible && !hovered && !focused && !document.hidden && this.isConnected;
    const schedule = () => {
      clearTimeout(timer);
      if (canCycle()) timer = setTimeout(() => void show((index + 1) % entries.length, true), 6500);
    };
    const updatePause = () => {
      pause.textContent = paused ? 'Resume' : 'Pause';
      pause.setAttribute('aria-label', `${paused ? 'Resume' : 'Pause'} color cycling for ${card.querySelector('h3')!.textContent}`);
    };
    const show = async (next: number, automatic = false) => {
      clearTimeout(timer);
      const ticket = ++request;
      const entry = entries[next];
      try {
        if (!loaded.has(entry.image.src)) {
          const pending = new Image();
          pending.referrerPolicy = 'no-referrer';
          pending.src = entry.image.src;
          loaded.set(entry.image.src, pending.decode());
        }
        await loaded.get(entry.image.src);
        if (ticket !== request || !this.isConnected || (automatic && !canCycle())) return;
        image.src = entry.image.src;
        image.alt = entry.image.alt;
        index = next;
        color.textContent = entry.color;
        for (const button of this.querySelectorAll<HTMLButtonElement>('[data-index]')) {
          button.setAttribute('aria-pressed', String(Number(button.dataset.index) === index));
        }
        error.hidden = true;
      } catch (cause) {
        loaded.delete(entry.image.src);
        if (ticket !== request || !this.isConnected) return;
        paused = true;
        updatePause();
        error.textContent = `Could not load the ${entry.color} preview. The previous image is still shown. Try selecting the color again.`;
        error.hidden = false;
        console.error('Shop color preview failed to load', entry.image.src, cause);
      } finally {
        schedule();
      }
    };
    const manual = (next: number) => {
      paused = true;
      updatePause();
      void show(next);
    };
    const options = { signal: events.signal };
    pause.addEventListener('click', () => { paused = !paused; updatePause(); schedule(); }, options);
    this.querySelector('[data-previous]')!.addEventListener('click', () => manual((index + entries.length - 1) % entries.length), options);
    this.querySelector('[data-next]')!.addEventListener('click', () => manual((index + 1) % entries.length), options);
    for (const button of this.querySelectorAll<HTMLButtonElement>('[data-index]')) {
      button.addEventListener('click', () => manual(Number(button.dataset.index)), options);
    }
    card.addEventListener('pointerenter', () => { hovered = true; schedule(); }, options);
    card.addEventListener('pointerleave', () => { hovered = false; schedule(); }, options);
    card.addEventListener('focusin', () => { focused = true; schedule(); }, options);
    card.addEventListener('focusout', () => {
      queueMicrotask(() => { focused = card.contains(document.activeElement); schedule(); });
    }, options);
    document.addEventListener('visibilitychange', schedule, options);
    motion.addEventListener('change', () => { if (motion.matches) paused = true; updatePause(); schedule(); }, options);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && entry.intersectionRatio >= .25; schedule(); }, { threshold: [.25] });
    observer.observe(image);
    updatePause();
    controls.hidden = false;
    this.cleanup = () => { ++request; clearTimeout(timer); events.abort(); observer.disconnect(); };
  }

  private cleanup?: () => void;
  disconnectedCallback() { this.cleanup?.(); }
}
