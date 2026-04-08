import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Box, Calendar, Eye } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TechnologySectionProps {
  className?: string;
}

const technologies = [
  {
    icon: Box,
    text: '3D modeling & clash detection',
  },
  {
    icon: Calendar,
    text: 'BIM-driven scheduling',
  },
  {
    icon: Eye,
    text: 'Real-time visualization for stakeholders',
  },
];

const TechnologySection = ({ className = '' }: TechnologySectionProps) => {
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
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        panelRef.current,
        { x: '60vw' },
        { x: 0, ease: 'none' },
        0
      );

      if (contentRef.current) {
        const headline = contentRef.current.querySelector('h2');
        const bullets = contentRef.current.querySelectorAll('.tech-bullet');
        const cta = contentRef.current.querySelector('button');

        scrollTl.fromTo(
          headline,
          { y: '14vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        );

        scrollTl.fromTo(
          bullets,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.18
        );

        scrollTl.fromTo(
          cta,
          { scale: 0.96, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'none' },
          0.22
        );
      }

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        contentRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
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
      id="technology"
      className={`section-pinned ${className}`}
    >
      {/* Left Image Panel */}
      <div
        ref={imageRef}
        className="absolute left-0 top-0 w-full lg:w-[52vw] h-[40vh] lg:h-full z-0"
      >
        <img
          src="/tech_modeling.jpg"
          alt="3D Building Modeling"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B0F17]/50 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] to-transparent lg:hidden" />
      </div>

      {/* Right Panel */}
      <div
        ref={panelRef}
        className="absolute right-0 top-[35vh] lg:top-0 w-full lg:w-[48vw] h-[65vh] lg:h-full bg-[#0B0F17] z-[1]"
      >
        {/* Blueprint Grid */}
        <div className="absolute inset-0 blueprint-grid opacity-50" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex items-center px-6 lg:px-0 lg:pl-[58vw] lg:pr-[6vw]"
      >
        <div className="max-w-[500px]">
          <span className="font-mono text-xs tracking-[0.12em] text-[#A6AFBA] uppercase">
            Innovation
          </span>

          <h2
            className="mt-4 font-display font-bold text-[#F6F7F9] leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 56px)' }}
          >
            <span className="block">BUILDING</span>
            <span className="block">WITH</span>
            <span className="block">TECHNOLOGY</span>
          </h2>

          <div className="mt-8 space-y-4">
            {technologies.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <div
                  key={index}
                  className="tech-bullet flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                    <Icon size={16} className="text-[#FF6A3D]" />
                  </div>
                  <span className="text-[#F6F7F9] text-sm">{tech.text}</span>
                </div>
              );
            })}
          </div>

          <button
            onClick={() =>
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="mt-8 btn-primary gap-2"
          >
            Explore our tools
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;
