'use client';
import gsap from 'gsap';
import { useRef, useEffect } from 'react';

const FadeIn = ({ children }: { children: JSX.Element }) => {
  const childRef = useRef(null);

  useEffect(() => {
    let scrollTrigger: any;

    const init = async () => {
      const ScrollTriggerModule = await import('gsap/dist/ScrollTrigger');
      scrollTrigger = ScrollTriggerModule.default;
      gsap.registerPlugin(scrollTrigger);

      const element = childRef.current;
      if (!element) return;

      const offset = window.innerHeight * 0.1;

      // Fade in when component mounts
      setTimeout(() => {
        gsap.fromTo(
          element,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'power1.out',
            duration: 0.6,
          },
        );
      });

      // Fade out on scroll
      gsap.to(element, {
        opacity: 0,
        y: -offset,
        ease: 'power1.in',
        duration: 0.6,
        scrollTrigger: {
          trigger: element,
          start: 'top 10%',
          end: 'top -5%',
          scrub: true,
        },
      });
    };

    init();

    return () => {
      if (scrollTrigger) {
        scrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
      }
    };
  }, []);

  return <div ref={childRef}>{children}</div>;
};

export default FadeIn;
