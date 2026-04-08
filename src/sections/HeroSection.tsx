import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Background fade in
      tl.fromTo(
        bgRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 }
      );

      // Blueprint grid
      tl.fromTo(
        gridRef.current,
        { opacity: 0, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 0.8 },
        '-=0.4'
      );

      // Headline words animation
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 24, opacity: 0, rotateX: 18 },
          { y: 0, opacity: 1, rotateX: 0, stagger: 0.03, duration: 0.5 },
          '-=0.4'
        );
      }

      // Subheadline
      tl.fromTo(
        subheadlineRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4 },
        '-=0.2'
      );

      // CTA
      tl.fromTo(
        ctaRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4 },
        '-=0.2'
      );

      // Stats
      tl.fromTo(
        statsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        '-=0.2'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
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
          onLeaveBack: () => {
            // Reset to visible when scrolling back to top
            gsap.set([headlineRef.current, subheadlineRef.current, ctaRef.current, statsRef.current], {
              opacity: 1,
              y: 0,
            });
            gsap.set(gridRef.current, { opacity: 1 });
            gsap.set(bgRef.current, { scale: 1 });
          },
        },
      });

      // ENTRANCE (0-30%): Hold - already visible from load animation
      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        contentRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        gridRef.current,
        { opacity: 0.1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { scale: 1 },
        { scale: 1.06, ease: 'none' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const headlineWords = 'BUILDING THE FUTURE OF COMMERCIAL SPACES'.split(' ');

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/hero_construction.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F17]/70 via-[#0B0F17]/50 to-[#0B0F17]/80" />
      </div>

      {/* Blueprint Grid Overlay */}
      <div
        ref={gridRef}
        className="absolute inset-0 blueprint-grid z-[1]"
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center h-full px-6"
      >
        {/* Main Headline */}
        <h1
          ref={headlineRef}
          className="font-display font-bold text-center text-[#F6F7F9] leading-[0.95] tracking-tight"
          style={{
            fontSize: 'clamp(32px, 8vw, 80px)',
            maxWidth: '900px',
            perspective: '1000px',
          }}
        >
          {headlineWords.map((word, i) => (
            <span key={i} className="word inline-block mr-[0.25em]">
              {word}
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="mt-6 text-[#A6AFBA] text-center font-mono text-sm tracking-widest uppercase"
        >
          Preconstruction • Construction Management • Design-Build
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            onClick={scrollToProjects}
            className="btn-primary gap-2"
          >
            View Projects
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 border border-white/20 text-[#F6F7F9] rounded hover:bg-white/5 transition-colors"
          >
            Start A Project
          </button>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="mt-12 flex flex-wrap justify-center gap-8 sm:gap-12"
        >
          <div className="text-center">
            <div className="font-display font-bold text-3xl sm:text-4xl text-[#FF6A3D]">
              20+
            </div>
            <div className="text-[#A6AFBA] text-sm mt-1">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-3xl sm:text-4xl text-[#FF6A3D]">
              200+
            </div>
            <div className="text-[#A6AFBA] text-sm mt-1">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-3xl sm:text-4xl text-[#FF6A3D]">
              5M+
            </div>
            <div className="text-[#A6AFBA] text-sm mt-1">Sq Ft Built</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="text-[#A6AFBA]/60" size={24} />
      </div>

      {/* Bottom Tagline */}
      <div className="absolute bottom-8 right-6 z-10 hidden sm:block">
        <p className="font-mono text-xs text-[#A6AFBA]/60 tracking-wider">
          Commercial construction management & design-build
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
