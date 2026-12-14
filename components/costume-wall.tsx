'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import { COSTUMES } from '@/lib/costumes';

gsap.registerPlugin(useGSAP);

/**
 * Every costume, and a stage that tries one on: picking a costume swaps it in with a hop and shows
 * its signature move. Tapping the stage plays the move again.
 */
export function CostumeWall() {
  const [picked, setPicked] = useState(COSTUMES[11]);
  const [moving, setMoving] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  const { contextSafe } = useGSAP({ scope: stage });

  const perform = contextSafe(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMoving(true);
    if (reduce) {
      gsap.delayedCall(1.1, () => setMoving(false));
      return;
    }
    gsap
      .timeline({ onComplete: () => setMoving(false) })
      .fromTo('[data-actor]', { y: 0, scaleX: 1, scaleY: 1 }, { y: 6, scaleX: 1.06, scaleY: 0.92, duration: 0.12, ease: 'power2.out' })
      .to('[data-actor]', { y: -26, scaleX: 0.96, scaleY: 1.05, rotation: -3, duration: 0.28, ease: 'power2.out' })
      .to('[data-actor]', { y: 0, scaleX: 1, scaleY: 1, rotation: 0, duration: 0.5, ease: 'bounce.out' })
      .to({}, { duration: 0.35 });
  });

  const pick = (i: number) => {
    setPicked(COSTUMES[i]);
    perform();
  };

  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div ref={stage} className="flex flex-col items-center text-center">
        <button type="button" onClick={perform} className="group relative w-48 sm:w-56" aria-label={`Play the ${picked.label} costume's move: ${picked.move}`}>
          <span className="absolute inset-x-6 bottom-1 h-6 rounded-[50%] bg-outline/15 blur-md" aria-hidden="true" />
          <div data-actor className="relative aspect-[120/188] origin-[50%_92%]">
            <Image src={`/mascot/costume-${picked.id}.svg`} alt="" width={120} height={188} className="mood" data-on={!moving} />
            <Image src={`/mascot/move-${picked.id}.svg`} alt="" width={120} height={188} className="mood" data-on={moving} />
          </div>
        </button>
        <p className="h3 mt-4">{picked.label}</p>
        <p className="text-outline/70">{picked.move}</p>
        <p className="mt-1 text-sm text-outline/55">{picked.unlock}</p>
      </div>

      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-5" aria-label="Costumes">
        {COSTUMES.map((c, i) => {
          const on = c.id === picked.id;
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-pressed={on}
                aria-label={`${c.label}: ${c.move}`}
                className={`flex w-full flex-col items-center rounded-2xl px-1 pt-2 pb-1.5 transition-colors ${on ? 'bg-outline text-helmet' : 'hover:bg-outline/8'}`}
              >
                <Image src={`/mascot/costume-${c.id}.svg`} alt="" width={120} height={188} className="h-auto w-[72%]" />
                <span className="mt-1 text-xs font-medium">{c.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
