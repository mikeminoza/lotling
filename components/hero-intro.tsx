'use client';

import { useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

/**
 * The page's one opening sequence: the headline lines rise out of their masks, the words and
 * buttons settle, the Today card slides up and the mascot pops onto it, then its line appears.
 * Elements opt in with data-intro="line" | "fade" | "card" | "mascot" | "after".
 * With reduced motion everything is simply there.
 */
export function HeroIntro({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      document.documentElement.classList.add('intro-ran');
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(q('[data-intro]'), { opacity: 1 });
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'power3.out', duration: 0.7 } })
          .fromTo(q('[data-intro="line"]'), { yPercent: 110, opacity: 1 }, { yPercent: 0, duration: 0.95, ease: 'power4.out', stagger: 0.09 })
          .fromTo(q('[data-intro="fade"]'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, stagger: 0.07 }, '-=0.6')
          .fromTo(q('[data-intro="card"]'), { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.85 }, '-=0.65')
          .fromTo(
            q('[data-intro="mascot"]'),
            { opacity: 0, y: 36, scale: 0.45, transformOrigin: '50% 95%' },
            { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'back.out(1.8)' },
            '-=0.5',
          )
          .fromTo(q('[data-intro="after"]'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 }, '-=0.25');
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
