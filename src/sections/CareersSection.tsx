import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CareersSectionProps {
  className?: string;
}

const CareersSection = ({ className = '' }: CareersSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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
        imageRef.current,
        { x: '-70vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        panelRef.current,
        { x: '70vw' },
        { x: 0, ease: 'none' },
        0
      );

      if (contentRef.current) {
        const headline = contentRef.current.querySelector('h2');
        const body = contentRef.current.querySelector('p');
        const cta = contentRef.current.querySelector('button');

        scrollTl.fromTo(
          headline,
          { y: '12vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        );

        scrollTl.fromTo(
          body,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.18
        );

        scrollTl.fromTo(
          cta,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.24
        );
      }

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        contentRef.current,
        { x: 0, opacity: 1 },
        { x: '16vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        imageRef.current,
        { scale: 1, opacity: 1 },
        { scale: 1.06, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="careers"
      className={`section-pinned ${className}`}
    >
      {/* Left Image Panel */}
      <div
        ref={imageRef}
        className="absolute left-0 top-0 w-full lg:w-[55vw] h-[40vh] lg:h-full z-0"
      >
        <img
          src="/careers_team.jpg"
          alt="Construction Team"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B0F17]/50 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] to-transparent lg:hidden" />
      </div>

      {/* Right Panel */}
      <div
        ref={panelRef}
        className="absolute right-0 top-[35vh] lg:top-0 w-full lg:w-[45vw] h-[65vh] lg:h-full bg-[#0B0F17] z-[1]"
      >
        {/* Blueprint Grid */}
        <div className="absolute inset-0 blueprint-grid opacity-50" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex items-center px-6 lg:px-0 lg:pl-[60vw] lg:pr-[6vw]"
      >
        <div className="max-w-[450px]">
          <span className="font-mono text-xs tracking-[0.12em] text-[#A6AFBA] uppercase">
            Careers
          </span>

          <h2
            className="mt-4 font-display font-bold text-[#F6F7F9] leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(32px, 4.5vw, 64px)' }}
          >
            <span className="block">JOIN</span>
            <span className="block">OUR TEAM</span>
          </h2>

          <p className="mt-6 text-[#A6AFBA] text-base leading-relaxed">
            We're looking for builders, planners, and problem-solvers who care
            about craft and accountability. Join us in shaping the future of
            commercial construction.
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-2 text-[#F6F7F9] text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A3D]" />
              Competitive compensation & benefits
            </div>
            <div className="flex items-center gap-2 text-[#F6F7F9] text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A3D]" />
              Professional development opportunities
            </div>
            <div className="flex items-center gap-2 text-[#F6F7F9] text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A3D]" />
              Collaborative, safety-first culture
            </div>
          </div>

          <button
            onClick={() =>
              window.open(
                'https://recruiting.paylocity.com/recruiting/jobs/All/fc635ebc-29fd-4faa-91f3-1314e421be81/The-Haynes-Group-LLC',
                '_blank'
              )
            }
            className="mt-8 btn-primary gap-2"
          >
            View open positions
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
