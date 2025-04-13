import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useRef, useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

const FadeUpOut = ({ children }: {
  children: JSX.Element
}) => {
  const childRef = useRef(null);

  useEffect(() => {
    const element = childRef.current;

    if (!element) return;

    const offset = window.innerHeight * 0.1;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: 'top 90%',
        end: 'top 5%',
        scrub: true,
      }
    });

    tl.fromTo(
      element,
      { opacity: 0, y: offset },
      { opacity: 1, y: 0, ease: 'power1.out', duration: 0.4 }
    ).to(
      element,
      { opacity: 0, y: -offset, ease: 'power1.in', duration: 0.4 }
    );

    return () => {
      tl?.scrollTrigger?.kill();
    };
  }, []);

  return (
    <div ref={childRef}>
      {children}
    </div>
  );
};

export default FadeUpOut;
