import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, Calendar, Maximize } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FeaturedProjectSectionProps {
  className?: string;
}

const FeaturedProjectSection = ({ className = '' }: FeaturedProjectSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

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
        bgRef.current,
        { scale: 1.08, opacity: 0.8 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        labelRef.current,
        { y: '-6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        scrollTl.fromTo(
          words,
          { y: '18vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.05, ease: 'none' },
          0.08
        );
      }

      scrollTl.fromTo(
        detailsRef.current,
        { x: '12vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.16
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        scrollTl.fromTo(
          words,
          { y: 0, opacity: 1 },
          { y: '-14vh', opacity: 0, ease: 'power2.in', stagger: 0.02 },
          0.7
        );
      }

      scrollTl.fromTo(
        detailsRef.current,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { scale: 1 },
        { scale: 1.05, ease: 'none' },
        0.7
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

  const headlineWords = ['ZOLL MEDICAL', 'MANUFACTURING &', 'OFFICE RENOVATION'];

  return (
    <section
      ref={sectionRef}
      id="featured-project"
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/project_zoll_interior.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17]/70 via-[#0B0F17]/40 to-[#0B0F17]/60" />
      </div>

      {/* Blueprint Grid */}
      <div className="absolute inset-0 blueprint-grid opacity-30 z-[1]" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-[6vw]">
        {/* Label */}
        <span
          ref={labelRef}
          className="font-mono text-xs tracking-[0.12em] text-[#A6AFBA] uppercase mb-6"
        >
          Project
        </span>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-display font-bold text-[#F6F7F9] leading-[0.95] tracking-tight max-w-[900px]"
          style={{ fontSize: 'clamp(28px, 6vw, 80px)' }}
        >
          {headlineWords.map((word, i) => (
            <span key={i} className="word block">
              {word}
            </span>
          ))}
        </h2>

        {/* Details Block */}
        <div
          ref={detailsRef}
          className="mt-auto mb-[12vh] lg:ml-auto lg:w-[44vw] lg:max-w-[560px]"
        >
          <div className="flex items-center gap-2 text-[#A6AFBA] mb-2">
            <MapPin size={16} />
            <span className="text-sm">Chelmsford, Massachusetts</span>
          </div>

          <div className="flex items-center gap-4 text-[#A6AFBA] mb-4">
            <div className="flex items-center gap-1">
              <Maximize size={16} />
              <span className="text-sm">120,000 sq ft</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span className="text-sm">2024</span>
            </div>
          </div>

          <p className="text-[#F6F7F9] text-base leading-relaxed mb-6">
            Full interior renovation with high-end manufacturing and amenity
            spaces. Complete transformation of 120,000 square feet including
            production facilities, office suites, gym, locker rooms, and
            cafeteria.
          </p>

          <button className="inline-flex items-center gap-2 text-[#FF6A3D] hover:text-[#ff855e] transition-colors link-underline">
            View case study
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjectSection;
