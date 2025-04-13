import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useRef, useEffect, useState } from 'react';
import BottleImage from './../../../../../public/images/bottle.png';

gsap.registerPlugin(ScrollTrigger);

export default function SectionAnimatedBottle() {
  const sectionRef = useRef(null);
  const bottleRef = useRef(null);
  const [containerStyles, setContainerStyles] = useState(undefined);

  useEffect(() => {
    const section = sectionRef.current;
    const bottle = bottleRef.current;

    if (!section || !bottle) return;

    const scrollLimit = window.innerHeight * 2
    const offset = window.innerHeight * 0.6;
    const animTimeline = gsap.timeline({ paused: true });

    // Measure the scroll progress based on the container
    const scrollTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: `+=${scrollLimit}px`,
      scrub: true,
      markers: true,
      onUpdate: (self) => {
        animTimeline.progress(self.progress);

        if(self.progress < 1) {
          // When the animation is not finished or going backwards, need to make it fixed again
          setContainerStyles({
            position: 'fixed',
          });
        }

        if (self.progress >= 1) {
          setContainerStyles({
            position: 'absolute',
            // Pin the section at the end of animation, so it's overflowed when user keep scrolling
            transform: `translateY(${scrollLimit}px)`,
          });
        }
      },
    });

    // The actual timeline that handle animation
    animTimeline
      .fromTo(
        bottle,
        { xPercent: 0, yPercent: 0, y: offset, scale: 1.5, rotate: 0.5 },
        { xPercent: 0, yPercent: 0, y: 0, scale: 1, rotate: 0.5 },
        0
      )
      .to(bottle, { xPercent: 55, yPercent: 0, y: 0, scale: 1.6, rotate: 6 }, 0.3)
      .to(bottle, { xPercent: -35, yPercent: 0, y: 0, scale: 1, rotate: 0 }, 0.75);

    return () => {
      scrollTrigger.kill();
      animTimeline.kill();
    };
  }, []);

  return (
    <section
      style={containerStyles}
      className="section" id="section_bottle" ref={sectionRef}>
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
