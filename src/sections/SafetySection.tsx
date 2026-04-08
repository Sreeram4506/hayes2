import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Award, ClipboardCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SafetySectionProps {
  className?: string;
}

const stats = [
  {
    value: '< 0.9',
    label: 'EMR Rating',
    icon: Shield,
  },
  {
    value: 'OSHA 30',
    label: 'Certified Team',
    icon: Award,
  },
  {
    value: 'Daily',
    label: 'Site Inspections',
    icon: ClipboardCheck,
  },
];

const SafetySection = ({ className = '' }: SafetySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.headline-line');
        scrollTl.fromTo(
          lines,
          { y: '18vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.07, ease: 'none' },
          0
        );
      }

      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        scrollTl.fromTo(
          statItems,
          { y: '8vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.05, ease: 'none' },
          0.16
        );
      }

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.headline-line');
        scrollTl.fromTo(
          lines,
          { y: 0, opacity: 1 },
          { y: '-10vh', opacity: 0, ease: 'power2.in', stagger: 0.03 },
          0.7
        );
      }

      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        scrollTl.fromTo(
          statItems,
          { y: 0, opacity: 1 },
          { y: '6vh', opacity: 0, ease: 'power2.in', stagger: 0.02 },
          0.72
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const headlineLines = ['MAINTAINING THE', 'HIGHEST SAFETY', '& BUILDING STANDARDS'];

  return (
    <section
      ref={sectionRef}
      id="safety"
      className={`section-pinned bg-[#0B0F17] ${className}`}
    >
      {/* Blueprint Grid */}
      <div className="absolute inset-0 blueprint-grid opacity-50" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-display font-bold text-[#F6F7F9] leading-[0.95] tracking-tight text-center"
          style={{ fontSize: 'clamp(28px, 5.5vw, 72px)' }}
        >
          {headlineLines.map((line, i) => (
            <span key={i} className="headline-line block">
              {line}
            </span>
          ))}
        </h2>

        {/* Stats */}
        <div
          ref={statsRef}
          className="mt-12 lg:mt-16 flex flex-wrap justify-center gap-8 lg:gap-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="stat-item flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <Icon size={24} className="text-[#FF6A3D]" />
                </div>
                <div className="font-display font-bold text-2xl lg:text-3xl text-[#F6F7F9]">
                  {stat.value}
                </div>
                <div className="text-[#A6AFBA] text-sm mt-1">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SafetySection;
