import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useRef, useEffect } from 'react';
import BottleImage from './../../../../../public/images/bottle.png';

gsap.registerPlugin(ScrollTrigger);

export default function SectionAnimatedBottle() {
  const sectionRef = useRef(null);
  const bottleRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bottle = bottleRef.current;

    if (!section || !bottle) return;

    const offset = window.innerHeight * 0.6;

    // === 1. ScrollTrigger timeline (no actual animation, just gets progress)
    const scrollTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: `+=${window.innerHeight * 2}px`,
      scrub: true,
      markers: true,
      onUpdate: (self) => {
        console.log(self.progress);
        animTimeline.progress(self.progress);
      },
    });

    // === 2. Independent animation timeline (NOT connected to ScrollTrigger)
    const animTimeline = gsap.timeline({ paused: true });

    animTimeline
      .fromTo(
        bottle,
        { xPercent: 0, yPercent: 0, y: offset, scale: 1.5, rotate: 0.5 },
        { xPercent: 0, yPercent: 0, y: 0, scale: 1, rotate: 0.5 },
        0
      )
      .to(bottle, { xPercent: 55, yPercent: 0, y: 0, scale: 1.6, rotate: 6 }, 0.3)
      .to(bottle, { xPercent: -35, yPercent: 0, y: 0, scale: 1, rotate: 0,  }, 0.75);

    return () => {
      scrollTrigger.kill();
      animTimeline.kill();
    };
  }, []);

  return (
    <section className="section" id="section_bottle" ref={sectionRef}>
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
