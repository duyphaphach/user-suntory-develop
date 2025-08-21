'use client';

import gsap from 'gsap';
import { useRef, useEffect } from 'react';

const FadeUpOut = ({ children }: { children: JSX.Element }) => {
  const childRef = useRef(null);

  useEffect(() => {
    let scrollTriggerInstance: any;

    const init = async () => {
      const ScrollTrigger = (await import('gsap/dist/ScrollTrigger')).default;
      gsap.registerPlugin(ScrollTrigger);

      const element = childRef.current;
      if (!element) return;

      const offset = window.innerHeight * 0.1;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: 'top 90%',
          end: 'top 5%',
          scrub: true,
        },
      });

      tl.fromTo(element, { opacity: 0, y: offset }, { opacity: 1, y: 0, ease: 'power1.out', duration: 0.4 }).to(
        element,
        { opacity: 0, y: -offset, ease: 'power1.in', duration: 0.4 },
      );

      scrollTriggerInstance = tl.scrollTrigger;
    };

    init();

    return () => {
      scrollTriggerInstance?.kill();
    };
  }, []);

  return <div ref={childRef}>{children}</div>;
};

export default FadeUpOut;
