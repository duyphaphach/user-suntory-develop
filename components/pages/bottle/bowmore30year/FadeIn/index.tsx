import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useRef, useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

const FadeIn = ({ children }: {
  children: JSX.Element
}) => {
  const childRef = useRef(null);

  useEffect(() => {
    const element = childRef.current;

    if (!element) return;

    // Calculate offset as 10% of the viewport height.
    const offset = window.innerHeight * 0.1;

    // Fade in up on mount (immediate animation)
    setTimeout(() => {
      gsap.fromTo(
        element,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'power1.out',
          duration: 0.6,
        })
      }
    );

    // start fade out up on scroll reach top 10% of the viewport height
    gsap.to(element, {
      opacity: 0,
      y: -offset,
      ease: 'power1.in',
      duration: 0.6,
      scrollTrigger: {
        trigger: element,
        start: 'top 10%', // animation starts when the element’s top is at 10% of the viewport height
        end: 'top -5%',   // animation ends when the element’s top is at 0% of the viewport height
        scrub: true,
      },
    });

    // Clean up ScrollTrigger instance on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return <div ref={childRef}>{children}</div>;
};

export default FadeIn;
