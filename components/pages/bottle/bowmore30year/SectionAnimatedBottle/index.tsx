'use client';
import gsap from 'gsap';
import { useRef, useEffect, useState } from 'react';
import BottleImage from './../../../../../public/images/bottle.png';

export default function SectionAnimatedBottle() {
  const sectionRef = useRef(null);
  const bottleRef = useRef(null);
  const [containerStyles, setContainerStyles] = useState(undefined);

  useEffect(() => {
    let scrollTriggerInstance: any;
    let animTimeline: gsap.core.Timeline;

    const init = async () => {
      const ScrollTrigger = (await import('gsap/dist/ScrollTrigger')).default;
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      const bottle = bottleRef.current;

      if (!section || !bottle) return;

      const scrollLimit = window.innerHeight * 2;
      const offset = window.innerHeight * 0.6;

      animTimeline = gsap.timeline({ paused: true });

      scrollTriggerInstance = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${scrollLimit}px`,
        scrub: true,
        markers: true,
        onUpdate: (self) => {
          animTimeline.progress(self.progress);

          if (self.progress < 1) {
            setContainerStyles({ position: 'fixed' });
          } else {
            setContainerStyles({
              position: 'absolute',
              transform: `translateY(${scrollLimit}px)`,
            });
          }
        },
      });

      animTimeline
        .fromTo(
          bottle,
          { xPercent: 0, yPercent: 0, y: offset, scale: 1.5, rotate: 0.5 },
          { xPercent: 0, yPercent: 0, y: 0, scale: 1, rotate: 0.5 },
          0,
        )
        .to(bottle, { xPercent: 55, yPercent: 0, y: 0, scale: 1.6, rotate: 6 }, 0.3)
        .to(bottle, { xPercent: -35, yPercent: 0, y: 0, scale: 1, rotate: 0 }, 0.75);
    };

    init();

    return () => {
      scrollTriggerInstance?.kill();
      animTimeline?.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} style={containerStyles} className="section" id="section_bottle">
      <img
        ref={bottleRef}
        className="animated graphics"
        width={776}
        height={1107}
        src={BottleImage}
        alt="Bottle"
        loading="lazy"
      />
    </section>
  );
}
