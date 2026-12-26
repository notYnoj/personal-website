const calm = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Picking a link grows it until it fills the screen, then opens its page.
 * `shape` says what grows: where it starts, where it ends, in any CSS that can animate.
 * Meanwhile the page has the class `going` and the link has `picked`.
 */
export function growInto(links: Iterable<Element>, shape: (link: Element) => [from: Keyframe, to: Keyframe], delay = 0) {
  const wipe = document.createElement('div');
  wipe.className = 'wipe';
  wipe.hidden = true;
  document.body.append(wipe);
  let leaving = 0;

  for (const link of links) {
    link.addEventListener('click', (event) => {
      const e = event as MouseEvent;
      // Leave new tabs alone, and let a second click skip the animation.
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm.matches || leaving) return;
      e.preventDefault();
      const frames = shape(link);
      link.classList.add('picked');
      document.body.classList.add('going');
      wipe.hidden = false;
      wipe.animate(frames, { duration: 620, delay, easing: 'cubic-bezier(0.7, 0, 0.25, 1)', fill: 'both' });
      leaving = window.setTimeout(() => location.assign(link.getAttribute('href')!), delay + 620);
    });
  }

  // The Back button can restore this page exactly as it was left, mid-animation.
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = 0;
    wipe.hidden = true;
    wipe.getAnimations().forEach((a) => a.cancel());
    document.querySelectorAll('.going, .picked').forEach((el) => el.classList.remove('going', 'picked'));
  });
}
