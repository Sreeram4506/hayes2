import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  className?: string;
}

const AboutSection = ({ className = '' }: AboutSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(
        labelRef.current,
        { x: '-6vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Headline lines stagger
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.headline-line');
        scrollTl.fromTo(
          lines,
          { x: '-40vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.06, ease: 'power3.out' },
          0.02
        );
      }

      scrollTl.fromTo(
        lineRef.current,
        { scaleY: 0 },
        { scaleY: 1, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(
        bodyRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.headline-line');
        scrollTl.fromTo(
          lines,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in', stagger: 0.02 },
          0.7
        );
      }

      scrollTl.fromTo(
        bodyRef.current,
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        lineRef.current,
        { scaleY: 1 },
        { scaleY: 0, transformOrigin: 'bottom', ease: 'power2.in' },
        0.8
      );

      scrollTl.fromTo(
        labelRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const headlineLines = ['WE', 'ARE', 'AN EXTENSION', 'OF OUR', 'CLIENTS'];

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`section-pinned bg-[#0B0F17] ${className}`}
    >
      {/* Blueprint Grid */}
      <div className="absolute inset-0 blueprint-grid opacity-50" />

      {/* Vertical Line */}
      <div
        ref={lineRef}
        className="absolute left-[4.5vw] top-[16vh] h-[62vh] w-px bg-[#A6AFBA]/20 origin-top"
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-[6vw]">
        {/* Label */}
        <span
          ref={labelRef}
          className="font-mono text-xs tracking-[0.12em] text-[#A6AFBA] uppercase mb-8"
        >
          About Us
        </span>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-display font-bold text-[#F6F7F9] leading-[0.95] tracking-tight"
          style={{ fontSize: 'clamp(36px, 7vw, 96px)' }}
        >
          {headlineLines.map((line, i) => (
            <span
              key={i}
              className={`headline-line block ${
                i === headlineLines.length - 1 ? 'relative' : ''
              }`}
            >
              {line}
              {i === headlineLines.length - 1 && (
                <span className="absolute -bottom-2 left-0 w-[85%] h-[3px] bg-[#FF6A3D]" />
              )}
            </span>
          ))}
        </h2>

        {/* Body */}
        <div
          ref={bodyRef}
          className="mt-auto mb-[12vh] lg:ml-auto lg:w-[42vw] lg:max-w-[520px]"
        >
          <p className="text-[#A6AFBA] text-base lg:text-lg leading-relaxed">
            Haynes Group delivers concierge-level service across preconstruction,
            construction management, and facility solutions—on time, on budget,
            and built to last.
          </p>
          <button
            onClick={() => document.getElementById('careers')?.scrollIntoView({ behavior: 'smooth' })}
            className="mt-6 inline-flex items-center gap-2 text-[#FF6A3D] hover:text-[#ff855e] transition-colors link-underline"
          >
            Meet the team
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
